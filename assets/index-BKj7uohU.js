var r2=Object.defineProperty;var i2=(e,n,t)=>n in e?r2(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Jh=(e,n,t)=>i2(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const r of l)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function t(l){const r={};return l.integrity&&(r.integrity=l.integrity),l.referrerPolicy&&(r.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?r.credentials="include":l.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(l){if(l.ep)return;l.ep=!0;const r=t(l);fetch(l.href,r)}})();var Fh=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function u2(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Fm={exports:{}},Qo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var o2=Symbol.for("react.transitional.element"),s2=Symbol.for("react.fragment");function Wm(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var l in n)l!=="key"&&(t[l]=n[l])}else t=n;return n=t.ref,{$$typeof:o2,type:e,key:a,ref:n!==void 0?n:null,props:t}}Qo.Fragment=s2;Qo.jsx=Wm;Qo.jsxs=Wm;Fm.exports=Qo;var O=Fm.exports,ev={exports:{}},me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wf=Symbol.for("react.transitional.element"),c2=Symbol.for("react.portal"),f2=Symbol.for("react.fragment"),h2=Symbol.for("react.strict_mode"),d2=Symbol.for("react.profiler"),m2=Symbol.for("react.consumer"),v2=Symbol.for("react.context"),y2=Symbol.for("react.forward_ref"),p2=Symbol.for("react.suspense"),g2=Symbol.for("react.memo"),nv=Symbol.for("react.lazy"),b2=Symbol.for("react.activity"),E2=Symbol.for("react.view_transition"),Wh=Symbol.iterator;function S2(e){return e===null||typeof e!="object"?null:(e=Wh&&e[Wh]||e["@@iterator"],typeof e=="function"?e:null)}var tv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},av=Object.assign,lv={};function zr(e,n,t){this.props=e,this.context=n,this.refs=lv,this.updater=t||tv}zr.prototype.isReactComponent={};zr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};zr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function rv(){}rv.prototype=zr.prototype;function e0(e,n,t){this.props=e,this.context=n,this.refs=lv,this.updater=t||tv}var n0=e0.prototype=new rv;n0.constructor=e0;av(n0,zr.prototype);n0.isPureReactComponent=!0;var ed=Array.isArray;function jc(){}var Qe={H:null,A:null,T:null,S:null},iv=Object.prototype.hasOwnProperty;function t0(e,n,t){var a=t.ref;return{$$typeof:Wf,type:e,key:n,ref:a!==void 0?a:null,props:t}}function T2(e,n){return t0(e.type,n,e.props)}function a0(e){return typeof e=="object"&&e!==null&&e.$$typeof===Wf}function w2(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var nd=/\/+/g;function Ws(e,n){return typeof e=="object"&&e!==null&&e.key!=null?w2(""+e.key):n.toString(36)}function _2(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(jc,jc):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ql(e,n,t,a,l){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(r){case"bigint":case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Wf:case c2:s=!0;break;case nv:return s=e._init,ql(s(e._payload),n,t,a,l)}}if(s)return l=l(e),s=a===""?"."+Ws(e,0):a,ed(l)?(t="",s!=null&&(t=s.replace(nd,"$&/")+"/"),ql(l,n,t,"",function(g){return g})):l!=null&&(a0(l)&&(l=T2(l,t+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(nd,"$&/")+"/")+s)),n.push(l)),1;s=0;var f=a===""?".":a+":";if(ed(e))for(var m=0;m<e.length;m++)a=e[m],r=f+Ws(a,m),s+=ql(a,n,t,r,l);else if(m=S2(e),typeof m=="function")for(e=m.call(e),m=0;!(a=e.next()).done;)a=a.value,r=f+Ws(a,m++),s+=ql(a,n,t,r,l);else if(r==="object"){if(typeof e.then=="function")return ql(_2(e),n,t,a,l);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return s}function zu(e,n,t){if(e==null)return e;var a=[],l=0;return ql(e,a,"","",function(r){return n.call(t,r,l++)}),a}function z2(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var td=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function uv(e){var n=Qe.T,t={};t.types=n!==null?n.types:null,Qe.T=t;try{var a=e(),l=Qe.S;l!==null&&l(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(jc,td)}catch(r){td(r)}finally{n!==null&&t.types!==null&&(n.types=t.types),Qe.T=n}}function ov(e){var n=Qe.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else uv(ov.bind(null,e))}var C2={map:zu,forEach:function(e,n,t){zu(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return zu(e,function(){n++}),n},toArray:function(e){return zu(e,function(n){return n})||[]},only:function(e){if(!a0(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};me.Activity=b2;me.Children=C2;me.Component=zr;me.Fragment=f2;me.Profiler=d2;me.PureComponent=e0;me.StrictMode=h2;me.Suspense=p2;me.ViewTransition=E2;me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Qe;me.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Qe.H.useMemoCache(e)}};me.addTransitionType=ov;me.cache=function(e){return function(){return e.apply(null,arguments)}};me.cacheSignal=function(){return null};me.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=av({},e.props),l=e.key;if(n!=null)for(r in n.key!==void 0&&(l=""+n.key),n)!iv.call(n,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&n.ref===void 0||(a[r]=n[r]);var r=arguments.length-2;if(r===1)a.children=t;else if(1<r){for(var s=Array(r),f=0;f<r;f++)s[f]=arguments[f+2];a.children=s}return t0(e.type,l,a)};me.createContext=function(e){return e={$$typeof:v2,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:m2,_context:e},e};me.createElement=function(e,n,t){var a,l={},r=null;if(n!=null)for(a in n.key!==void 0&&(r=""+n.key),n)iv.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=n[a]);var s=arguments.length-2;if(s===1)l.children=t;else if(1<s){for(var f=Array(s),m=0;m<s;m++)f[m]=arguments[m+2];l.children=f}if(e&&e.defaultProps)for(a in s=e.defaultProps,s)l[a]===void 0&&(l[a]=s[a]);return t0(e,r,l)};me.createRef=function(){return{current:null}};me.forwardRef=function(e){return{$$typeof:y2,render:e}};me.isValidElement=a0;me.lazy=function(e){return{$$typeof:nv,_payload:{_status:-1,_result:e},_init:z2}};me.memo=function(e,n){return{$$typeof:g2,type:e,compare:n===void 0?null:n}};me.startTransition=uv;me.unstable_useCacheRefresh=function(){return Qe.H.useCacheRefresh()};me.use=function(e){return Qe.H.use(e)};me.useActionState=function(e,n,t){return Qe.H.useActionState(e,n,t)};me.useCallback=function(e,n){return Qe.H.useCallback(e,n)};me.useContext=function(e){return Qe.H.useContext(e)};me.useDebugValue=function(){};me.useDeferredValue=function(e,n){return Qe.H.useDeferredValue(e,n)};me.useEffect=function(e,n){return Qe.H.useEffect(e,n)};me.useEffectEvent=function(e){return Qe.H.useEffectEvent(e)};me.useId=function(){return Qe.H.useId()};me.useImperativeHandle=function(e,n,t){return Qe.H.useImperativeHandle(e,n,t)};me.useInsertionEffect=function(e,n){return Qe.H.useInsertionEffect(e,n)};me.useLayoutEffect=function(e,n){return Qe.H.useLayoutEffect(e,n)};me.useMemo=function(e,n){return Qe.H.useMemo(e,n)};me.useOptimistic=function(e,n){return Qe.H.useOptimistic(e,n)};me.useReducer=function(e,n,t){return Qe.H.useReducer(e,n,t)};me.useRef=function(e){return Qe.H.useRef(e)};me.useState=function(e){return Qe.H.useState(e)};me.useSyncExternalStore=function(e,n,t){return Qe.H.useSyncExternalStore(e,n,t)};me.useTransition=function(){return Qe.H.useTransition()};me.version="19.3.1";ev.exports=me;var be=ev.exports,sv={exports:{}},Vo={},cv={exports:{}},fv={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(J,ve){var ce=J.length;J.push(ve);e:for(;0<ce;){var Oe=ce-1>>>1,Me=J[Oe];if(0<l(Me,ve))J[Oe]=ve,J[ce]=Me,ce=Oe;else break e}}function t(J){return J.length===0?null:J[0]}function a(J){if(J.length===0)return null;var ve=J[0],ce=J.pop();if(ce!==ve){J[0]=ce;e:for(var Oe=0,Me=J.length,na=Me>>>1;Oe<na;){var bt=2*(Oe+1)-1,ye=J[bt],xe=bt+1,rn=J[xe];if(0>l(ye,ce))xe<Me&&0>l(rn,ye)?(J[Oe]=rn,J[xe]=ce,Oe=xe):(J[Oe]=ye,J[bt]=ce,Oe=bt);else if(xe<Me&&0>l(rn,ce))J[Oe]=rn,J[xe]=ce,Oe=xe;else break e}}return ve}function l(J,ve){var ce=J.sortIndex-ve.sortIndex;return ce!==0?ce:J.id-ve.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var r=performance;e.unstable_now=function(){return r.now()}}else{var s=Date,f=s.now();e.unstable_now=function(){return s.now()-f}}var m=[],g=[],_=1,z=null,b=3,T=!1,H=!1,q=!1,P=!1,w=typeof setTimeout=="function"?setTimeout:null,E=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function M(J){for(var ve=t(g);ve!==null;){if(ve.callback===null)a(g);else if(ve.startTime<=J)a(g),ve.sortIndex=ve.expirationTime,n(m,ve);else break;ve=t(g)}}function X(J){if(q=!1,M(J),!H)if(t(m)!==null)H=!0,se||(se=!0,Rn());else{var ve=t(g);ve!==null&&ea(X,ve.startTime-J)}}var se=!1,F=-1,ae=5,ge=-1;function ue(){return P?!0:!(e.unstable_now()-ge<ae)}function En(){if(P=!1,se){var J=e.unstable_now();ge=J;var ve=!0;try{e:{H=!1,q&&(q=!1,E(F),F=-1),T=!0;var ce=b;try{n:{for(M(J),z=t(m);z!==null&&!(z.expirationTime>J&&ue());){var Oe=z.callback;if(typeof Oe=="function"){z.callback=null,b=z.priorityLevel;var Me=Oe(z.expirationTime<=J);if(J=e.unstable_now(),typeof Me=="function"){z.callback=Me,M(J),ve=!0;break n}z===t(m)&&a(m),M(J)}else a(m);z=t(m)}if(z!==null)ve=!0;else{var na=t(g);na!==null&&ea(X,na.startTime-J),ve=!1}}break e}finally{z=null,b=ce,T=!1}ve=void 0}}finally{ve?Rn():se=!1}}}var Rn;if(typeof C=="function")Rn=function(){C(En)};else if(typeof MessageChannel<"u"){var Ga=new MessageChannel,gt=Ga.port2;Ga.port1.onmessage=En,Rn=function(){gt.postMessage(null)}}else Rn=function(){w(En,0)};function ea(J,ve){F=w(function(){J(e.unstable_now())},ve)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(J){J.callback=null},e.unstable_forceFrameRate=function(J){0>J||125<J?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ae=0<J?Math.floor(1e3/J):5},e.unstable_getCurrentPriorityLevel=function(){return b},e.unstable_next=function(J){switch(b){case 1:case 2:case 3:var ve=3;break;default:ve=b}var ce=b;b=ve;try{return J()}finally{b=ce}},e.unstable_requestPaint=function(){P=!0},e.unstable_runWithPriority=function(J,ve){switch(J){case 1:case 2:case 3:case 4:case 5:break;default:J=3}var ce=b;b=J;try{return ve()}finally{b=ce}},e.unstable_scheduleCallback=function(J,ve,ce){var Oe=e.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?Oe+ce:Oe):ce=Oe,J){case 1:var Me=-1;break;case 2:Me=250;break;case 5:Me=1073741823;break;case 4:Me=1e4;break;default:Me=5e3}return Me=ce+Me,J={id:_++,callback:ve,priorityLevel:J,startTime:ce,expirationTime:Me,sortIndex:-1},ce>Oe?(J.sortIndex=ce,n(g,J),t(m)===null&&J===t(g)&&(q?(E(F),F=-1):q=!0,ea(X,ce-Oe))):(J.sortIndex=Me,n(m,J),H||T||(H=!0,se||(se=!0,Rn()))),J},e.unstable_shouldYield=ue,e.unstable_wrapCallback=function(J){var ve=b;return function(){var ce=b;b=ve;try{return J.apply(this,arguments)}finally{b=ce}}}})(fv);cv.exports=fv;var O2=cv.exports,hv={exports:{}},_n={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x2=be;function dv(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function sa(){}var Dn={d:{f:sa,r:function(){throw Error(dv(522))},D:sa,C:sa,L:sa,m:sa,X:sa,S:sa,M:sa},p:0,findDOMNode:null},D2=Symbol.for("react.portal"),A2=Symbol.for("react.recoverable"),ad=Symbol.for("react.optimistic_key");function R2(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D2,key:a==null?null:a===ad?ad:""+a,children:e,containerInfo:n,implementation:t}}var li=x2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Zo(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}_n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Dn;_n.browser=function(e){return{$$typeof:A2,_reason:e}};_n.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(dv(299));return R2(e,n,null,t)};_n.flushSync=function(e){var n=li.T,t=Dn.p;try{if(li.T=null,Dn.p=2,e)return e()}finally{li.T=n,Dn.p=t,Dn.d.f()}};_n.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,Dn.d.C(e,n))};_n.prefetchDNS=function(e){typeof e=="string"&&Dn.d.D(e)};_n.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=Zo(t,n.crossOrigin),l=typeof n.integrity=="string"?n.integrity:void 0,r=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?Dn.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:r}):t==="script"&&Dn.d.X(e,{crossOrigin:a,integrity:l,fetchPriority:r,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};_n.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=Zo(n.as,n.crossOrigin);Dn.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&Dn.d.M(e)};_n.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=Zo(t,n.crossOrigin);Dn.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};_n.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=Zo(n.as,n.crossOrigin);Dn.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else Dn.d.m(e)};_n.requestFormReset=function(e){Dn.d.r(e)};_n.unstable_batchedUpdates=function(e,n){return e(n)};_n.useFormState=function(e,n,t){return li.H.useFormState(e,n,t)};_n.useFormStatus=function(){return li.H.useHostTransitionStatus()};_n.version="19.3.1";function mv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mv)}catch(e){console.error(e)}}mv(),hv.exports=_n;var M2=hv.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ln=O2,vv=be,N2=M2;function Y(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function yv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Hi(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function pv(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function gv(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ld(e){if(Hi(e)!==e)throw Error(Y(188))}function B2(e){var n=e.alternate;if(!n){if(n=Hi(e),n===null)throw Error(Y(188));return n!==e?null:e}for(var t=e,a=n;;){var l=t.return;if(l===null)break;var r=l.alternate;if(r===null){if(a=l.return,a!==null){t=a;continue}break}if(l.child===r.child){for(r=l.child;r;){if(r===t)return ld(l),e;if(r===a)return ld(l),n;r=r.sibling}throw Error(Y(188))}if(t.return!==a.return)t=l,a=r;else{for(var s=!1,f=l.child;f;){if(f===t){s=!0,t=l,a=r;break}if(f===a){s=!0,a=l,t=r;break}f=f.sibling}if(!s){for(f=r.child;f;){if(f===t){s=!0,t=r,a=l;break}if(f===a){s=!0,a=r,t=l;break}f=f.sibling}if(!s)throw Error(Y(189))}}if(t.alternate!==a)throw Error(Y(190))}if(t.tag!==3)throw Error(Y(188));return t.stateNode.current===t?e:n}function bv(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=bv(e),n!==null)return n;e=e.sibling}return null}function jn(e,n,t,a,l,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,l,r)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&jn(e.child,n,t,a,l,r))return!0;e=e.sibling}return!1}function wl(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function rd(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Ev(e){var n=[null,null],t=wl(e);return t===null||Sv(n,e,t.child,{foundSelf:!1}),n}function Sv(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&Sv(e,n,t.child,a))return!0;t=t.sibling}return!1}function an(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(Y(559))}}var Gl=null,qc=null;function U2(e,n,t){return e===t?!0:e===n?(Gl=e,!0):!1}function H2(e,n,t){return e===t?(qc=e,!1):e===n?(qc!==null&&(Gl=e),!0):!1}function id(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Yc(e,n,t){for(var a=0,l=e;l;l=t(l))a++;l=0;for(var r=n;r;r=t(r))l++;for(;0<a-l;)e=t(e),a--;for(;0<l-a;)n=t(n),l--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var Ye=Object.assign,j2=Symbol.for("react.element"),Cu=Symbol.for("react.transitional.element"),Wr=Symbol.for("react.portal"),Ql=Symbol.for("react.fragment"),Tv=Symbol.for("react.strict_mode"),Lc=Symbol.for("react.profiler"),wv=Symbol.for("react.consumer"),Ot=Symbol.for("react.context"),l0=Symbol.for("react.forward_ref"),Kc=Symbol.for("react.suspense"),Gc=Symbol.for("react.suspense_list"),r0=Symbol.for("react.memo"),ma=Symbol.for("react.lazy"),Qc=Symbol.for("react.activity"),q2=Symbol.for("react.legacy_hidden"),Y2=Symbol.for("react.memo_cache_sentinel"),Vc=Symbol.for("react.view_transition"),L2=Symbol.for("react.recoverable"),ud=Symbol.iterator;function Xr(e){return e===null||typeof e!="object"?null:(e=ud&&e[ud]||e["@@iterator"],typeof e=="function"?e:null)}var K2=Symbol.for("react.client.reference");function Zc(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===K2?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ql:return"Fragment";case Lc:return"Profiler";case Tv:return"StrictMode";case Kc:return"Suspense";case Gc:return"SuspenseList";case Qc:return"Activity";case Vc:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Wr:return"Portal";case Ot:return e.displayName||"Context";case wv:return(e._context.displayName||"Context")+".Consumer";case l0:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case r0:return n=e.displayName||null,n!==null?n:Zc(e.type)||"Memo";case ma:n=e._payload,e=e._init;try{return Zc(e(n))}catch{}}return null}var ei=Array.isArray,he=vv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ae=N2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ol={pending:!1,data:null,method:null,action:null},Xc=[],Vl=-1;function Bt(e){return{current:e}}function yn(e){0>Vl||(e.current=Xc[Vl],Xc[Vl]=null,Vl--)}function Ve(e,n){Vl++,Xc[Vl]=e.current,e.current=n}var Rt=Bt(null),bi=Bt(null),wa=Bt(null),ho=Bt(null);function mo(e,n){switch(Ve(wa,n),Ve(bi,e),Ve(Rt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Em(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Em(n),e=Z1(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}yn(Rt),Ve(Rt,e)}function cr(){yn(Rt),yn(bi),yn(wa)}function $c(e){var n=e.memoizedState;n!==null&&(Er._currentValue=n.memoizedState,Ve(ho,e)),n=Rt.current;var t=Z1(n,e.type);n!==t&&(Ve(bi,e),Ve(Rt,t))}function vo(e){bi.current===e&&(yn(Rt),yn(bi)),ho.current===e&&(yn(ho),Er._currentValue=ol)}var ec,od;function fa(e){if(ec===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);ec=n&&n[1]||"",od=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ec+e+od}var nc=!1;function tc(e,n){if(!e||nc)return"";nc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(H){var b=H}Reflect.construct(e,[],z)}else{try{z.call()}catch(H){b=H}z=!1;try{var T=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),z=!0,new e}finally{z&&(T!==void 0?Object.defineProperty(e.prototype,"props",T):delete e.prototype.props)}}}else{try{throw Error()}catch(H){b=H}(z=e())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(H){if(H&&b&&typeof H.stack=="string")return[H.stack,b.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),s=r[0],f=r[1];if(s&&f){var m=s.split(`
`),g=f.split(`
`);for(l=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;l<g.length&&!g[l].includes("DetermineComponentFrameRoot");)l++;if(a===m.length||l===g.length)for(a=m.length-1,l=g.length-1;1<=a&&0<=l&&m[a]!==g[l];)l--;for(;1<=a&&0<=l;a--,l--)if(m[a]!==g[l]){if(a!==1||l!==1)do if(a--,l--,0>l||m[a]!==g[l]){var _=`
`+m[a].replace(" at new "," at ");return e.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",e.displayName)),_}while(1<=a&&0<=l);break}}}finally{nc=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?fa(t):""}function G2(e,n){switch(e.tag){case 26:case 27:case 5:return fa(e.type);case 16:return fa("Lazy");case 13:return e.child!==n&&n!==null?fa("Suspense Fallback"):fa("Suspense");case 19:return fa("SuspenseList");case 0:case 15:return tc(e.type,!1);case 11:return tc(e.type.render,!1);case 1:return tc(e.type,!0);case 31:return fa("Activity");case 30:return fa("ViewTransition");default:return""}}function sd(e){try{var n="",t=null;do n+=G2(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var kc=Object.prototype.hasOwnProperty,i0=ln.unstable_scheduleCallback,ac=ln.unstable_cancelCallback,Q2=ln.unstable_shouldYield,V2=ln.unstable_requestPaint,Xn=ln.unstable_now,Z2=ln.unstable_getCurrentPriorityLevel,_v=ln.unstable_ImmediatePriority,zv=ln.unstable_UserBlockingPriority,yo=ln.unstable_NormalPriority,X2=ln.unstable_LowPriority,Cv=ln.unstable_IdlePriority,$2=ln.log,k2=ln.unstable_setDisableYieldValue,ji=null,$n=null;function pa(e){if(typeof $2=="function"&&k2(e),$n&&typeof $n.setStrictMode=="function")try{$n.setStrictMode(ji,e)}catch{}}var kn=Math.clz32?Math.clz32:J2,I2=Math.log,P2=Math.LN2;function J2(e){return e>>>=0,e===0?32:31-(I2(e)/P2|0)|0}var Ou=256,xu=262144,Du=4194304;function al(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Xo(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var l=0,r=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var f=a&134217727;return f!==0?(a=f&~r,a!==0?l=al(a):(s&=f,s!==0?l=al(s):t||(t=f&~e,t!==0&&(l=al(t))))):(f=a&~r,f!==0?l=al(f):s!==0?l=al(s):t||(t=a&~e,t!==0&&(l=al(t)))),l===0?0:n!==0&&n!==l&&!(n&r)&&(r=l&-l,t=n&-n,r>=t||r===32&&(t&4194048)!==0)?n:l}function qi(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ov(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-kn(t),l=1<<a;n|=e[a],t&=~l}return n}function F2(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xv(){var e=Du;return Du<<=1,!(Du&62914560)&&(Du=4194304),e}function lc(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Yi(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function W2(e,n,t,a,l,r){var s=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,m=e.expirationTimes,g=e.hiddenUpdates;for(t=s&~t;0<t;){var _=31-kn(t),z=1<<_;f[_]=0,m[_]=-1;var b=g[_];if(b!==null)for(g[_]=null,_=0;_<b.length;_++){var T=b[_];T!==null&&(T.lane&=-536870913)}t&=~z}a!==0&&Dv(e,a,0),r!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=r&~(s&~n))}function Dv(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-kn(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Av(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-kn(t),l=1<<a;l&n|e[a]&n&&(e[a]|=n),t&=~l}}function Rv(e,n){var t=n&-n;return t=t&42?1:u0(t),t&(e.suspendedLanes|n)?0:t}function u0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function o0(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Mv(){var e=Ae.p;return e!==0?e:(e=window.event,e===void 0?32:hp(e.type))}function cd(e,n){var t=Ae.p;try{return Ae.p=e,n()}finally{Ae.p=t}}var Jt=Math.random().toString(36).slice(2),mn="__reactFiber$"+Jt,qn="__reactProps$"+Jt,Cr="__reactContainer$"+Jt,fd="__reactEvents$"+Jt,eb="__reactListeners$"+Jt,nb="__reactHandles$"+Jt,hd="__reactResources$"+Jt,Li="__reactMarker$"+Jt,po="__reactLoad$"+Jt;function $o(e){delete e[mn],delete e[qn],delete e[eb],delete e[nb]}function il(e){var n;if(n=e[mn])return n;for(var t=e.parentNode;t;){if(n=t[Cr]||t[mn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=xm(e);e!==null;){if(t=e[mn])return t;e=xm(e)}return n}e=t,t=e.parentNode}return null}function Or(e){if(e=e[mn]||e[Cr]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ni(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(Y(33))}function er(e){var n=e[hd];return n||(n=e[hd]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function cn(e){e[Li]=!0}function Nv(e){e[po]=void 0}var Bv=new Set,Uv={};function _l(e,n){fr(e,n),fr(e+"Capture",n)}function fr(e,n){for(Uv[e]=n,e=0;e<n.length;e++)Bv.add(n[e])}var tb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),dd={},md={};function ab(e){return kc.call(md,e)?!0:kc.call(dd,e)?!1:tb.test(e)?md[e]=!0:(dd[e]=!0,!1)}var Ce=!1;function vd(){var e=Ce;return Ce=!1,e}function Xu(e,n,t){if(ab(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Au(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Yt(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Gn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Hv(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function lb(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,r=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(s){t=""+s,r.call(this,s)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(s){t=""+s},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ic(e){if(!e._valueTracker){var n=Hv(e)?"checked":"value";e._valueTracker=lb(e,n,""+e[n])}}function jv(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=Hv(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var rb=/[\n"\\]/g;function rt(e){return e.replace(rb,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Pc(e,n,t,a,l,r,s,f){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),n!=null?s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Gn(n)):e.value!==""+Gn(n)&&(e.value=""+Gn(n)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),n!=null?s==="number"&&e.value==n?rc(e,Gn(e.value)):rc(e,Gn(n)):t!=null?rc(e,Gn(t)):a!=null&&e.removeAttribute("value"),l==null&&r!=null&&(e.defaultChecked=!!r),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Gn(f):e.removeAttribute("name")}function qv(e,n,t,a,l,r,s,f){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),n!=null||t!=null){if(!(r!=="submit"&&r!=="reset"||n!=null)){Ic(e);return}t=t!=null?""+Gn(t):"",n=n!=null?""+Gn(n):t,f||n===e.value||(e.value=n),e.defaultValue=n}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=f?e.checked:!!a,e.defaultChecked=!!a,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Ic(e)}function rc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function nr(e,n,t,a){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Gn(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function Yv(e,n,t){if(n!=null&&(n=""+Gn(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Gn(t):""}function Lv(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(Y(92));if(ei(a)){if(1<a.length)throw Error(Y(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Gn(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Ic(e)}function hr(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var ib=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function yd(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||ib.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function Kv(e,n,t){if(n!=null&&typeof n!="object")throw Error(Y(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ce=!0);for(var l in n)a=n[l],n.hasOwnProperty(l)&&t[l]!==a&&(yd(e,l,a),Ce=!0)}else for(var r in n)n.hasOwnProperty(r)&&yd(e,r,n[r])}function s0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ub=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ob=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $u(e){return ob.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function xt(){}var Jc=null;function c0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zl=null,tr=null;function pd(e){var n=Or(e);if(n&&(e=n.stateNode)){var t=e[qn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Pc(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+rt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var l=a[qn]||null;if(!l)throw Error(Y(90));Pc(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&jv(a)}break e;case"textarea":Yv(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&nr(e,!!t.multiple,n,!1)}}}var ic=!1;function Gv(e,n,t){if(ic)return e(n,t);ic=!0;try{var a=e(n);return a}finally{if(ic=!1,(Zl!==null||tr!==null)&&(us(),Zl&&(n=Zl,e=tr,tr=Zl=null,pd(n),e)))for(n=0;n<e.length;n++)pd(e[n])}}function Ei(e,n){var t=e.stateNode;if(t===null)return null;var a=t[qn]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(Y(231,n,typeof t));return t}var Zt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Fc=!1;if(Zt)try{var $r={};Object.defineProperty($r,"passive",{get:function(){Fc=!0}}),window.addEventListener("test",$r,$r),window.removeEventListener("test",$r,$r)}catch{Fc=!1}var ga=null,f0=null,ku=null;function Qv(){if(ku)return ku;var e,n=f0,t=n.length,a,l="value"in ga?ga.value:ga.textContent,r=l.length;for(e=0;e<t&&n[e]===l[e];e++);var s=t-e;for(a=1;a<=s&&n[t-a]===l[r-a];a++);return ku=l.slice(e,1<a?1-a:void 0)}function Iu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ru(){return!0}function gd(){return!1}function An(e){function n(t,a,l,r,s){this._reactName=t,this._targetInst=l,this.type=a,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(r):r[f]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ru:gd,this.isPropagationStopped=gd,this}return Ye(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ru)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ru)},persist:function(){},isPersistent:Ru}),n}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ko=An(La),Ki=Ye({},La,{view:0,detail:0}),sb=An(Ki),uc,oc,kr,Io=Ye({},Ki,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:h0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kr&&(kr&&e.type==="mousemove"?(uc=e.screenX-kr.screenX,oc=e.screenY-kr.screenY):oc=uc=0,kr=e),uc)},movementY:function(e){return"movementY"in e?e.movementY:oc}}),bd=An(Io),cb=Ye({},Io,{dataTransfer:0}),fb=An(cb),hb=Ye({},Ki,{relatedTarget:0}),sc=An(hb),db=Ye({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),mb=An(db),vb=Ye({},La,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),yb=An(vb),pb=Ye({},La,{data:0}),Ed=An(pb),gb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Eb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Sb(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Eb[e])?!!n[e]:!1}function h0(){return Sb}var Tb=Ye({},Ki,{key:function(e){if(e.key){var n=gb[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Iu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?bb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:h0,charCode:function(e){return e.type==="keypress"?Iu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Iu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),wb=An(Tb),_b=Ye({},Io,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sd=An(_b),zb=Ye({},La,{submitter:0}),Cb=An(zb),Ob=Ye({},Ki,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:h0}),xb=An(Ob),Db=Ye({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ab=An(Db),Rb=Ye({},Io,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Mb=An(Rb),Nb=Ye({},La,{newState:0,oldState:0,source:0}),Bb=An(Nb),Ub=[9,13,27,32],d0=Zt&&"CompositionEvent"in window,ri=null;Zt&&"documentMode"in document&&(ri=document.documentMode);var Hb=Zt&&"TextEvent"in window&&!ri,Vv=Zt&&(!d0||ri&&8<ri&&11>=ri),Td=" ",wd=!1;function Zv(e,n){switch(e){case"keyup":return Ub.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Xl=!1;function jb(e,n){switch(e){case"compositionend":return Xv(n);case"keypress":return n.which!==32?null:(wd=!0,Td);case"textInput":return e=n.data,e===Td&&wd?null:e;default:return null}}function qb(e,n){if(Xl)return e==="compositionend"||!d0&&Zv(e,n)?(e=Qv(),ku=f0=ga=null,Xl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Vv&&n.locale!=="ko"?null:n.data;default:return null}}var Yb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _d(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Yb[e.type]:n==="textarea"}function $v(e,n,t,a){Zl?tr?tr.push(a):tr=[a]:Zl=a,n=Yo(n,"onChange"),0<n.length&&(t=new ko("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var ii=null,Si=null;function Lb(e){G1(e,0)}function Po(e){var n=ni(e);if(jv(n))return e}function zd(e,n){if(e==="change")return n}var kv=!1;if(Zt){var cc;if(Zt){var fc="oninput"in document;if(!fc){var Cd=document.createElement("div");Cd.setAttribute("oninput","return;"),fc=typeof Cd.oninput=="function"}cc=fc}else cc=!1;kv=cc&&(!document.documentMode||9<document.documentMode)}function Od(){ii&&(ii.detachEvent("onpropertychange",Iv),Si=ii=null)}function Iv(e){if(e.propertyName==="value"&&Po(Si)){var n=[];$v(n,Si,e,c0(e)),Gv(Lb,n)}}function Kb(e,n,t){e==="focusin"?(Od(),ii=n,Si=t,ii.attachEvent("onpropertychange",Iv)):e==="focusout"&&Od()}function Gb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Po(Si)}function Qb(e,n){if(e==="click")return Po(n)}function Vb(e,n){if(e==="input"||e==="change")return Po(n)}function Zb(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Pn=typeof Object.is=="function"?Object.is:Zb;function Ti(e,n){if(Pn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var l=t[a];if(!kc.call(n,l)||!Pn(e[l],n[l]))return!1}return!0}function Wc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function xd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Dd(e,n){var t=xd(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=xd(t)}}function Pv(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Pv(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Jv(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Wc(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Wc(e.document)}return n}function m0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Xb=Zt&&"documentMode"in document&&11>=document.documentMode,$l=null,ef=null,ui=null,nf=!1;function Ad(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;nf||$l==null||$l!==Wc(a)||(a=$l,"selectionStart"in a&&m0(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ui&&Ti(ui,a)||(ui=a,a=Yo(ef,"onSelect"),0<a.length&&(n=new ko("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=$l)))}function nl(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var kl={animationend:nl("Animation","AnimationEnd"),animationiteration:nl("Animation","AnimationIteration"),animationstart:nl("Animation","AnimationStart"),transitionrun:nl("Transition","TransitionRun"),transitionstart:nl("Transition","TransitionStart"),transitioncancel:nl("Transition","TransitionCancel"),transitionend:nl("Transition","TransitionEnd")},hc={},Fv={};Zt&&(Fv=document.createElement("div").style,"AnimationEvent"in window||(delete kl.animationend.animation,delete kl.animationiteration.animation,delete kl.animationstart.animation),"TransitionEvent"in window||delete kl.transitionend.transition);function zl(e){if(hc[e])return hc[e];if(!kl[e])return e;var n=kl[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Fv)return hc[e]=n[t];return e}var Wv=zl("animationend"),ey=zl("animationiteration"),ny=zl("animationstart"),$b=zl("transitionrun"),kb=zl("transitionstart"),Ib=zl("transitioncancel"),ty=zl("transitionend"),ay=new Map,tf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");tf.push("scrollEnd");function pt(e,n){ay.set(e,n),_l(n,[e])}var Pb=0;function Xt(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=yt.identifierPrefix;var t=Pb++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Rd(e){if(e==null||typeof e=="string")return e;var n=null,t=sr;if(t!==null)for(var a=0;a<t.length;a++){var l=e[t[a]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??e.default}function Ft(e,n){return e=Rd(e),n=Rd(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var go=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},tt=[],Il=0,v0=0;function Jo(){for(var e=Il,n=v0=Il=0;n<e;){var t=tt[n];tt[n++]=null;var a=tt[n];tt[n++]=null;var l=tt[n];tt[n++]=null;var r=tt[n];if(tt[n++]=null,a!==null&&l!==null){var s=a.pending;s===null?l.next=l:(l.next=s.next,s.next=l),a.pending=l}r!==0&&ly(t,l,r)}}function Fo(e,n,t,a){tt[Il++]=e,tt[Il++]=n,tt[Il++]=t,tt[Il++]=a,v0|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function y0(e,n,t,a){return Fo(e,n,t,a),bo(e)}function Cl(e,n){return Fo(e,null,null,n),bo(e)}function ly(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var l=!1,r=e.return;r!==null;)r.childLanes|=t,a=r.alternate,a!==null&&(a.childLanes|=t),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(l=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,l&&n!==null&&(l=31-kn(t),e=r.hiddenUpdates,a=e[l],a===null?e[l]=[n]:a.push(n),n.lane=t|536870912),r):null}function bo(e){if(50<pi)throw pi=0,ro=null,Error(Y(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Pl={};function Jb(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Un(e,n,t,a){return new Jb(e,n,t,a)}function p0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qt(e,n){var t=e.alternate;return t===null?(t=Un(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function ry(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Pu(e,n,t,a,l,r){var s=0;if(a=e,typeof a=="function")p0(a)&&(s=1);else if(typeof a=="string")s=zE(e,t,Rt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Qc:return e=Un(31,t,n,l),e.elementType=Qc,e.lanes=r,e;case Ql:return sl(t.children,l,r,n);case Tv:s=8,l|=24;break;case Lc:return e=Un(12,t,n,l|2),e.elementType=Lc,e.lanes=r,e;case Kc:return e=Un(13,t,n,l),e.elementType=Kc,e.lanes=r,e;case Gc:return e=Un(19,t,n,l),e.elementType=Gc,e.lanes=r,e;case q2:case Vc:return e=l|32,e=Un(30,t,n,e),e.elementType=Vc,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Ot:s=10;break e;case wv:s=9;break e;case l0:s=11;break e;case r0:s=14;break e;case ma:s=16,a=null;break e}s=29,t=Error(Y(130,e===null?"null":typeof e,"")),a=null}return n=Un(s,t,n,l),n.elementType=e,n.type=a,n.lanes=r,n}function sl(e,n,t,a){return e=Un(7,e,a,n),e.lanes=t,e}function dc(e,n,t){return e=Un(6,e,null,n),e.lanes=t,e}function iy(e){var n=Un(18,null,null,0);return n.stateNode=e,n}function mc(e,n,t){return n=Un(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Md=new WeakMap;function it(e,n){if(typeof e=="object"&&e!==null){var t=Md.get(e);return t!==void 0?t:(n={value:e,source:n,stack:sd(n)},Md.set(e,n),n)}return{value:e,source:n,stack:sd(n)}}var Jl=[],Fl=0,Eo=null,wi=0,at=[],lt=0,Ba=null,Dt=1,At="";function Kt(e,n){Jl[Fl++]=wi,Jl[Fl++]=Eo,Eo=e,wi=n}function uy(e,n,t){at[lt++]=Dt,at[lt++]=At,at[lt++]=Ba,Ba=e;var a=Dt;e=At;var l=32-kn(a)-1;a&=~(1<<l),t+=1;var r=32-kn(n)+l;if(30<r){var s=l-l%5;r=(a&(1<<s)-1).toString(32),a>>=s,l-=s,Dt=1<<32-kn(n)+l|t<<l|a,At=r+e}else Dt=1<<r|t<<l|a,At=e}function Wo(e){e.return!==null&&(Kt(e,1),uy(e,1,0))}function g0(e){for(;e===Eo;)Eo=Jl[--Fl],Jl[Fl]=null,wi=Jl[--Fl],Jl[Fl]=null;for(;e===Ba;)Ba=at[--lt],at[lt]=null,At=at[--lt],at[lt]=null,Dt=at[--lt],at[lt]=null}function oy(e,n){at[lt++]=Dt,at[lt++]=At,at[lt++]=Ba,Dt=n.id,At=n.overflow,Ba=e}var fn=null,Ge=null,Ee=!1,_a=null,ut=!1,af=Error(Y(519));function Ua(e){var n=Error(Y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _i(it(n,e)),af}function Nd(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[mn]=e,n[qn]=a,t){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(t=0;t<xi.length;t++)Se(xi[t],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),qv(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),Lv(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||V1(n.textContent,t)?(a.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),a.onScroll!=null&&Se("scroll",n),a.onScrollEnd!=null&&Se("scrollend",n),a.onClick!=null&&(n.onclick=xt),n=!0):n=!1,n||Ua(e,!0)}function So(e){for(fn=e.return;fn;)switch(fn.tag){case 5:case 31:case 13:ut=!1;return;case 27:case 3:ut=!0;return;default:fn=fn.return}}function Ul(e){if(e!==fn)return!1;if(!Ee)return So(e),Ee=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Gf(e.type,e.memoizedProps)),t=!t),t&&Ge&&Ua(e),So(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Y(317));Ge=Om(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Y(317));Ge=Om(e)}else n===27?(n=Ge,Ka(e.type)?(e=Xf,Xf=null,Ge=e):Ge=n):Ge=fn?ot(e.stateNode.nextSibling):null;return!0}function ml(){Ge=fn=null,Ee=!1}function vc(){var e=_a;return e!==null&&(Nn===null?Nn=e:Nn.push.apply(Nn,e),_a=null),e}function _i(e){_a===null?_a=[e]:_a.push(e)}var lf=Bt(null),Ol=null,Gt=null;function ba(e,n,t){Ve(lf,n._currentValue),n._currentValue=t}function Vt(e){e._currentValue=lf.current,yn(lf)}function Ju(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function rf(e,n,t,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var r=l.dependencies;if(r!==null){var s=l.child;r=r.firstContext;e:for(;r!==null;){var f=r;r=l;for(var m=0;m<n.length;m++)if(f.context===n[m]){r.lanes|=t,f=r.alternate,f!==null&&(f.lanes|=t),Ju(r.return,t,e),a||(s=null);break e}r=f.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(Y(341));s.lanes|=t,r=s.alternate,r!==null&&(r.lanes|=t),Ju(s,t,e),s=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=t,s=l.alternate,s!==null&&(s.lanes|=t),Ju(l.return,t,e),s=l.child,s=s!==null?s.sibling:null):s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===e){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function vl(e,n,t,a){e=null;for(var l=n,r=!1;l!==null;){if(!r){if(l.flags&524288)r=!0;else if(l.flags&262144)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(Y(387));if(s=s.memoizedProps,s!==null){var f=l.type;Pn(l.pendingProps.value,s.value)||(e!==null?e.push(f):e=[f])}}else if(l===ho.current){if(s=l.alternate,s===null)throw Error(Y(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Er):e=[Er])}l=l.return}return e!==null&&rf(n,e,t,a),n.flags|=262144,e!==null}function To(e){for(e=e.firstContext;e!==null;){if(!Pn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function yl(e){Ol=e,Gt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vn(e){return sy(Ol,e)}function Mu(e,n){return Ol===null&&yl(e),sy(e,n)}function sy(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Gt===null){if(e===null)throw Error(Y(308));Gt=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Gt=Gt.next=n;return t}var Fb=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},Wb=ln.unstable_scheduleCallback,e3=ln.unstable_NormalPriority,We={$$typeof:Ot,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function b0(){return{controller:new Fb,data:new Map,refCount:0}}function Gi(e){e.refCount--,e.refCount===0&&Wb(e3,function(){e.controller.abort()})}function Bd(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var ti=null;function n3(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var oi=null,uf=0,pl=0,ar=null;function t3(e,n){if(oi===null){var t=oi=[];uf=0,pl=$0(),ar={status:"pending",value:void 0,then:function(a){t.push(a)}}}return uf++,n.then(Ud,Ud),n}function Ud(){if(--uf===0&&(ti=null,oi!==null)){ar!==null&&(ar.status="fulfilled");var e=oi;oi=null,pl=0,ar=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function a3(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var l=0;l<t.length;l++)(0,t[l])(n)},function(l){for(a.status="rejected",a.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),a}var Hd=he.S;he.S=function(e,n){if(O1=Xn(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&t3(e,n),ti!==null)for(var t=pr;t!==null;)Bd(t,ti),t=t.next;if(t=e.types,t!==null){for(var a=pr;a!==null;)Bd(a,t),a=a.next;if(pl!==0){a=ti,a===null&&(a=ti=[]);for(var l=0;l<t.length;l++){var r=t[l];a.indexOf(r)===-1&&a.push(r)}}}Hd!==null&&Hd(e,n)};var cl=Bt(null);function E0(){var e=cl.current;return e!==null?e:qe.pooledCache}function Fu(e,n){n===null?Ve(cl,cl.current):Ve(cl,n.pool)}function cy(){var e=E0();return e===null?null:{parent:We._currentValue,pool:e}}var xr=Error(Y(460)),S0=Error(Y(474)),es=Error(Y(542)),wo={then:function(){}};function jd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function fy(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(xt,xt),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Yd(e),e===void 0&&!("reason"in n)?Error(Y(600)):e;default:if(typeof n.status=="string")n.then(xt,xt);else{if(e=qe,e!==null&&100<e.shellSuspendCounter)throw Error(Y(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=a}},function(a){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Yd(e),e}throw fl=n,xr}}function ll(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(fl=t,xr):t}}var fl=null;function qd(){if(fl===null)throw Error(Y(459));var e=fl;return fl=null,e}function Yd(e){if(e===xr||e===es)throw Error(Y(483))}var lr=null,zi=0;function Nu(e){var n=zi;return zi+=1,lr===null&&(lr=[]),fy(lr,e,n)}function ca(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Bu(e,n){throw n.$$typeof===j2?Error(Y(525)):(e=Object.prototype.toString.call(n),Error(Y(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function hy(e){function n(w,E){if(e){var C=w.deletions;C===null?(w.deletions=[E],w.flags|=16):C.push(E)}}function t(w,E){if(!e)return null;for(;E!==null;)n(w,E),E=E.sibling;return null}function a(w){for(var E=new Map;w!==null;)w.key===null?E.set(w.index,w):E.set(w.key,w),w=w.sibling;return E}function l(w,E){return w=Qt(w,E),w.index=0,w.sibling=null,w}function r(w,E,C){return w.index=C,e?(C=w.alternate,C!==null?(C=C.index,C<E?(w.flags|=2,E):C):(w.flags|=134217730,E)):(w.flags|=1048576,E)}function s(w){return e&&w.alternate===null&&(w.flags|=134217730),w}function f(w,E,C,M){return E===null||E.tag!==6?(E=dc(C,w.mode,M),E.return=w,E):(E=l(E,C),E.return=w,E)}function m(w,E,C,M){var X=C.type;return X===Ql?(w=_(w,E,C.props.children,M,C.key),ca(w,C),w):E!==null&&(E.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===ma&&ll(X)===E.type)?(E=l(E,C.props),ca(E,C),E.return=w,E):(E=Pu(C.type,C.key,C.props,null,w.mode,M),ca(E,C),E.return=w,E)}function g(w,E,C,M){return E===null||E.tag!==4||E.stateNode.containerInfo!==C.containerInfo||E.stateNode.implementation!==C.implementation?(E=mc(C,w.mode,M),E.return=w,E):(E=l(E,C.children||[]),E.return=w,E)}function _(w,E,C,M,X){return E===null||E.tag!==7?(E=sl(C,w.mode,M,X),E.return=w,E):(E=l(E,C),E.return=w,E)}function z(w,E,C){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return E=dc(""+E,w.mode,C),E.return=w,E;if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Cu:return C=Pu(E.type,E.key,E.props,null,w.mode,C),ca(C,E),C.return=w,C;case Wr:return E=mc(E,w.mode,C),E.return=w,E;case ma:return E=ll(E),z(w,E,C)}if(ei(E)||Xr(E))return E=sl(E,w.mode,C,null),E.return=w,E;if(typeof E.then=="function")return z(w,Nu(E),C);if(E.$$typeof===Ot)return z(w,Mu(w,E),C);Bu(w,E)}return null}function b(w,E,C,M){var X=E!==null?E.key:null;if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return X!==null?null:f(w,E,""+C,M);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case Cu:return C.key===X?m(w,E,C,M):null;case Wr:return C.key===X?g(w,E,C,M):null;case ma:return C=ll(C),b(w,E,C,M)}if(ei(C)||Xr(C))return X!==null?null:_(w,E,C,M,null);if(typeof C.then=="function")return b(w,E,Nu(C),M);if(C.$$typeof===Ot)return b(w,E,Mu(w,C),M);Bu(w,C)}return null}function T(w,E,C,M,X){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return w=w.get(C)||null,f(E,w,""+M,X);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Cu:return w=w.get(M.key===null?C:M.key)||null,m(E,w,M,X);case Wr:return w=w.get(M.key===null?C:M.key)||null,g(E,w,M,X);case ma:return M=ll(M),T(w,E,C,M,X)}if(ei(M)||Xr(M))return w=w.get(C)||null,_(E,w,M,X,null);if(typeof M.then=="function")return T(w,E,C,Nu(M),X);if(M.$$typeof===Ot)return T(w,E,C,Mu(E,M),X);Bu(E,M)}return null}function H(w,E,C,M){for(var X=null,se=null,F=E,ae=E=0,ge=null;F!==null&&ae<C.length;ae++){F.index>ae?(ge=F,F=null):ge=F.sibling;var ue=b(w,F,C[ae],M);if(ue===null){F===null&&(F=ge);break}e&&F&&ue.alternate===null&&n(w,F),E=r(ue,E,ae),se===null?X=ue:se.sibling=ue,se=ue,F=ge}if(ae===C.length)return t(w,F),Ee&&Kt(w,ae),X;if(F===null){for(;ae<C.length;ae++)F=z(w,C[ae],M),F!==null&&(E=r(F,E,ae),se===null?X=F:se.sibling=F,se=F);return Ee&&Kt(w,ae),X}for(F=a(F);ae<C.length;ae++)ge=T(F,w,ae,C[ae],M),ge!==null&&(e&&(ue=ge.alternate,ue!==null&&F.delete(ue.key===null?ae:ue.key)),E=r(ge,E,ae),se===null?X=ge:se.sibling=ge,se=ge);return e&&F.forEach(function(En){return n(w,En)}),Ee&&Kt(w,ae),X}function q(w,E,C,M){if(C==null)throw Error(Y(151));for(var X=null,se=null,F=E,ae=E=0,ge=null,ue=C.next();F!==null&&!ue.done;ae++,ue=C.next()){F.index>ae?(ge=F,F=null):ge=F.sibling;var En=b(w,F,ue.value,M);if(En===null){F===null&&(F=ge);break}e&&F&&En.alternate===null&&n(w,F),E=r(En,E,ae),se===null?X=En:se.sibling=En,se=En,F=ge}if(ue.done)return t(w,F),Ee&&Kt(w,ae),X;if(F===null){for(;!ue.done;ae++,ue=C.next())ue=z(w,ue.value,M),ue!==null&&(E=r(ue,E,ae),se===null?X=ue:se.sibling=ue,se=ue);return Ee&&Kt(w,ae),X}for(F=a(F);!ue.done;ae++,ue=C.next())ue=T(F,w,ae,ue.value,M),ue!==null&&(e&&(ge=ue.alternate,ge!==null&&F.delete(ge.key===null?ae:ge.key)),E=r(ue,E,ae),se===null?X=ue:se.sibling=ue,se=ue);return e&&F.forEach(function(Rn){return n(w,Rn)}),Ee&&Kt(w,ae),X}function P(w,E,C,M){if(typeof C=="object"&&C!==null&&C.type===Ql&&C.key===null&&C.props.ref===void 0&&(C=C.props.children),typeof C=="object"&&C!==null){switch(C.$$typeof){case Cu:e:{for(var X=C.key;E!==null;){if(E.key===X){if(X=C.type,X===Ql){if(E.tag===7){t(w,E.sibling),M=l(E,C.props.children),ca(M,C),M.return=w,w=M;break e}}else if(E.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===ma&&ll(X)===E.type){t(w,E.sibling),M=l(E,C.props),ca(M,C),M.return=w,w=M;break e}t(w,E);break}else n(w,E);E=E.sibling}C.type===Ql?(M=sl(C.props.children,w.mode,M,C.key),ca(M,C),M.return=w,w=M):(M=Pu(C.type,C.key,C.props,null,w.mode,M),ca(M,C),M.return=w,w=M)}return s(w);case Wr:e:{for(X=C.key;E!==null;){if(E.key===X)if(E.tag===4&&E.stateNode.containerInfo===C.containerInfo&&E.stateNode.implementation===C.implementation){t(w,E.sibling),M=l(E,C.children||[]),M.return=w,w=M;break e}else{t(w,E);break}else n(w,E);E=E.sibling}M=mc(C,w.mode,M),M.return=w,w=M}return s(w);case ma:return C=ll(C),P(w,E,C,M)}if(ei(C))return H(w,E,C,M);if(Xr(C)){if(X=Xr(C),typeof X!="function")throw Error(Y(150));return C=X.call(C),q(w,E,C,M)}if(typeof C.then=="function")return P(w,E,Nu(C),M);if(C.$$typeof===Ot)return P(w,E,Mu(w,C),M);Bu(w,C)}return typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint"?(C=""+C,E!==null&&E.tag===6?(t(w,E.sibling),M=l(E,C),M.return=w,w=M):(t(w,E),M=dc(C,w.mode,M),M.return=w,w=M),s(w)):t(w,E)}return function(w,E,C,M){try{zi=0;var X=P(w,E,C,M);return lr=null,X}catch(F){if(F===xr||F===es)throw F;var se=Un(29,F,null,w.mode);return se.lanes=M,se.return=w,se}finally{}}}var gl=hy(!0),dy=hy(!1),va=!1;function T0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function of(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ca(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,De&2){var l=a.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),a.pending=n,n=bo(e),ly(e,null,t),n}return Fo(e,a,n,t),bo(e)}function si(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Av(e,t)}}function yc(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var l=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var s={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};r===null?l=r=s:r=r.next=s,t=t.next}while(t!==null);r===null?l=r=n:r=r.next=n}else l=r=n;t={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var sf=!1;function ci(){if(sf){var e=ar;if(e!==null)throw e}}function fi(e,n,t,a){sf=!1;var l=e.updateQueue;va=!1;var r=l.firstBaseUpdate,s=l.lastBaseUpdate,f=l.shared.pending;if(f!==null){l.shared.pending=null;var m=f,g=m.next;m.next=null,s===null?r=g:s.next=g,s=m;var _=e.alternate;_!==null&&(_=_.updateQueue,f=_.lastBaseUpdate,f!==s&&(f===null?_.firstBaseUpdate=g:f.next=g,_.lastBaseUpdate=m))}if(r!==null){var z=l.baseState;s=0,_=g=m=null,f=r;do{var b=f.lane&-536870913,T=b!==f.lane;if(T?(_e&b)===b:(a&b)===b){b!==0&&b===pl&&(sf=!0),_!==null&&(_=_.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var H=e,q=f;b=n;var P=t;switch(q.tag){case 1:if(H=q.payload,typeof H=="function"){z=H.call(P,z,b);break e}z=H;break e;case 3:H.flags=H.flags&-65537|128;case 0:if(H=q.payload,b=typeof H=="function"?H.call(P,z,b):H,b==null)break e;z=Ye({},z,b);break e;case 2:va=!0}}b=f.callback,b!==null&&(e.flags|=64,T&&(e.flags|=8192),T=l.callbacks,T===null?l.callbacks=[b]:T.push(b))}else T={lane:b,tag:f.tag,payload:f.payload,callback:f.callback,next:null},_===null?(g=_=T,m=z):_=_.next=T,s|=b;if(f=f.next,f===null){if(f=l.shared.pending,f===null)break;T=f,f=T.next,T.next=null,l.lastBaseUpdate=T,l.shared.pending=null}}while(!0);_===null&&(m=z),l.baseState=m,l.firstBaseUpdate=g,l.lastBaseUpdate=_,r===null&&(l.shared.lanes=0),qa|=s,e.lanes=s,e.memoizedState=z}}function my(e,n){if(typeof e!="function")throw Error(Y(191,e));e.call(n)}function vy(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)my(t[e],n)}var Ha=Bt(null),_o=Bt(0);function Ld(e,n){e=Pt,Ve(_o,e),Ve(Ha,n),Pt=e|n.baseLanes}function cf(){Ve(_o,Pt),Ve(Ha,Ha.current)}function w0(){Pt=_o.current,yn(Ha),yn(_o)}var bn=Bt(null),wn=null;function Oa(e){var n=e.alternate;Ve(pn,pn.current&1),Ve(bn,e),wn===null&&(n===null||Ha.current!==null||n.memoizedState!==null)&&(wn=e)}function ff(e){Ve(pn,pn.current),Ve(bn,e),wn===null&&(wn=e)}function yy(e){e.tag===22?(Ve(pn,pn.current),Ve(bn,e),wn===null&&(wn=e)):xa()}function xa(){Ve(pn,pn.current),Ve(bn,bn.current)}function Qn(e){yn(bn),wn===e&&(wn=null),yn(pn)}var pn=Bt(0);function Ci(e,n){Ve(bn,bn.current),Ve(pn,n)}function _0(e){yn(pn),yn(bn),wn===e&&(wn=null)}function zo(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Zf(t)||J0(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var $t=0,pe=null,je=null,Fe=null,Co=!1,rr=!1,bl=!1,Oo=0,Oi=0,ir=null,l3=0;function ke(){throw Error(Y(321))}function z0(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Pn(e[t],n[t]))return!1;return!0}function C0(e,n,t,a,l,r){return $t=r,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,he.H=e===null||e.memoizedState===null?$y:ky,bl=!1,r=t(a,l),bl=!1,rr&&(r=gy(n,t,a,l)),py(e),r}function py(e){he.H=xo;var n=je!==null&&je.next!==null;if($t=0,Fe=je=pe=null,Co=!1,Oi=0,ir=null,n)throw Error(Y(300));e===null||en||(e=e.dependencies,e!==null&&To(e)&&(en=!0))}function gy(e,n,t,a){pe=e;var l=0;do{if(rr&&(ir=null),Oi=0,rr=!1,25<=l)throw Error(Y(301));if(l+=1,Fe=je=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}he.H=h3,r=n(t,a)}while(rr);return r}function r3(){var e=he.H,n=e.useState()[0];return n=typeof n.then=="function"?Qi(n):n,e=e.useState()[0],(je!==null?je.memoizedState:null)!==e&&(pe.flags|=1024),n}function O0(){var e=Oo!==0;return Oo=0,e}function x0(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function D0(e){if(Co){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Co=!1}$t=0,Fe=je=pe=null,rr=!1,Oi=Oo=0,ir=null}function xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fe===null?pe.memoizedState=Fe=e:Fe=Fe.next=e,Fe}function Je(){if(je===null){var e=pe.alternate;e=e!==null?e.memoizedState:null}else e=je.next;var n=Fe===null?pe.memoizedState:Fe.next;if(n!==null)Fe=n,je=e;else{if(e===null)throw pe.alternate===null?Error(Y(467)):Error(Y(310));je=e,e={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},Fe===null?pe.memoizedState=Fe=e:Fe=Fe.next=e}return Fe}function ns(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qi(e){var n=Oi;return Oi+=1,ir===null&&(ir=[]),e=fy(ir,e,n),n=pe,(Fe===null?n.memoizedState:Fe.next)===null&&(n=n.alternate,he.H=n===null||n.memoizedState===null?$y:ky),e}function ts(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Qi(e);if(e.$$typeof===L2)return;if(e.$$typeof===Ot)return vn(e)}throw Error(Y(438,String(e)))}function A0(e){var n=null,t=pe.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=pe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=ns(),pe.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=Y2;return n.index++,t}function kt(e,n){return typeof n=="function"?n(e):n}function Wu(e){var n=Je();return R0(n,je,e)}function R0(e,n,t){var a=e.queue;if(a===null)throw Error(Y(311));a.lastRenderedReducer=t;var l=e.baseQueue,r=a.pending;if(r!==null){if(l!==null){var s=l.next;l.next=r.next,r.next=s}n.baseQueue=l=r,a.pending=null}if(r=e.baseState,l===null)e.memoizedState=r;else{n=l.next;var f=s=null,m=null,g=n,_=!1;do{var z=g.lane&-536870913;if(z!==g.lane?(_e&z)===z:($t&z)===z){var b=g.revertLane;if(b===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),z===pl&&(_=!0);else if(($t&b)===b){g=g.next,b===pl&&(_=!0);continue}else z={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(f=m=z,s=r):m=m.next=z,pe.lanes|=b,qa|=b;z=g.action,bl&&t(r,z),r=g.hasEagerState?g.eagerState:t(r,z)}else b={lane:z,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(f=m=b,s=r):m=m.next=b,pe.lanes|=z,qa|=z;g=g.next}while(g!==null&&g!==n);if(m===null?s=r:m.next=f,!Pn(r,e.memoizedState)&&(en=!0,_&&(t=ar,t!==null)))throw t;e.memoizedState=r,e.baseState=s,e.baseQueue=m,a.lastRenderedState=r}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function pc(e){var n=Je(),t=n.queue;if(t===null)throw Error(Y(311));t.lastRenderedReducer=e;var a=t.dispatch,l=t.pending,r=n.memoizedState;if(l!==null){t.pending=null;var s=l=l.next;do r=e(r,s.action),s=s.next;while(s!==l);Pn(r,n.memoizedState)||(en=!0),n.memoizedState=r,n.baseQueue===null&&(n.baseState=r),t.lastRenderedState=r}return[r,a]}function by(e,n,t){var a=pe,l=Je(),r=Ee;if(r){if(t===void 0)throw Error(Y(407));t=t()}else t=n();var s=!Pn((je||l).memoizedState,t);if(s&&(l.memoizedState=t,en=!0),l=l.queue,M0(Ty.bind(null,a,l,e),[e]),e=l.getSnapshot!==n||s||Fe!==null&&(Fe.memoizedState.tag&1)!==0,dr(e?9:8,{destroy:void 0},Sy.bind(null,a,l,t,n),null),e){if(a.flags|=2048,qe===null)throw Error(Y(349));r||$t&127||Ey(a,n,t)}return t}function Ey(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=pe.updateQueue,n===null?(n=ns(),pe.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Sy(e,n,t,a){n.value=t,n.getSnapshot=a,wy(n)&&_y(e)}function Ty(e,n,t){return t(function(){wy(n)&&_y(e)})}function wy(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Pn(e,t)}catch{return!0}}function _y(e){var n=Cl(e,2);n!==null&&Hn(n,e,2)}function hf(e){var n=xn();if(typeof e=="function"){var t=e;if(e=t(),bl){pa(!0);try{t()}finally{pa(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:kt,lastRenderedState:e},n}function zy(e,n,t,a){return e.baseState=t,R0(e,je,typeof a=="function"?a:kt)}function i3(e,n,t,a,l){if(ls(e))throw Error(Y(485));if(e=n.action,e!==null){var r={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};he.T!==null?t(!0):r.isTransition=!1,a(r),t=n.pending,t===null?(r.next=n.pending=r,Cy(n,r)):(r.next=t.next,n.pending=t.next=r)}}function Cy(e,n){var t=n.action,a=n.payload,l=e.state;if(n.isTransition){var r=he.T,s={};s.types=r!==null?r.types:null,he.T=s;try{var f=t(l,a),m=he.S;m!==null&&m(s,f),Kd(e,n,f)}catch(g){df(e,n,g)}finally{r!==null&&s.types!==null&&(r.types=s.types),he.T=r}}else try{r=t(l,a),Kd(e,n,r)}catch(g){df(e,n,g)}}function Kd(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Gd(e,n,a)},function(a){return df(e,n,a)}):Gd(e,n,t)}function Gd(e,n,t){n.status="fulfilled",n.value=t,Oy(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,Cy(e,t)))}function df(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,Oy(n),n=n.next;while(n!==a)}e.action=null}function Oy(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function xy(e,n){return n}function Qd(e,n){if(Ee){var t=qe.formState;if(t!==null){e:{var a=pe;if(Ee){if(Ge){n:{for(var l=Ge,r=ut;l.nodeType!==8;){if(!r){l=null;break n}if(l=ot(l.nextSibling),l===null){l=null;break n}}r=l.data,l=r==="F!"||r==="F"?l:null}if(l){Ge=ot(l.nextSibling),a=l.data==="F!";break e}}Ua(a)}a=!1}a&&(n=t[0])}}return t=xn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xy,lastRenderedState:n},t.queue=a,t=Vy.bind(null,pe,a),a.dispatch=t,a=hf(!1),r=H0.bind(null,pe,!1,a.queue),a=xn(),l={state:n,dispatch:null,action:e,pending:null},a.queue=l,t=i3.bind(null,pe,l,r,t),l.dispatch=t,a.memoizedState=e,[n,t,!1]}function Vd(e){var n=Je();return Dy(n,je,e)}function Dy(e,n,t){if(n=R0(e,n,xy)[0],e=Wu(kt)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Qi(n)}catch(s){throw s===xr?es:s}else a=n;n=Je();var l=n.queue,r=l.dispatch;return t!==n.memoizedState&&(pe.flags|=2048,dr(9,{destroy:void 0},u3.bind(null,l,t),null)),[a,r,e]}function u3(e,n){e.action=n}function Zd(e){var n=Je(),t=je;if(t!==null)return Dy(n,t,e);Je(),n=n.memoizedState,t=Je();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function dr(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=pe.updateQueue,n===null&&(n=ns(),pe.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function Ay(){return Je().memoizedState}function eo(e,n,t,a){var l=xn();pe.flags|=e,l.memoizedState=dr(1|n,{destroy:void 0},t,a===void 0?null:a)}function as(e,n,t,a){var l=Je();a=a===void 0?null:a;var r=l.memoizedState.inst;je!==null&&a!==null&&z0(a,je.memoizedState.deps)?l.memoizedState=dr(n,r,t,a):(pe.flags|=e,l.memoizedState=dr(1|n,r,t,a))}function Xd(e,n){eo(8390656,8,e,n)}function M0(e,n){as(2048,8,e,n)}function o3(e){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=ns(),pe.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function Ry(e){var n=Je().memoizedState;return o3({ref:n,nextImpl:e}),function(){if(De&2)throw Error(Y(440));return n.impl.apply(void 0,arguments)}}function My(e,n){return as(4,2,e,n)}function Ny(e,n){return as(4,4,e,n)}function By(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Uy(e,n,t){t=t!=null?t.concat([e]):null,as(4,4,By.bind(null,n,e),t)}function N0(){}function Hy(e,n){var t=Je();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&z0(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function jy(e,n){var t=Je();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&z0(n,a[1]))return a[0];if(a=e(),bl){pa(!0);try{e()}finally{pa(!1)}}return t.memoizedState=[a,n],a}function B0(e,n,t){return t===void 0||$t&1073741824&&!(_e&261930)?e.memoizedState=n:(e.memoizedState=t,e=D1(),pe.lanes|=e,qa|=e,t)}function qy(e,n,t,a){return Pn(t,n)?t:Ha.current!==null?(e=B0(e,t,a),Pn(e,n)||(en=!0),e):!($t&106)||$t&1073741824&&!(_e&261930)?(en=!0,e.memoizedState=t):(e=D1(),pe.lanes|=e,qa|=e,n)}function Yy(e,n,t,a,l){var r=Ae.p;Ae.p=r!==0&&8>r?r:8;var s=he.T,f={};f.types=s!==null?s.types:null,he.T=f,H0(e,!1,n,t);try{var m=l(),g=he.S;if(g!==null&&g(f,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var _=a3(m,a);hi(e,n,_,In(e))}else hi(e,n,a,In(e))}catch(z){hi(e,n,{then:function(){},status:"rejected",reason:z},In())}finally{Ae.p=r,s!==null&&f.types!==null&&(s.types=f.types),he.T=s}}function s3(){}function mf(e,n,t,a){if(e.tag!==5)throw Error(Y(476));var l=Ly(e).queue;Yy(e,l,n,ol,t===null?s3:function(){return Ky(e),t(a)})}function Ly(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:ol,baseState:ol,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:kt,lastRenderedState:ol},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:kt,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Ky(e){var n=Ly(e);n.next===null&&(n=e.alternate.memoizedState),hi(e,n.next.queue,{},In())}function U0(){return vn(Er)}function Gy(){return Je().memoizedState}function Qy(){return Je().memoizedState}function c3(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=In();e=za(t);var a=Ca(n,e,t);a!==null&&(Hn(a,n,t),si(a,n,t)),n={cache:b0()},e.payload=n;return}n=n.return}}function f3(e,n,t){var a=In();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},ls(e)?Zy(n,t):(t=y0(e,n,t,a),t!==null&&(Hn(t,e,a),Xy(t,n,a)))}function Vy(e,n,t){var a=In();hi(e,n,t,a)}function hi(e,n,t,a){var l={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(ls(e))Zy(n,l);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=n.lastRenderedReducer,r!==null))try{var s=n.lastRenderedState,f=r(s,t);if(l.hasEagerState=!0,l.eagerState=f,Pn(f,s))return Fo(e,n,l,0),qe===null&&Jo(),!1}catch{}finally{}if(t=y0(e,n,l,a),t!==null)return Hn(t,e,a),Xy(t,n,a),!0}return!1}function H0(e,n,t,a){if(a={lane:2,revertLane:$0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ls(e)){if(n)throw Error(Y(479))}else n=y0(e,t,a,2),n!==null&&Hn(n,e,2)}function ls(e){var n=e.alternate;return e===pe||n!==null&&n===pe}function Zy(e,n){rr=Co=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Xy(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Av(e,t)}}var xo={readContext:vn,use:ts,useCallback:ke,useContext:ke,useEffect:ke,useImperativeHandle:ke,useLayoutEffect:ke,useInsertionEffect:ke,useMemo:ke,useReducer:ke,useRef:ke,useState:ke,useDebugValue:ke,useDeferredValue:ke,useTransition:ke,useSyncExternalStore:ke,useId:ke,useHostTransitionStatus:ke,useFormState:ke,useActionState:ke,useOptimistic:ke,useMemoCache:ke,useCacheRefresh:ke,useEffectEvent:ke},$y={readContext:vn,use:ts,useCallback:function(e,n){return xn().memoizedState=[e,n===void 0?null:n],e},useContext:vn,useEffect:Xd,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,eo(4194308,4,By.bind(null,n,e),t)},useLayoutEffect:function(e,n){return eo(4194308,4,e,n)},useInsertionEffect:function(e,n){eo(4,2,e,n)},useMemo:function(e,n){var t=xn();n=n===void 0?null:n;var a=e();if(bl){pa(!0);try{e()}finally{pa(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=xn();if(t!==void 0){var l=t(n);if(bl){pa(!0);try{t(n)}finally{pa(!1)}}}else l=n;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=f3.bind(null,pe,e),[a.memoizedState,e]},useRef:function(e){var n=xn();return e={current:e},n.memoizedState=e},useState:function(e){e=hf(e);var n=e.queue,t=Vy.bind(null,pe,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:N0,useDeferredValue:function(e,n){var t=xn();return B0(t,e,n)},useTransition:function(){var e=hf(!1);return e=Yy.bind(null,pe,e.queue,!0,!1),xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=pe,l=xn();if(Ee){if(t===void 0)throw Error(Y(407));t=t()}else{if(t=n(),qe===null)throw Error(Y(349));_e&127||Ey(a,n,t)}l.memoizedState=t;var r={value:t,getSnapshot:n};return l.queue=r,Xd(Ty.bind(null,a,r,e),[e]),a.flags|=2048,dr(9,{destroy:void 0},Sy.bind(null,a,r,t,n),null),t},useId:function(){var e=xn(),n=qe.identifierPrefix;if(Ee){var t=At,a=Dt;t=(a&~(1<<32-kn(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Oo++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=l3++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:U0,useFormState:Qd,useActionState:Qd,useOptimistic:function(e){var n=xn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=H0.bind(null,pe,!0,t),t.dispatch=n,[e,n]},useMemoCache:A0,useCacheRefresh:function(){return xn().memoizedState=c3.bind(null,pe)},useEffectEvent:function(e){var n=xn(),t={impl:e};return n.memoizedState=t,function(){if(De&2)throw Error(Y(440));return t.impl.apply(void 0,arguments)}}},ky={readContext:vn,use:ts,useCallback:Hy,useContext:vn,useEffect:M0,useImperativeHandle:Uy,useInsertionEffect:My,useLayoutEffect:Ny,useMemo:jy,useReducer:Wu,useRef:Ay,useState:function(){return Wu(kt)},useDebugValue:N0,useDeferredValue:function(e,n){var t=Je();return qy(t,je.memoizedState,e,n)},useTransition:function(){var e=Wu(kt)[0],n=Je().memoizedState;return[typeof e=="boolean"?e:Qi(e),n]},useSyncExternalStore:by,useId:Gy,useHostTransitionStatus:U0,useFormState:Vd,useActionState:Vd,useOptimistic:function(e,n){var t=Je();return zy(t,je,e,n)},useMemoCache:A0,useCacheRefresh:Qy,useEffectEvent:Ry},h3={readContext:vn,use:ts,useCallback:Hy,useContext:vn,useEffect:M0,useImperativeHandle:Uy,useInsertionEffect:My,useLayoutEffect:Ny,useMemo:jy,useReducer:pc,useRef:Ay,useState:function(){return pc(kt)},useDebugValue:N0,useDeferredValue:function(e,n){var t=Je();return je===null?B0(t,e,n):qy(t,je.memoizedState,e,n)},useTransition:function(){var e=pc(kt)[0],n=Je().memoizedState;return[typeof e=="boolean"?e:Qi(e),n]},useSyncExternalStore:by,useId:Gy,useHostTransitionStatus:U0,useFormState:Zd,useActionState:Zd,useOptimistic:function(e,n){var t=Je();return je!==null?zy(t,je,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:A0,useCacheRefresh:Qy,useEffectEvent:Ry};function gc(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:Ye({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var vf={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=In(),l=za(a);l.payload=n,t!=null&&(l.callback=t),n=Ca(e,l,a),n!==null&&(Hn(n,e,a),si(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=In(),l=za(a);l.tag=1,l.payload=n,t!=null&&(l.callback=t),n=Ca(e,l,a),n!==null&&(Hn(n,e,a),si(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=In(),a=za(t);a.tag=2,n!=null&&(a.callback=n),n=Ca(e,a,t),n!==null&&(Hn(n,e,t),si(n,e,t))}};function $d(e,n,t,a,l,r,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,s):n.prototype&&n.prototype.isPureReactComponent?!Ti(t,a)||!Ti(l,r):!0}function kd(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&vf.enqueueReplaceState(n,n.state,null)}function El(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=Ye({},t));for(var l in e)t[l]===void 0&&(t[l]=e[l])}return t}function Iy(e){go(e)}function Py(e){console.error(e)}function Jy(e){go(e)}function Do(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Id(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function yf(e,n,t){return t=za(t),t.tag=3,t.payload={element:null},t.callback=function(){Do(e,n)},t}function Fy(e){return e=za(e),e.tag=3,e}function Wy(e,n,t,a){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var r=a.value;e.payload=function(){return l(r)},e.callback=function(){Id(n,t,a)}}var s=t.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){Id(n,t,a),typeof l!="function"&&(Da===null?Da=new Set([this]):Da.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function d3(e,n,t,a,l){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&vl(n,t,l,!0),t=bn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return wn===null?jo():t.alternate===null&&Ie===0&&(Ie=3),t.flags&=-257,t.flags|=65536,t.lanes=l,a===wo?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),zc(e,a,l)),!1;case 22:return t.flags|=65536,a===wo?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),zc(e,a,l)),!1}throw Error(Y(435,t.tag))}return zc(e,a,l),jo(),!1}if(Ee)return n=bn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=l,a!==af&&(e=Error(Y(422),{cause:a}),_i(it(e,t)))):(a!==af&&(n=Error(Y(423),{cause:a}),_i(it(n,t))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=it(a,t),l=yf(e.stateNode,a,l),yc(e,l),Ie!==4&&(Ie=2)),!1;var r=Error(Y(520),{cause:a});if(r=it(r,t),yi===null?yi=[r]:yi.push(r),Ie!==4&&(Ie=2),n===null)return!0;a=it(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=l&-l,t.lanes|=e,e=yf(t.stateNode,a,e),yc(t,e),!1;case 1:if(n=t.type,r=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Da===null||!Da.has(r))))return t.flags|=65536,l&=-l,t.lanes|=l,l=Fy(l),Wy(l,e,t,a),yc(t,l),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var j0=Error(Y(461)),en=!1;function tn(e,n,t,a){n.child=e===null?dy(n,null,t,a):gl(n,e.child,t,a)}function Pd(e,n,t,a,l){t=t.render;var r=n.ref;if("ref"in a){var s={};for(var f in a)f!=="ref"&&(s[f]=a[f])}else s=a;return yl(n),a=C0(e,n,t,s,r,l),f=O0(),e!==null&&!en?(x0(e,n,l),It(e,n,l)):(Ee&&f&&Wo(n),n.flags|=1,tn(e,n,a,l),n.child)}function Jd(e,n,t,a,l){if(e===null){var r=t.type;return typeof r=="function"&&!p0(r)&&r.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=r,e1(e,n,r,a,l)):(e=Pu(t.type,null,a,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(r=e.child,!Y0(e,l)){var s=r.memoizedProps;if(t=t.compare,t=t!==null?t:Ti,t(s,a)&&e.ref===n.ref)return It(e,n,l)}return n.flags|=1,e=Qt(r,a),e.ref=n.ref,e.return=n,n.child=e}function e1(e,n,t,a,l){if(e!==null){var r=e.memoizedProps;if(Ti(r,a)&&e.ref===n.ref)if(en=!1,n.pendingProps=a=r,Y0(e,l))e.flags&131072&&(en=!0);else return n.lanes=e.lanes,It(e,n,l)}return pf(e,n,t,a,l)}function n1(e,n,t,a){var l=a.children,r=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(r=r!==null?r.baseLanes|t:t,e!==null){for(a=n.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~r}else a=0,n.child=null;return Fd(e,n,r,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Fu(n,r!==null?r.cachePool:null),r!==null?Ld(n,r):cf(),yy(n);else return a=n.lanes=536870912,Fd(e,n,r!==null?r.baseLanes|t:t,t,a)}else r!==null?(Fu(n,r.cachePool),Ld(n,r),xa(),n.memoizedState=null):(e!==null&&Fu(n,null),cf(),xa());return tn(e,n,l,t),n.child}function di(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Fd(e,n,t,a,l){var r=E0();return r=r===null?null:{parent:We._currentValue,pool:r},n.memoizedState={baseLanes:t,cachePool:r},e!==null&&Fu(n,null),cf(),yy(n),e!==null&&vl(e,n,a,!0),n.childLanes=l,null}function no(e,n){return n=rs({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Wd(e,n,t){return gl(n,e.child,null,t),e=no(n,n.pendingProps),e.flags|=2,Qn(n),n.memoizedState=null,e}function m3(e,n,t){var a=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Ee){if(a.mode==="hidden")return e=no(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},di(null,e);if(ff(n),(e=Ge)?(e=ep(e,ut),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ba!==null?{id:Dt,overflow:At}:null,retryLane:536870912,hydrationErrors:null},t=iy(e),t.return=n,n.child=t,fn=n,Ge=null)):e=null,e===null)throw Ua(n);return n.lanes=536870912,null}return no(n,a)}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(ff(n),l)if(n.flags&256)n.flags&=-257,n=Wd(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(Y(558));else if(en||vl(e,n,t,!1),l=(t&e.childLanes)!==0,en||l){if(Ha.current===null){if(a=qe,a!==null&&(s=Rv(a,t),s!==0&&s!==r.retryLane))throw r.retryLane=s,Cl(e,s),Hn(a,e,s),j0;jo()}n=Wd(e,n,t)}else e=r.treeContext,Ge=ot(s.nextSibling),fn=n,Ee=!0,_a=null,ut=!1,e!==null&&oy(n,e),n=no(n,a),n.flags|=134221824;return n}return e=Qt(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Yl(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(Y(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function pf(e,n,t,a,l){return yl(n),t=C0(e,n,t,a,void 0,l),a=O0(),e!==null&&!en?(x0(e,n,l),It(e,n,l)):(Ee&&a&&Wo(n),n.flags|=1,tn(e,n,t,l),n.child)}function em(e,n,t,a,l,r){return yl(n),n.updateQueue=null,t=gy(n,a,t,l),py(e),a=O0(),e!==null&&!en?(x0(e,n,r),It(e,n,r)):(Ee&&a&&Wo(n),n.flags|=1,tn(e,n,t,r),n.child)}function nm(e,n,t,a,l){if(yl(n),n.stateNode===null){var r=Pl,s=t.contextType;typeof s=="object"&&s!==null&&(r=vn(s)),r=new t(a,r),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=vf,n.stateNode=r,r._reactInternals=n,r=n.stateNode,r.props=a,r.state=n.memoizedState,r.refs={},T0(n),s=t.contextType,r.context=typeof s=="object"&&s!==null?vn(s):Pl,r.state=n.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(gc(n,t,s,a),r.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&vf.enqueueReplaceState(r,r.state,null),fi(n,a,r,l),ci(),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){r=n.stateNode;var f=n.memoizedProps,m=El(t,f);r.props=m;var g=r.context,_=t.contextType;s=Pl,typeof _=="object"&&_!==null&&(s=vn(_));var z=t.getDerivedStateFromProps;_=typeof z=="function"||typeof r.getSnapshotBeforeUpdate=="function",f=n.pendingProps!==f,_||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(f||g!==s)&&kd(n,r,a,s),va=!1;var b=n.memoizedState;r.state=b,fi(n,a,r,l),ci(),g=n.memoizedState,f||b!==g||va?(typeof z=="function"&&(gc(n,t,z,a),g=n.memoizedState),(m=va||$d(n,t,m,a,b,g,s))?(_||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(n.flags|=4194308)):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=g),r.props=a,r.state=g,r.context=s,a=m):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{r=n.stateNode,of(e,n),s=n.memoizedProps,_=El(t,s),r.props=_,z=n.pendingProps,b=r.context,g=t.contextType,m=Pl,typeof g=="object"&&g!==null&&(m=vn(g)),f=t.getDerivedStateFromProps,(g=typeof f=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==z||b!==m)&&kd(n,r,a,m),va=!1,b=n.memoizedState,r.state=b,fi(n,a,r,l),ci();var T=n.memoizedState;s!==z||b!==T||va||e!==null&&e.dependencies!==null&&To(e.dependencies)?(typeof f=="function"&&(gc(n,t,f,a),T=n.memoizedState),(_=va||$d(n,t,_,a,b,T,m)||e!==null&&e.dependencies!==null&&To(e.dependencies))?(g||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,T,m),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,T,m)),typeof r.componentDidUpdate=="function"&&(n.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=T),r.props=a,r.state=T,r.context=m,a=_):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(n.flags|=1024),a=!1)}return r=a,Yl(e,n),a=(n.flags&128)!==0,r||a?(r=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:r.render(),n.flags|=1,e!==null&&a?(n.child=gl(n,e.child,null,l),n.child=gl(n,null,t,l)):tn(e,n,t,l),n.memoizedState=r.state,e=n.child):e=It(e,n,l),e}function tm(e,n,t,a){return ml(),n.flags|=256,tn(e,n,t,a),n.child}var gf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bf(e){return{baseLanes:e,cachePool:cy()}}function Ef(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=Zn),e}function t1(e,n,t){var a=n.pendingProps,l=!1,r=(n.flags&128)!==0,s;if((s=r)||(s=e!==null&&e.memoizedState===null?!1:(pn.current&2)!==0),s&&(l=!0,n.flags&=-129),s=(n.flags&32)!==0,n.flags&=-33,e===null){if(Ee){if(l?Oa(n):xa(),(e=Ge)?(e=ep(e,ut),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ba!==null?{id:Dt,overflow:At}:null,retryLane:536870912,hydrationErrors:null},t=iy(e),t.return=n,n.child=t,fn=n,Ge=null)):e=null,e===null)throw Ua(n);return J0(e)?n.lanes=32:n.lanes=536870912,null}return r=a.children,a=a.fallback,l?(xa(),l=n.mode,r=rs({mode:"hidden",children:r},l),a=sl(a,l,t,null),r.return=n,a.return=n,r.sibling=a,n.child=r,a=n.child,a.memoizedState=bf(t),a.childLanes=Ef(e,s,t),n.memoizedState=gf,di(null,a)):(Oa(n),q0(n,r))}var f=e.memoizedState;if(f!==null){var m=f.dehydrated;if(m!==null)return v3(e,n,r,s,a,m,f,t)}return l?(xa(),l=a.fallback,r=n.mode,f=e.child,m=f.sibling,a=Qt(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&1206910976,m!==null?l=Qt(m,l):(l=sl(l,r,t,null),l.flags|=2),l.return=n,a.return=n,a.sibling=l,n.child=a,di(null,a),a=n.child,l=e.child.memoizedState,l===null?l=bf(t):(r=l.cachePool,r!==null?(f=We._currentValue,r=r.parent!==f?{parent:f,pool:f}:r):r=cy(),l={baseLanes:l.baseLanes|t,cachePool:r}),a.memoizedState=l,a.childLanes=Ef(e,s,t),n.memoizedState=gf,di(e.child,a)):(Oa(n),t=e.child,e=t.sibling,t=Qt(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(s=n.deletions,s===null?(n.deletions=[e],n.flags|=16):s.push(e)),n.child=t,n.memoizedState=null,t)}function q0(e,n){return n=rs({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function rs(e,n){return e=Un(22,e,null,n),e.lanes=0,e}function Uu(e,n,t){return gl(n,e.child,null,t),e=q0(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function v3(e,n,t,a,l,r,s,f){if(t)return n.flags&256?(Oa(n),n.flags&=-257,Uu(e,n,f)):n.memoizedState!==null?(xa(),n.child=e.child,n.flags|=128,null):(xa(),r=l.fallback,s=n.mode,l=rs({mode:"visible",children:l.children},s),r=sl(r,s,f,null),r.flags|=2,l.return=n,r.return=n,l.sibling=r,n.child=l,gl(n,e.child,null,f),l=n.child,l.memoizedState=bf(f),l.childLanes=Ef(e,a,f),n.memoizedState=gf,di(null,l));if(Oa(n),J0(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(l=Error(Y(419)),l.stack="",l.digest=a,_i({value:l,source:null,stack:null})),Uu(e,n,f)}if(en||vl(e,n,f,!1),a=(f&e.childLanes)!==0,en||a){if(Ha.current!==null)return Uu(e,n,f);if(a=qe,a!==null&&(l=Rv(a,f),l!==0&&l!==s.retryLane))throw s.retryLane=l,Cl(e,l),Hn(a,e,l),j0;return Zf(r)||jo(),Uu(e,n,f)}return Zf(r)?(n.flags|=192,n.child=e.child,null):(e=s.treeContext,Ge=ot(r.nextSibling),fn=n,Ee=!0,_a=null,ut=!1,e!==null&&oy(n,e),n=q0(n,l.children),n.flags|=134221824,n)}function am(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Ju(e.return,n,t)}function lm(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&zo(t)===null&&(n=e),e=e.sibling}return n}function Hu(e,n,t,a,l,r){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:l,treeForkCount:r}:(s.isBackwards=n,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=t,s.tailMode=l,s.treeForkCount=r)}function bc(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Sf(e,n,t){var a=n.pendingProps,l=a.revealOrder,r=a.tail;a=a.children;var s=pn.current;if(n.flags&128)return Ci(n,s),null;var f=(s&2)!==0;if(f?(s=s&1|2,n.flags|=128):s&=1,Ci(n,s),l==="backwards"&&e!==null?(bc(e),tn(e,n,a,t),bc(e)):tn(e,n,a,t),a=Ee?wi:0,!f&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&am(e,t,n);else if(e.tag===19)am(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":t=lm(n.child),t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null,bc(n)),Hu(n,!0,l,null,r,a);break;case"unstable_legacy-backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&zo(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}Hu(n,!0,t,null,r,a);break;case"together":Hu(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=lm(n.child),t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),Hu(n,!1,l,t,r,a)}return n.child}function rm(e,n,t){var a=n.pendingProps;return ba(n,n.type,a.value),tn(e,n,a.children,t),n.child}function It(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),qa|=n.lanes,!(t&n.childLanes))if(e!==null){if(vl(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(Y(153));if(n.child!==null){for(e=n.child,t=Qt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Qt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Y0(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&To(e)))}function y3(e,n,t){switch(n.tag){case 3:mo(n,n.stateNode.containerInfo),ba(n,We,e.memoizedState.cache),ml();break;case 27:case 5:$c(n);break;case 4:mo(n,n.stateNode.containerInfo);break;case 10:ba(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,ff(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Oa(n),n.flags|=128,null;a=vl(e,n,t,!1);var l=n.child.childLanes;return a||t&l?t1(e,n,t):(Oa(n),e=It(e,n,t),e!==null?e.sibling:null)}Oa(n);break;case 19:if(n.flags&128)return Sf(e,n,t);if(l=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(vl(e,n,t,!1),a=(t&n.childLanes)!==0),l){if(a)return Sf(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Ci(n,pn.current),a)break;return null;case 22:return n.lanes=0,n1(e,n,t,n.pendingProps);case 24:ba(n,We,e.memoizedState.cache)}return It(e,n,t)}function a1(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)en=!0;else{if(!Y0(e,t)&&!(n.flags&128))return en=!1,y3(e,n,t);en=!!(e.flags&131072)}else en=!1,Ee&&n.flags&1048576&&uy(n,wi,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=ll(n.elementType),n.type=e,typeof e=="function")p0(e)?(a=El(e,a),n.tag=1,n=nm(null,n,e,a,t)):(n.tag=0,n=pf(null,n,e,a,t));else{if(e!=null){var l=e.$$typeof;if(l===l0){n.tag=11,n=Pd(null,n,e,a,t);break e}else if(l===r0){n.tag=14,n=Jd(null,n,e,a,t);break e}else if(l===Ot){n.tag=10,n.type=e,n=rm(null,n,t);break e}}throw n=Zc(e)||e,Error(Y(306,n,""))}}return n;case 0:return pf(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,l=El(a,n.pendingProps),nm(e,n,a,l,t);case 3:e:{if(mo(n,n.stateNode.containerInfo),e===null)throw Error(Y(387));a=n.pendingProps;var r=n.memoizedState;l=r.element,of(e,n),fi(n,a,null,t);var s=n.memoizedState;if(a=s.cache,ba(n,We,a),a!==r.cache&&rf(n,[We],t,!0),ci(),a=s.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:s.cache},n.updateQueue.baseState=r,n.memoizedState=r,n.flags&256){n=tm(e,n,a,t);break e}else if(a!==l){l=it(Error(Y(424)),n),_i(l),n=tm(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=ot(e.firstChild),fn=n,Ee=!0,_a=null,ut=!0,t=dy(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(ml(),a===l){n=It(e,n,t);break e}tn(e,n,a,t)}n=n.child}return n;case 26:return Yl(e,n),e===null?(t=Am(n.type,null,n.pendingProps,null))?n.memoizedState=t:Ee||(n.stateNode=X1(n.type,n.pendingProps,wa.current,n)):n.memoizedState=Am(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return $c(n),e===null&&Ee&&(a=n.stateNode=np(n.type,n.pendingProps,wa.current),fn=n,ut=!0,l=Ge,Ka(n.type)?(Xf=l,Ge=ot(a.firstChild)):Ge=l),tn(e,n,n.pendingProps.children,t),Yl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Ee&&((l=a=Ge)&&(a=cE(a,n.type,n.pendingProps,ut),a!==null?(n.stateNode=a,fn=n,Ge=ot(a.firstChild),ut=!1,l=!0):l=!1),l||Ua(n)),$c(n),l=n.type,r=n.pendingProps,s=e!==null?e.memoizedProps:null,a=r.children,Gf(l,r)?a=null:s!==null&&Gf(l,s)&&(n.flags|=32),n.memoizedState!==null&&(l=C0(e,n,r3,null,null,t),Er._currentValue=l),Yl(e,n),tn(e,n,a,t),n.child;case 6:return e===null&&Ee&&((e=t=Ge)&&(t=fE(t,n.pendingProps,ut),t!==null?(n.stateNode=t,fn=n,Ge=null,e=!0):e=!1),e||Ua(n)),null;case 13:return t1(e,n,t);case 4:return mo(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=gl(n,null,a,t):tn(e,n,a,t),n.child;case 11:return Pd(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,Yl(e,n),tn(e,n,a,t),n.child;case 8:return tn(e,n,n.pendingProps.children,t),n.child;case 12:return tn(e,n,n.pendingProps.children,t),n.child;case 10:return rm(e,n,t);case 9:return l=n.type._context,a=n.pendingProps.children,yl(n),l=vn(l),a=a(l),n.flags|=1,tn(e,n,a,t),n.child;case 14:return Jd(e,n,n.type,n.pendingProps,t);case 15:return e1(e,n,n.type,n.pendingProps,t);case 19:return Sf(e,n,t);case 31:return m3(e,n,t);case 22:return n1(e,n,t,n.pendingProps);case 24:return yl(n),a=vn(We),e===null?(l=E0(),l===null&&(l=qe,r=b0(),l.pooledCache=r,r.refCount++,r!==null&&(l.pooledCacheLanes|=t),l=r),n.memoizedState={parent:a,cache:l},T0(n),ba(n,We,l)):(e.lanes&t&&(of(e,n),fi(n,null,null,t),ci()),l=e.memoizedState,r=n.memoizedState,l.parent!==a?(l={parent:a,cache:a},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ba(n,We,a)):(a=r.cache,ba(n,We,a),a!==l.cache&&rf(n,[We],t,!0))),tn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:Ee&&Wo(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Yl(e,n),tn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(Y(156,n.tag))}function Lt(e){e.flags|=4}function Ec(e,n,t,a,l){var r;if((r=(e.mode&32)!==0)&&(r=t===null?Nm(n,a):Nm(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),r){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(M1())e.flags|=8192;else throw fl=wo,S0}else e.flags&=-16777217}function im(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!rp(n))if(M1())e.flags|=8192;else throw fl=wo,S0}function ju(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?xv():536870912,e.lanes|=n,mr|=n)}function Ir(e,n){if(!Ee)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function Ke(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function p3(e,n,t){var a=n.pendingProps;switch(g0(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Vt(We),cr(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Ul(n)?Lt(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,vc())),Ke(n),null;case 26:var l=n.type,r=n.memoizedState;return e===null?(Lt(n),r!==null?(Ke(n),im(n,r)):(Ke(n),Ec(n,l,null,a,t))):r?r!==e.memoizedState?(Lt(n),Ke(n),im(n,r)):(Ke(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Lt(n),Ke(n),Ec(n,l,e,a,t)),null;case 27:if(vo(n),t=wa.current,l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Lt(n);else{if(!a){if(n.stateNode===null)throw Error(Y(166));return Ke(n),n.subtreeFlags&=-33554433,null}e=Rt.current,Ul(n)?Nd(n):(e=np(l,a,t),n.stateNode=e,Lt(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(vo(n),l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Lt(n);else{if(!a){if(n.stateNode===null)throw Error(Y(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(r=Rt.current,Ul(n))Nd(n);else{var s=Ai(wa.current);switch(r){case 1:r=s.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=s.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=s.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?s.createElement("select",{is:a.is}):s.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?s.createElement(l,{is:a.is}):s.createElement(l)}}r[mn]=n,r[qn]=a;e:for(s=n.child;s!==null;){if(s.tag===5||s.tag===6)r.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break e;for(;s.sibling===null;){if(s.return===null||s.return===n)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}n.stateNode=r;e:switch(gn(r,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Lt(n)}}return Ke(n),n.subtreeFlags&=-33554433,Ec(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Lt(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(Y(166));if(e=wa.current,Ul(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,l=fn,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[mn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||V1(e.nodeValue,t)),e||Ua(n,!0)}else e=Ai(e).createTextNode(a),e[mn]=n,n.stateNode=e}return Ke(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Ul(n),t!==null){if(e===null){if(!a)throw Error(Y(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Y(557));e[mn]=n}else ml(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Ke(n),e=!1}else t=vc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(Qn(n),n):(Qn(n),null);if(n.flags&128)throw Error(Y(558))}return Ke(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ul(n),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(Y(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(Y(317));l[mn]=n}else ml(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Ke(n),l=!1}else l=vc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(Qn(n),n):(Qn(n),null)}return Qn(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==l&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),ju(n,n.updateQueue),Ke(n),null);case 4:return cr(),e===null&&k0(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return Vt(n.type),Ke(n),null;case 19:if(_0(n),a=n.memoizedState,a===null)return Ke(n),null;if(l=(n.flags&128)!==0,r=a.rendering,r===null)if(l)Ir(a,!1);else{if(Ie!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(r=zo(e),r!==null){for(n.flags|=128,Ir(a,!1),e=r.updateQueue,n.updateQueue=e,ju(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)ry(t,e),t=t.sibling;return Ci(n,pn.current&1|2),Ee&&Kt(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&Xn()>Uo&&(n.flags|=128,l=!0,Ir(a,!1),n.lanes=4194304)}else{if(!l)if(e=zo(r),e!==null){if(n.flags|=128,l=!0,e=e.updateQueue,n.updateQueue=e,ju(n,e),Ir(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!Ee)return Ke(n),null}else 2*Xn()-a.renderingStartTime>Uo&&t!==536870912&&(n.flags|=128,l=!0,Ir(a,!1),n.lanes=4194304);a.isBackwards?(r.sibling=n.child,n.child=r):(e=a.last,e!==null?e.sibling=r:n.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Xn(),e.sibling=null,r=pn.current,r=l?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||Ee?Ci(n,r):(t=r,Ve(bn,n),Ve(pn,t),wn===null&&(wn=n)),Ee&&Kt(n,a.treeForkCount),e}return Ke(n),null;case 22:case 23:return Qn(n),w0(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),t=n.updateQueue,t!==null&&ju(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&yn(cl),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Vt(We),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(Y(156,n.tag))}function g3(e,n){switch(g0(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Vt(We),cr(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return vo(n),null;case 31:if(n.memoizedState!==null){if(Qn(n),n.alternate===null)throw Error(Y(340));ml()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Qn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(Y(340));ml()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return _0(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return cr(),null;case 10:return Vt(n.type),null;case 22:case 23:return Qn(n),w0(),e!==null&&yn(cl),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Vt(We),null;case 25:return null;default:return null}}function l1(e,n){switch(g0(n),n.tag){case 3:Vt(We),cr();break;case 26:case 27:case 5:vo(n);break;case 4:cr();break;case 31:n.memoizedState!==null&&Qn(n);break;case 13:Qn(n);break;case 19:_0(n);break;case 10:Vt(n.type);break;case 22:case 23:Qn(n),w0(),e!==null&&yn(cl);break;case 24:Vt(We)}}function Vi(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var l=a.next;t=l;do{if((t.tag&e)===e){a=void 0;var r=t.create,s=t.inst;a=r(),s.destroy=a}t=t.next}while(t!==l)}}catch(f){Ue(n,n.return,f)}}function ja(e,n,t){try{var a=n.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var r=l.next;a=r;do{if((a.tag&e)===e){var s=a.inst,f=s.destroy;if(f!==void 0){s.destroy=void 0,l=n;var m=t,g=f;try{g()}catch(_){Ue(l,m,_)}}}a=a.next}while(a!==r)}}catch(_){Ue(n,n.return,_)}}function r1(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{vy(n,t)}catch(a){Ue(e,e.return,a)}}}function i1(e,n,t){t.props=El(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Ue(e,n,a)}}function _t(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,r=Xt(e.memoizedProps,l);(l.ref===null||l.ref.name!==r)&&(l.ref=I1(r)),a=l.ref;break;case 7:if(e.stateNode===null){var s=new Jn(e);jn(e.child,!1,oE,s,void 0,void 0),e.stateNode=s}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(f){Ue(e,n,f)}}function dn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(l){Ue(e,n,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){Ue(e,n,l)}else t.current=null}function Ao(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)W1(e.stateNode,n[t])}function um(e){for(var n=e.return;n!==null&&(K0(n)&&W1(e.stateNode,n.stateNode),!L0(n));)n=n.return}function mi(e){for(var n=e.return;n!==null&&(K0(n)&&sE(e.stateNode,n.stateNode),!L0(n));)n=n.return}function L0(e){return e.tag===5||e.tag===3||e.tag===27}function K0(e){return e&&e.tag===7&&e.stateNode!==null}function Tf(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(l){Ue(e,e.return,l)}}function Sc(e,n,t){try{var a=e.stateNode;V3(a,e.type,t,n),a[qn]=n}catch(l){Ue(e,e.return,l)}}function u1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ka(e.type)||e.tag===4}function Tc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||u1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ka(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wf(e,n,t,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(l,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(l),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=xt)),Ao(e,a),Ce=!0;else if(l!==4&&(l===27&&(Ao(e,a),a=null,Ka(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(wf(e,n,t,a),e=e.sibling;e!==null;)wf(e,n,t,a),e=e.sibling}function Ro(e,n,t,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?t.insertBefore(l,n):t.appendChild(l),Ao(e,a),Ce=!0;else if(l!==4&&(l===27&&(Ao(e,a),a=null,Ka(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Ro(e,n,t,a),e=e.sibling;e!==null;)Ro(e,n,t,a),e=e.sibling}function o1(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);gn(n,a,t),n[mn]=e,n[qn]=t}catch(r){Ue(e,e.return,r)}}var Mo=!1,Vn=null;function om(e){(e.tag===30||e.subtreeFlags&33554432)&&(Mo=!0)}var Ct=null;function sm(){var e=Ct;return Ct=null,e}var Bn=0;function Dr(e,n,t,a,l){return Bn=0,s1(e.child,n,t,a,l)}function s1(e,n,t,a,l){for(var r=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(a!==null){var f=Qf(s);a.push(f),f.view&&(r=!0)}else r||Qf(s).view&&(r=!0);Mo=!0,$1(s,Bn===0?n:n+"_"+Bn,t),Bn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||s1(e.child,n,t,a,l)&&(r=!0));e=e.sibling}return r}function Nt(e,n){for(;e!==null;)e.tag===5?k1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Nt(e.child,n)),e=e.sibling}function to(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(to(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(Y(544));var t=n.name;n=Ft(n.default,n.share),n!=="none"&&(Dr(e,t,n,null,!1)||Nt(e.child,!1))}e=e.sibling}}function _f(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,l=Xt(a,t),r=Ft(a.default,t.paired?a.share:a.enter);r!=="none"?Dr(e,l,r,null,!1)?(to(e),t.paired||n||vr(e,a.onEnter)):Nt(e.child,!1):to(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)_f(e,n),e=e.sibling;else to(e)}function zf(e){if(Vn!==null&&Vn.size!==0){var n=Vn;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var l=n.get(a);if(l!==void 0){var r=Ft(t.default,t.share);if(r!=="none"&&(Dr(e,a,r,null,!1)?(r=e.stateNode,l.paired=r,r.paired=l,vr(e,t.onShare)):Nt(e.child,!1)),n.delete(a),n.size===0)break}}}zf(e)}e=e.sibling}}}function Cf(e){if(e.tag===30){var n=e.memoizedProps,t=Xt(n,e.stateNode),a=Vn!==null?Vn.get(t):void 0,l=Ft(n.default,a!==void 0?n.share:n.exit);l!=="none"&&(Dr(e,t,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,Vn.delete(t),vr(e,n.onShare)):vr(e,n.onExit):Nt(e.child,!1)),Vn!==null&&zf(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Cf(e),e=e.sibling;else Vn!==null&&zf(e)}function c1(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=Xt(n,e.stateNode);n=Ft(n.default,n.update),e.flags&=-5,n!=="none"&&Dr(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&c1(e);e=e.sibling}}function Of(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,Nt(e.child,!1))}Of(e)}e=e.sibling}}function ao(e){if(e.tag===30)e.stateNode.paired=null,Nt(e.child,!1),Of(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ao(e),e=e.sibling;else Of(e)}function f1(e){for(e=e.child;e!==null;)e.tag===30?Nt(e.child,!1):e.subtreeFlags&33554432&&f1(e),e=e.sibling}function G0(e,n,t,a,l,r,s){for(var f=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(r!==null&&Bn<r.length){var g=r[Bn],_=Qf(m);(g.view||_.view)&&(f=!0);var z;if(z=(e.flags&4)===0)if(_.clip)z=!0;else{z=g.rect;var b=_.rect;z=z.y!==b.y||z.x!==b.x||z.height!==b.height||z.width!==b.width}z&&(e.flags|=4),_.abs?_=!g.abs:(g=g.rect,_=_.rect,_=g.height!==_.height||g.width!==_.width),_&&(e.flags|=32)}else e.flags|=32;e.flags&4&&$1(m,Bn===0?t:t+"_"+Bn,l),f&&e.flags&4||(Ct===null&&(Ct=[]),Ct.push(m,Bn===0?a:a+"_"+Bn,n.memoizedProps)),Bn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&s?e.flags|=n.flags&32:G0(e,n.child,t,a,l,r,s)&&(f=!0));n=n.sibling}return f}function h1(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,l=Xt(t,a),r=Ft(t.default,t.update),s;s=e.memoizedState,e.memoizedState=null,a=e;var f=e.child;Bn=0,l=G0(a,f,l,l,r,s,!1),e.flags&4&&l&&vr(e,t.onUpdate)}else e.subtreeFlags&33554432&&h1(e);e=e.sibling}}var on=!1,Re=!1,St=!1,wc=!1,cm=typeof WeakSet=="function"?WeakSet:Set,sn=null,Tt=!1,ai=!1,No=!1,xf=!1;function b3(e,n,t){if(e=e.containerInfo,Lf=Sr,e=Jv(e),m0(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var r=l.anchorOffset,s=l.focusNode;l=l.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var f=0,m=-1,g=-1,_=0,z=0,b=e,T=null;n:for(;;){for(var H;b!==a||r!==0&&b.nodeType!==3||(m=f+r),b!==s||l!==0&&b.nodeType!==3||(g=f+l),b.nodeType===3&&(f+=b.nodeValue.length),(H=b.firstChild)!==null;)T=b,b=H;for(;;){if(b===e)break n;if(T===a&&++_===r&&(m=f),T===s&&++z===l&&(g=f),(H=b.nextSibling)!==null)break;b=T,T=b.parentNode}b=H}a=m===-1||g===-1?null:{start:m,end:g}}else a=null}a=a||{start:0,end:0}}else a=null;for(Kf={focusedElem:e,selectionRange:a},Sr=!1,t=(t&335544064)===t,sn=n,n=t?9270:1024;sn!==null;){if(e=sn,t&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)t&&Cf(a[r]);if(e.alternate===null&&e.flags&2)t&&om(e),qu(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Cf(a),qu(t);continue}else if(a!==null&&a.memoizedState!==null){t&&om(e),qu(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,sn=a):(t&&c1(e),qu(t))}}Vn=null}function qu(e){for(;sn!==null;){var n=sn,t=e,a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(l&1024&&a!==null){t=void 0,l=a.memoizedProps,a=a.memoizedState;var r=n.stateNode;try{var s=El(n.type,l);t=r.getSnapshotBeforeUpdate(s,a),r.__reactInternalSnapshotBeforeUpdate=t}catch(f){Ue(n,n.return,f)}}break;case 3:if(l&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Vf(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Vf(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=Xt(a.memoizedProps,a.stateNode),l=n.memoizedProps,l=Ft(l.default,l.update),l!=="none"&&Dr(a,t,l,a.memoizedState=[],!0));break;default:if(l&1024)throw Error(Y(163))}if(a=n.sibling,a!==null){a.return=n.return,sn=a;break}sn=n.return}}function d1(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:wt(e,t),a&4&&Vi(5,t);break;case 1:if(wt(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(s){Ue(t,t.return,s)}else{var l=El(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(l,n,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Ue(t,t.return,s)}}a&64&&r1(t),a&512&&_t(t,t.return);break;case 3:if(wt(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{vy(e,n)}catch(s){Ue(t,t.return,s)}}break;case 27:n===null&&a&4&&o1(t);case 26:case 5:wt(e,t),n===null&&a&4&&Tf(t),a&512&&_t(t,t.return);break;case 12:wt(e,t);break;case 31:wt(e,t),a&4&&p1(e,t);break;case 13:wt(e,t),a&4&&g1(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=R3.bind(null,t),hE(e,t))));break;case 22:if(a=t.memoizedState!==null||on,!a){var r=n!==null&&n.memoizedState!==null||Re;n=on,l=Re,on=a,(Re=r)&&!l?(a=2,t.subtreeFlags&8772&&(a|=1),dt(e,t,a)):wt(e,t),on=n,Re=l}break;case 30:wt(e,t),a&512&&_t(t,t.return);break;case 7:a&512&&_t(t,t.return);default:wt(e,t)}}function Df(e,n){for(e=e.child;e!==null;)m1(e,n),e=e.sibling}function m1(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,r=e.memoizedProps.style,s=r!=null&&r.hasOwnProperty("display")?r.display:null;l.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(m){Ue(e,e.return,m)}Af(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ce=!0}catch(m){Ue(e,e.return,m)}break;case 18:try{var f=e.stateNode;n?_m(f,!0):_m(e.stateNode,!1)}catch(m){Ue(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&Df(e,n);break;default:Df(e,n)}}function Af(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:m1(t,a);break e;case 22:t.memoizedState===null&&Af(t,a);break e;default:Af(t,a)}}e=e.sibling}}function v1(e){var n=e.alternate;n!==null&&(e.alternate=null,v1(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&$o(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Xe=null,Mn=!1;function ht(e,n,t){for(t=t.child;t!==null;)y1(e,n,t),t=t.sibling}function y1(e,n,t){if($n&&typeof $n.onCommitFiberUnmount=="function")try{$n.onCommitFiberUnmount(ji,t)}catch{}switch(t.tag){case 26:Re||dn(t,n),ht(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Re&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Re||dn(t,n),mi(t);var a=Xe,l=Mn;Ka(t.type)&&(Xe=t.stateNode,Mn=!1),ht(e,n,t),tp(t.stateNode,t.type,t.memoizedProps),Xe=a,Mn=l;break;case 5:Re||dn(t,n),mi(t);case 6:if(t.tag===6&&mi(t),a=Xe,l=Mn,Xe=null,ht(e,n,t),Xe=a,Mn=l,Xe!==null)if(Mn)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(t.stateNode),Ce=!0}catch(r){Ue(t,n,r)}else try{Xe.removeChild(t.stateNode),Ce=!0}catch(r){Ue(t,n,r)}break;case 18:Xe!==null&&(Mn?(e=Xe,wm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Tr(e)):wm(Xe,t.stateNode));break;case 4:a=Xe,l=Mn,Xe=t.stateNode.containerInfo,Mn=!0,ht(e,n,t),Xe=a,Mn=l;break;case 0:case 11:case 14:case 15:ja(2,t,n),Re||ja(4,t,n),ht(e,n,t);break;case 1:Re||(dn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&i1(t,n,a)),ht(e,n,t);break;case 21:ht(e,n,t);break;case 22:Re=(a=Re)||t.memoizedState!==null,ht(e,n,t),Re=a;break;case 30:dn(t,n),ht(e,n,t);break;case 7:Re||dn(t,n),ht(e,n,t);break;default:ht(e,n,t)}}function p1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Tr(e)}catch(t){Ue(n,n.return,t)}}}function g1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Tr(e)}catch(t){Ue(n,n.return,t)}}function E3(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new cm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new cm),n;default:throw Error(Y(435,e.tag))}}function Yu(e,n){var t=E3(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var l=M3.bind(null,e,a);a.then(l,l)}})}function Cn(e,n,t){var a=n.deletions;if(a!==null)for(var l=0;l<a.length;l++){var r=a[l],s=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 27:if(Ka(m.type)){Xe=m.stateNode,Mn=!1;break e}break;case 5:Xe=m.stateNode,Mn=!1;break e;case 3:case 4:Xe=m.stateNode.containerInfo,Mn=!0;break e}m=m.return}if(Xe===null)throw Error(Y(160));y1(s,f,r),Xe=null,Mn=!1,s=r.alternate,s!==null&&(s.return=null),r.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)b1(n,e,t),n=n.sibling}var mt=null;function b1(e,n,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var s=a[r];s.ref.impl=s.nextImpl}Cn(n,e,t),On(e),l&4&&(ja(3,e,e.return),Vi(3,e),ja(5,e,e.return));break;case 1:Cn(n,e,t),On(e),l&512&&(Re||a===null||dn(a,a.return)),l&64&&on&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(r=mt,Cn(n,e,t),On(e),l&512&&(Re||a===null||dn(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(on)e.stateNode=X1(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,l=r.ownerDocument||r;n:switch(n){case"title":a=l.getElementsByTagName("title")[0],(!a||a[Li]||a[mn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(n),l.head.insertBefore(a,l.querySelector("head > title"))),gn(a,n,t),a[mn]=e,cn(a),n=a;break e;case"link":if(r=Mm("link","href",l).get(n+(t.href||""))){for(s=0;s<r.length;s++)if(a=r[s],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){r.splice(s,1);break n}}a=l.createElement(n),gn(a,n,t),l.head.appendChild(a);break;case"meta":if(r=Mm("meta","content",l).get(n+(t.content||""))){for(s=0;s<r.length;s++)if(a=r[s],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){r.splice(s,1);break n}}a=l.createElement(n),gn(a,n,t),l.head.appendChild(a);break;default:throw Error(Y(468,n))}a[mn]=e,cn(a),n=a}e.stateNode=n}else on||$f(r,e.type,e.stateNode);else e.stateNode=Rm(r,t,e.memoizedProps);else l!==t?(l===null?(n=a.stateNode,n===null||Re||n.parentNode.removeChild(n)):l.count--,t===null?on||$f(r,e.type,e.stateNode):Rm(r,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Sc(e,e.memoizedProps,a.memoizedProps);break;case 27:Cn(n,e,t),On(e),l&512&&(Re||a===null||dn(a,a.return)),a!==null&&l&4&&Sc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=St,St=!1,Cn(n,e,t),St=r,On(e),l&512&&(Re||a===null||dn(a,a.return)),e.flags&32){n=e.stateNode;try{hr(n,""),Ce=!0}catch(_){Ue(e,e.return,_)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,Sc(e,n,a!==null?a.memoizedProps:n)),l&1024&&(wc=!0);break;case 6:if(Cn(n,e,t),On(e),l&4){if(e.stateNode===null)throw Error(Y(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ce=!0}catch(_){Ue(e,e.return,_)}}break;case 3:if(Ce=!1,uo=null,r=mt,mt=Ri(n.containerInfo),Cn(n,e,t),mt=r,On(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Tr(n.containerInfo)}catch(_){Ue(e,e.return,_)}wc&&(wc=!1,E1(e)),Ce=!1;break;case 4:l=St,St=on,a=vd(),r=mt,mt=Ri(e.stateNode.containerInfo),Cn(n,e,t),On(e),mt=r,Ce&&ai&&(No=!0),Ce=a,St=l;break;case 12:Cn(n,e,t),On(e);break;case 31:Cn(n,e,t),On(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Yu(e,n)));break;case 13:Cn(n,e,t),On(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(is=Xn()),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Yu(e,n)));break;case 22:r=e.memoizedState!==null,s=a!==null&&a.memoizedState!==null;var f=on,m=Re,g=St;on=f||r,St=g||r,Re=m||s,Cn(n,e,t),Re=m,St=g,on=f,On(e),l&8192&&(n=e.stateNode,n._visibility=r?n._visibility&-2:n._visibility|1,!r||a===null||s||on||Re||(n=s||Re,t=on,a=Re,on=r||on,Re=n,ha(e,2),on=t,Re=a),!r&&St||Df(e,r)),l&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Yu(e,t))));break;case 19:Cn(n,e,t),On(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Yu(e,n)));break;case 30:l&512&&(Re||a===null||dn(a,a.return)),l=vd(),r=ai,s=(t&335544064)===t,f=e.memoizedProps,ai=s&&Ft(f.default,f.update)!=="none",Cn(n,e,t),On(e),s&&a!==null&&Ce&&(e.flags|=4),ai=r,Ce=l;break;case 21:break;case 7:l&512&&(Re||a===null||dn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Cn(n,e,t),On(e)}}function On(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(u1(a)){t=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(K0(l)){var r=l.stateNode;a===null?a=[r]:a.push(r)}if(L0(l))break;l=l.return}var s=a;if(t==null)throw Error(Y(160));switch(t.tag){case 27:var f=t.stateNode,m=Tc(e);Ro(e,m,f,s);break;case 5:var g=t.stateNode;t.flags&32&&(hr(g,""),t.flags&=-33);var _=Tc(e);Ro(e,_,g,s);break;case 3:case 4:var z=t.stateNode.containerInfo,b=Tc(e);wf(e,b,z,s);break;default:throw Error(Y(161))}}catch(T){Ue(e,e.return,T)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function E1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;E1(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Sr=!0,n.reset(),Sr=!1),e=e.sibling}}function Hl(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)S1(n,e),n=n.sibling;else h1(n)}function S1(e,n){var t=e.alternate;if(t===null)_f(e,!1);else switch(e.tag){case 3:if(xf=Tt=!1,sm(),Hl(n,e),!Tt&&!No){if(e=Ct,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var l=e[a+1];k1(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),xf=!0}Ct=null;break;case 5:Hl(n,e);break;case 4:a=Tt,Tt=!1,Hl(n,e),Tt&&(No=!0),Tt=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?_f(e,!1):Hl(n,e));break;case 30:a=Tt,l=sm(),Tt=!1,Hl(n,e),Tt&&(e.flags|=4);var r=e.memoizedProps,s=e.stateNode;n=Xt(r,s),s=Xt(t.memoizedProps,s);var f=Ft(r.default,r.update);f==="none"?n=!1:(r=t.memoizedState,t.memoizedState=null,t=e.child,Bn=0,n=G0(e,t,n,s,f,r,!0),Bn!==(r===null?0:r.length)&&(e.flags|=32)),e.flags&4&&n?(vr(e,e.memoizedProps.onUpdate),Ct=l):l!==null&&(l.push.apply(l,Ct),Ct=l),Tt=e.flags&32?!0:a;break;default:Hl(n,e)}}function wt(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)d1(e,n.alternate,n),n=n.sibling}function ha(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:ja(4,t,t.return),ha(t,a);break;case 1:dn(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&i1(t,t.return,l),ha(t,a);break;case 27:a&2&&tp(t.stateNode,t.type,t.memoizedProps);case 5:dn(t,t.return),t.tag!==5&&t.tag!==27||mi(t),ha(t,a);break;case 6:mi(t);break;case 26:dn(t,t.return),l=t.stateNode,t.memoizedState!==null||l===null||Re||l.parentNode.removeChild(l),ha(t,a);break;case 22:t.memoizedState===null&&ha(t,a);break;case 30:dn(t,t.return),ha(t,a);break;case 7:dn(t,t.return);default:ha(t,a)}e=e.sibling}}function dt(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,l=e,r=n,s=r.flags,f=(t&1)!==0;switch(r.tag){case 0:case 11:case 15:dt(l,r,t),Vi(4,r);break;case 1:if(dt(l,r,t),a=r,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(_){Ue(a,a.return,_)}if(a=r,l=a.updateQueue,l!==null){var m=a.stateNode;try{var g=l.shared.hiddenCallbacks;if(g!==null)for(l.shared.hiddenCallbacks=null,l=0;l<g.length;l++)my(g[l],m)}catch(_){Ue(a,a.return,_)}}f&&s&64&&r1(r),_t(r,r.return);break;case 27:t&2&&o1(r);case 5:r.tag!==5&&r.tag!==27||um(r),dt(l,r,t),f&&a===null&&s&4&&Tf(r),_t(r,r.return);break;case 6:um(r);break;case 26:m=r.stateNode,r.memoizedState!==null||m===null||on||$f(Ri(m.ownerDocument),r.type,m),dt(l,r,t),f&&a===null&&s&4&&Tf(r),_t(r,r.return);break;case 12:dt(l,r,t);break;case 31:dt(l,r,t),f&&s&4&&p1(l,r);break;case 13:dt(l,r,t),f&&s&4&&g1(l,r);break;case 22:r.memoizedState===null&&dt(l,r,t),_t(r,r.return);break;case 30:dt(l,r,t),_t(r,r.return);break;case 7:_t(r,r.return);default:dt(l,r,t)}n=n.sibling}}function Q0(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Gi(t))}function V0(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Gi(e))}function nt(e,n,t,a){var l=(t&335544064)===t;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)T1(e,n,t,a),n=n.sibling;else l&&f1(n)}function T1(e,n,t,a){var l=(t&335544064)===t;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&ao(n);var r=n.flags;switch(n.tag){case 0:case 11:case 15:nt(e,n,t,a),r&2048&&Vi(9,n);break;case 1:nt(e,n,t,a);break;case 3:nt(e,n,t,a),l&&xf&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,n.alternate!==null&&(r=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==r&&(n.refCount++,r!=null&&Gi(r)));break;case 12:if(r&2048){nt(e,n,t,a),r=n.stateNode;try{var s=n.memoizedProps,f=s.id,m=s.onPostCommit;typeof m=="function"&&m(f,n.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(g){Ue(n,n.return,g)}}else nt(e,n,t,a);break;case 31:nt(e,n,t,a);break;case 13:nt(e,n,t,a);break;case 23:break;case 22:s=n.stateNode,f=n.alternate,n.memoizedState!==null?(l&&f!==null&&f.memoizedState===null&&ao(f),s._visibility&2?nt(e,n,t,a):vi(e,n)):(l&&f!==null&&f.memoizedState!==null&&ao(n),s._visibility&2?nt(e,n,t,a):(s._visibility|=2,Ll(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),r&2048&&Q0(f,n);break;case 24:nt(e,n,t,a),r&2048&&V0(n.alternate,n);break;case 30:l&&(r=n.alternate,r!==null&&(Nt(r.child,!0),Nt(n.child,!0))),nt(e,n,t,a);break;default:nt(e,n,t,a)}}function Ll(e,n,t,a,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var r=e,s=n,f=t,m=a,g=s.flags;switch(s.tag){case 0:case 11:case 15:Ll(r,s,f,m,l),Vi(8,s);break;case 23:break;case 22:var _=s.stateNode;s.memoizedState!==null?_._visibility&2?Ll(r,s,f,m,l):vi(r,s):(_._visibility|=2,Ll(r,s,f,m,l)),l&&g&2048&&Q0(s.alternate,s);break;case 24:Ll(r,s,f,m,l),l&&g&2048&&V0(s.alternate,s);break;default:Ll(r,s,f,m,l)}n=n.sibling}}function vi(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,l=a.flags;switch(a.tag){case 22:vi(t,a),l&2048&&Q0(a.alternate,a);break;case 24:vi(t,a),l&2048&&V0(a.alternate,a);break;default:vi(t,a)}n=n.sibling}}var rl=8192;function tl(e,n,t){if(e.subtreeFlags&rl)for(e=e.child;e!==null;)w1(e,n,t),e=e.sibling}function w1(e,n,t){switch(e.tag){case 26:tl(e,n,t),e.flags&rl&&(e.memoizedState!==null?CE(t,mt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Bm(t,e)));break;case 5:tl(e,n,t),e.flags&rl&&(e=e.stateNode,(n&335544128)===n&&Bm(t,e));break;case 3:case 4:var a=mt;mt=Ri(e.stateNode.containerInfo),tl(e,n,t),mt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=rl,rl=16777216,tl(e,n,t),rl=a):tl(e,n,t));break;case 30:if(e.flags&rl&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,Vn===null&&(Vn=new Map),Vn.set(a,l)}tl(e,n,t);break;default:tl(e,n,t)}}function _1(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Pr(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];sn=a,C1(a,e)}_1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)z1(e),e=e.sibling}function z1(e){switch(e.tag){case 0:case 11:case 15:Pr(e),e.flags&2048&&ja(9,e,e.return);break;case 3:Pr(e);break;case 12:Pr(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,lo(e)):Pr(e);break;default:Pr(e)}}function lo(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];sn=a,C1(a,e)}_1(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ja(8,n,n.return),lo(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,lo(n));break;default:lo(n)}e=e.sibling}}function C1(e,n){for(;sn!==null;){var t=sn;switch(t.tag){case 0:case 11:case 15:ja(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Gi(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,sn=a;else e:for(t=e;sn!==null;){a=sn;var l=a.sibling,r=a.return;if(v1(a),a===t){sn=null;break e}if(l!==null){l.return=r,sn=l;break e}sn=r}}}var S3={getCacheForType:function(e){var n=vn(We),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return vn(We).controller.signal}},T3=typeof WeakMap=="function"?WeakMap:Map,De=0,qe=null,Te=null,_e=0,Ne=0,Kn=null,Ea=!1,Ar=!1,Z0=!1,Pt=0,Ie=0,qa=0,hl=0,Bo=0,Zn=0,mr=0,yi=null,Nn=null,Rf=!1,is=0,O1=0,Uo=1/0,Ho=null,Da=null,$e=0,yt=null,Sl=null,Mt=0,Mf=0,Nf=null,x1=null,ur=null,or=null,sr=null,pi=0,ro=null;function In(){return De&2&&_e!==0?_e&-_e:he.T!==null?$0():Mv()}function D1(){if(Zn===0)if(!(_e&536870912)||Ee){var e=xu;xu<<=1,!(xu&3932160)&&(xu=262144),Zn=e}else Zn=536870912;return e=bn.current,e!==null&&(e.flags|=32),Zn}function vr(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=I1(Xt(e.memoizedProps,t))),or===null&&(or=[]),or.push(n.bind(null,a))}}function Hn(e,n,t){(e===qe&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(yr(e,0),Sa(e,_e,Zn,!1)),Yi(e,t),(!(De&2)||e!==qe)&&(e===qe&&(!(De&2)&&(hl|=t),Ie===4&&Sa(e,_e,Zn,!1)),Ut(e))}function A1(e,n,t){if(De&6)throw Error(Y(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||qi(e,n),l=a?z3(e,n):_c(e,n,!0),r=a;do{if(l===0){Ar&&!a&&Sa(e,n,0,!1);break}else{if(t=e.current.alternate,r&&!w3(t)){l=_c(e,n,!1),r=!1;continue}if(l===2){if(r=n,e.errorRecoveryDisabledLanes&r)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){n=s;e:{var f=e;l=yi;var m=f.current.memoizedState.isDehydrated;if(m&&(yr(f,s).flags|=256),s=_c(f,s,!1),s!==2&&s!==6){if(Z0&&!m){f.errorRecoveryDisabledLanes|=r,hl|=r,l=4;break e}r=Nn,Nn=l,r!==null&&(Nn===null?Nn=r:Nn.push.apply(Nn,r))}l=s}if(r=!1,l!==2)continue}}if(l===1){yr(e,0),Sa(e,n,0,!0);break}e:{switch(a=e,r=l,r){case 0:case 1:throw Error(Y(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Sa(a,n,Zn,!Ea);break e;case 2:Nn=null;break;case 3:case 5:break;default:throw Error(Y(329))}if((n&62914560)===n&&(l=is+300-Xn(),10<l)){if(Sa(a,n,Zn,!Ea),Xo(a,0,!0)!==0)break e;Mt=n,a.timeoutHandle=I0(fm.bind(null,a,t,Nn,Ho,Rf,n,Zn,hl,mr,Ea,r,"Throttled",-0,0),l);break e}fm(a,t,Nn,Ho,Rf,n,Zn,hl,mr,Ea,r,null,-0,0)}}break}while(!0);Ut(e)}function fm(e,n,t,a,l,r,s,f,m,g,_,z,b,T){e.timeoutHandle=-1;var H=n.subtreeFlags,q=(r&335544064)===r;if(z=null,(q||H&8192||(H&16785408)===16785408)&&(z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xt},Vn=null,w1(n,r,z),q&&(H=z,q=e.containerInfo,q=(q.nodeType===9?q:q.ownerDocument).__reactViewTransition,q!=null&&(H.count++,H.waitingForViewTransition=!0,H=Mi.bind(H),q.finished.then(H,H))),H=(r&62914560)===r?is-Xn():(r&4194048)===r?O1-Xn():0,H=OE(z,H),H!==null)){Mt=r,e.cancelPendingCommit=H(dm.bind(null,e,n,r,t,a,l,s,f,m,g,_,z,null,b,T)),Sa(e,r,s,!g);return}dm(e,n,r,t,a,l,s,f,m,g,_,z)}function w3(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var l=t[a],r=l.getSnapshot;l=l.value;try{if(!Pn(r(),l))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Sa(e,n,t,a){n=Ov(e,n),n&=~Bo,n&=~hl,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var l=n;0<l;){var r=31-kn(l),s=1<<r;a[r]=-1,l&=~s}t!==0&&Dv(e,t,n)}function us(){return De&6?!0:(Zi(0),!1)}function X0(){if(Te!==null){if(Ne===0)var e=Te.return;else e=Te,Gt=Ol=null,D0(e),lr=null,zi=0,e=Te;for(;e!==null;)l1(e.alternate,e),e=e.return;Te=null}}function yr(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,$3(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Mt=0,X0(),qe=e,Te=t=Qt(e.current,null),_e=n,Ne=0,Kn=null,Ea=!1,Ar=qi(e,n),Z0=!1,mr=Zn=Bo=hl=qa=Ie=0,Nn=yi=null,Rf=!1,Pt=Ov(e,n),Jo(),t}function R1(e,n){pe=null,he.H=xo,n===xr||n===es?(n=qd(),Ne=3):n===S0?(n=qd(),Ne=4):Ne=n===j0?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Kn=n,Te===null&&(Ie=1,Do(e,it(n,e.current)))}function M1(){var e=bn.current;return e===null?!0:(_e&4194048)===_e?wn===null:(_e&62914560)===_e||_e&536870912?e===wn:!1}function N1(){var e=he.H;return he.H=xo,e===null?xo:e}function B1(){var e=he.A;return he.A=S3,e}function jo(){Ie=4,Ea||(_e&4194048)!==_e&&bn.current!==null||(Ar=!0),!(qa&134217727)&&!(hl&134217727)||qe===null||Sa(qe,_e,Zn,!1)}function _c(e,n,t){var a=De;De|=2;var l=N1(),r=B1();(qe!==e||_e!==n)&&(Ho=null,yr(e,n)),n=!1;var s=Ie;e:do try{if(Ne!==0&&Te!==null){var f=Te,m=Kn;switch(Ne){case 8:X0(),s=6;break e;case 3:case 2:case 9:case 6:bn.current===null&&(n=!0);var g=Ne;if(Ne=0,Kn=null,Wl(e,f,m,g),t&&Ar){s=0;break e}break;default:g=Ne,Ne=0,Kn=null,Wl(e,f,m,g)}}_3(),s=Ie;break}catch(_){R1(e,_)}while(!0);return n&&e.shellSuspendCounter++,Gt=Ol=null,De=a,he.H=l,he.A=r,Te===null&&(qe=null,_e=0,Jo()),s}function _3(){for(;Te!==null;)U1(Te)}function z3(e,n){var t=De;De|=2;var a=N1(),l=B1();qe!==e||_e!==n?(Ho=null,Uo=Xn()+500,yr(e,n)):Ar=qi(e,n);e:do try{if(Ne!==0&&Te!==null){n=Te;var r=Kn;n:switch(Ne){case 1:Ne=0,Kn=null,Wl(e,n,r,1);break;case 2:case 9:if(jd(r)){Ne=0,Kn=null,hm(n);break}n=function(){Ne!==2&&Ne!==9||qe!==e||(Ne=7),Ut(e)},r.then(n,n);break e;case 3:Ne=7;break e;case 4:Ne=5;break e;case 7:jd(r)?(Ne=0,Kn=null,hm(n)):(Ne=0,Kn=null,Wl(e,n,r,7));break;case 5:var s=null;switch(Te.tag){case 26:s=Te.memoizedState;case 5:case 27:var f=Te;if(s?rp(s):f.stateNode.complete){Ne=0,Kn=null;var m=f.sibling;if(m!==null)Te=m;else{var g=f.return;g!==null?(Te=g,os(g)):Te=null}break n}}Ne=0,Kn=null,Wl(e,n,r,5);break;case 6:Ne=0,Kn=null,Wl(e,n,r,6);break;case 8:X0(),Ie=6;break e;default:throw Error(Y(462))}}C3();break}catch(_){R1(e,_)}while(!0);return Gt=Ol=null,he.H=a,he.A=l,De=t,Te!==null?0:(qe=null,_e=0,Jo(),Ie)}function C3(){for(;Te!==null&&!Q2();)U1(Te)}function U1(e){var n=a1(e.alternate,e,Pt);e.memoizedProps=e.pendingProps,n===null?os(e):Te=n}function hm(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=em(t,n,n.pendingProps,n.type,void 0,_e);break;case 11:n=em(t,n,n.pendingProps,n.type.render,n.ref,_e);break;case 5:D0(n);var a=n;a===fn&&(Ee?(So(a),a.tag===5&&a.stateNode!=null&&(Ge=a.stateNode)):(So(a),Ee=!0));default:l1(t,n),n=Te=ry(n,Pt),n=a1(t,n,Pt)}e.memoizedProps=e.pendingProps,n===null?os(e):Te=n}function Wl(e,n,t,a){Gt=Ol=null,D0(n),lr=null,zi=0;var l=n.return;try{if(d3(e,l,n,t,_e)){Ie=1,Do(e,it(t,e.current)),Te=null;return}}catch(r){if(l!==null)throw Te=l,r;Ie=1,Do(e,it(t,e.current)),Te=null;return}n.flags&32768?(Ee||a===1?e=!0:Ar||_e&536870912?e=!1:(Ea=e=!0,(a===2||a===9||a===3||a===6)&&(a=bn.current,a!==null&&a.tag===13&&(a.flags|=16384))),H1(n,e)):os(n)}function os(e){var n=e;do{if(n.flags&32768){H1(n,Ea);return}e=n.return;var t=p3(n.alternate,n,Pt);if(t!==null){Te=t;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=e}while(n!==null);Ie===0&&(Ie=5)}function H1(e,n){do{var t=g3(e.alternate,e);if(t!==null){t.flags&=32767,Te=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Te=e;return}Te=e=t}while(e!==null);Ie=6,Te=null}function dm(e,n,t,a,l,r,s,f,m,g,_,z){e.cancelPendingCommit=null;do ss();while($e!==0);if(De&6)throw Error(Y(327));if(n!==null){if(n===e.current)throw Error(Y(177));e===qe&&(Te=qe=null,_e=0),Sl=n,yt=e,Mt=t,Nf=l,x1=a,O3(e,n,t,s,f,m,z)}}function O3(e,n,t,a,l,r,s){var f=n.lanes|n.childLanes;if(Mf=f,f|=v0,W2(e,t,f,a,l,r),or=null,(t&335544064)===t?(sr=n3(e),a=10262):(sr=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,N3(yo,function(){return jf(),null})):(e.callbackNode=null,e.callbackPriority=0),Mo=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=he.T,he.T=null,l=Ae.p,Ae.p=2,r=De,De|=4;try{b3(e,n,t)}finally{De=r,Ae.p=l,he.T=a}}$e=1,Mo?ur=W3(s,e.containerInfo,sr,Bf,Uf,D3,Hf,jf,x3):(Bf(),Uf(),Hf())}function x3(e){if($e!==0){var n=yt.onRecoverableError;n(e,{componentStack:null})}}function D3(){$e===3&&($e=0,S1(Sl,yt),$e=4)}function Bf(){if($e===1){$e=0;var e=yt,n=Sl,t=Mt,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=he.T,he.T=null;var l=Ae.p;Ae.p=2;var r=De;De|=4;try{ai=No=!1,b1(n,e,t),t=Kf;var s=Jv(e.containerInfo),f=t.focusedElem,m=t.selectionRange;if(s!==f&&f&&f.ownerDocument&&Pv(f.ownerDocument.documentElement,f)){if(m!==null&&m0(f)){var g=m.start,_=m.end;if(_===void 0&&(_=g),"selectionStart"in f)f.selectionStart=g,f.selectionEnd=Math.min(_,f.value.length);else{var z=f.ownerDocument||document,b=z&&z.defaultView||window;if(b.getSelection){var T=b.getSelection(),H=f.textContent.length,q=Math.min(m.start,H),P=m.end===void 0?q:Math.min(m.end,H);!T.extend&&q>P&&(s=P,P=q,q=s);var w=Dd(f,q),E=Dd(f,P);if(w&&E&&(T.rangeCount!==1||T.anchorNode!==w.node||T.anchorOffset!==w.offset||T.focusNode!==E.node||T.focusOffset!==E.offset)){var C=z.createRange();C.setStart(w.node,w.offset),T.removeAllRanges(),q>P?(T.addRange(C),T.extend(E.node,E.offset)):(C.setEnd(E.node,E.offset),T.addRange(C))}}}}for(z=[],T=f;T=T.parentNode;)T.nodeType===1&&z.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<z.length;f++){var M=z[f];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Sr=!!Lf,Kf=Lf=null}finally{De=r,Ae.p=l,he.T=a}}e.current=n,$e=2}}function Uf(){if($e===2){$e=0;var e=yt,n=Sl,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=he.T,he.T=null;var a=Ae.p;Ae.p=2;var l=De;De|=4;try{d1(e,n.alternate,n)}finally{De=l,Ae.p=a,he.T=t}}$e=3}}function Hf(){if($e===4||$e===3){$e=0;var e=ur;ur=null,V2();var n=yt,t=Sl,a=Mt,l=x1,r=(a&335544064)===a?10262:10256;if(t.subtreeFlags&r||t.flags&r?$e=5:($e=0,Sl=yt=null,j1(n,n.pendingLanes)),r=n.pendingLanes,r===0&&(Da=null),o0(a),t=t.stateNode,$n&&typeof $n.onCommitFiberRoot=="function")try{$n.onCommitFiberRoot(ji,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=he.T,r=Ae.p,Ae.p=2,he.T=null;try{for(var s=n.onRecoverableError,f=0;f<l.length;f++){var m=l[f];s(m.value,{componentStack:m.stack})}}finally{he.T=t,Ae.p=r}}if(l=or,s=sr,sr=null,l!==null&&(or=null,s===null&&(s=[]),e!==null))for(m=0;m<l.length;m++)t=(0,l[m])(s),t!==void 0&&e.finished.finally(t);Mt&3&&ss(),Ut(n),r=n.pendingLanes,a&261930&&r&42?n===ro?pi++:(pi=0,ro=n):(pi=0,ro=null),Zi(0)}}function j1(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Gi(n)))}function ss(){return ur!==null&&(ur.skipTransition(),ur=null),Bf(),Uf(),Hf(),jf()}function jf(){if($e!==5)return!1;var e=yt,n=Mf;Mf=0;var t=o0(Mt),a=he.T,l=Ae.p;try{Ae.p=32>t?32:t,he.T=null,t=Nf,Nf=null;var r=yt,s=Mt;if($e=0,Sl=yt=null,Mt=0,De&6)throw Error(Y(331));var f=De;if(De|=4,z1(r.current),T1(r,r.current,s,t),De=f,Zi(0,!1),$n&&typeof $n.onPostCommitFiberRoot=="function")try{$n.onPostCommitFiberRoot(ji,r)}catch{}return!0}finally{Ae.p=l,he.T=a,j1(e,n)}}function mm(e,n,t){n=it(t,n),n=yf(e.stateNode,n,2),e=Ca(e,n,2),e!==null&&(Yi(e,2),Ut(e))}function Ue(e,n,t){if(e.tag===3)mm(e,e,t);else for(;n!==null;){if(n.tag===3){mm(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Da===null||!Da.has(a))){e=it(t,e),t=Fy(2),a=Ca(n,t,2),a!==null&&(Wy(t,a,n,e),Yi(a,2),Ut(a));break}}n=n.return}}function zc(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new T3;var l=new Set;a.set(n,l)}else l=a.get(n),l===void 0&&(l=new Set,a.set(n,l));l.has(t)||(Z0=!0,l.add(t),e=A3.bind(null,e,n,t),n.then(e,e))}function A3(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,qe===e&&(_e&t)===t&&(Ie===4||Ie===3&&(_e&62914560)===_e&&300>Xn()-is?De&2?Bo|=t:yr(e,0):Bo|=t,mr===_e&&(mr=0)),Ut(e)}function q1(e,n){n===0&&(n=xv()),e=Cl(e,n),e!==null&&(Yi(e,n),Ut(e))}function R3(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),q1(e,t)}function M3(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(Y(314))}a!==null&&a.delete(n),q1(e,t)}function N3(e,n){return i0(e,n)}var pr=null,Kl=null,qf=!1,qo=!1,Cc=!1,Ta=0;function Ut(e){e!==Kl&&e.next===null&&(Kl===null?pr=Kl=e:Kl=Kl.next=e),qo=!0,qf||(qf=!0,U3())}function Zi(e,n){if(!Cc&&qo){Cc=!0;do for(var t=!1,a=pr;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var r=0;else{var s=a.suspendedLanes,f=a.pingedLanes;r=(1<<31-kn(42|e)+1)-1,r&=l&~(s&~f),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(t=!0,vm(a,r))}else r=_e,r=Xo(a,a===qe?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(r&3)||qi(a,r)||(t=!0,vm(a,r));a=a.next}while(t);Cc=!1}}function B3(){Y1()}function Y1(){qo=qf=!1;var e=0;Ta!==0&&X3()&&(e=Ta);for(var n=Xn(),t=null,a=pr;a!==null;){var l=a.next,r=L1(a,n);r===0?(a.next=null,t===null?pr=l:t.next=l,l===null&&(Kl=t)):(t=a,(e!==0||r&3)&&(qo=!0)),a=l}$e!==0&&$e!==5||Zi(e),Ta!==0&&(Ta=0)}function L1(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var s=31-kn(r),f=1<<s,m=l[s];m===-1?(!(f&t)||f&a)&&(l[s]=F2(f,n)):m<=n&&(e.expiredLanes|=f),r&=~f}if(n=qe,t=_e,t=Xo(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&ac(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||qi(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&ac(a),o0(t)){case 2:case 8:t=zv;break;case 32:t=yo;break;case 268435456:t=Cv;break;default:t=yo}return a=K1.bind(null,e),t=i0(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&ac(a),e.callbackPriority=2,e.callbackNode=null,2}function K1(e,n){if($e!==0&&$e!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(ss()&&e.callbackNode!==t)return null;var a=_e;return a=Xo(e,e===qe?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(A1(e,a,n),L1(e,Xn()),e.callbackNode!=null&&e.callbackNode===t?K1.bind(null,e):null)}function vm(e,n){if(ss())return null;A1(e,n,!0)}function U3(){k3(function(){De&6?i0(_v,B3):Y1()})}function $0(){if(Ta===0){var e=pl;e===0&&(e=Ou,Ou<<=1,!(Ou&261888)&&(Ou=256)),Ta=e}return Ta}function ym(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:$u(e)}function H3(e,n,t,a,l){if(n==="submit"&&t&&t.stateNode===l){var r=ym((l[qn]||null).action),s=a.submitter;s&&(n=(n=s[qn]||null)?ym(n.formAction):s.getAttribute("formAction"),n!==null&&(r=n,s=null));var f=new ko("action","action",null,a,l);e.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ta!==0){var m=new FormData(l,s);mf(t,{pending:!0,data:m,method:l.method,action:r},null,m)}}else typeof r=="function"&&(f.preventDefault(),m=new FormData(l,s),mf(t,{pending:!0,data:m,method:l.method,action:r},r,m))},currentTarget:l}]})}}for(var Oc=0;Oc<tf.length;Oc++){var xc=tf[Oc],j3=xc.toLowerCase(),q3=xc[0].toUpperCase()+xc.slice(1);pt(j3,"on"+q3)}pt(Wv,"onAnimationEnd");pt(ey,"onAnimationIteration");pt(ny,"onAnimationStart");pt("dblclick","onDoubleClick");pt("focusin","onFocus");pt("focusout","onBlur");pt($b,"onTransitionRun");pt(kb,"onTransitionStart");pt(Ib,"onTransitionCancel");pt(ty,"onTransitionEnd");fr("onMouseEnter",["mouseout","mouseover"]);fr("onMouseLeave",["mouseout","mouseover"]);fr("onPointerEnter",["pointerout","pointerover"]);fr("onPointerLeave",["pointerout","pointerover"]);_l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_l("onBeforeInput",["compositionend","keypress","textInput","paste"]);_l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Y3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xi));function G1(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],l=a.event;a=a.listeners;e:{var r=void 0;if(n)for(var s=a.length-1;0<=s;s--){var f=a[s],m=f.instance,g=f.currentTarget;if(f=f.listener,m!==r&&l.isPropagationStopped())break e;r=f,l.currentTarget=g;try{r(l)}catch(_){go(_)}l.currentTarget=null,r=m}else for(s=0;s<a.length;s++){if(f=a[s],m=f.instance,g=f.currentTarget,f=f.listener,m!==r&&l.isPropagationStopped())break e;r=f,l.currentTarget=g;try{r(l)}catch(_){go(_)}l.currentTarget=null,r=m}}}}function Se(e,n){var t=n[fd];t===void 0&&(t=n[fd]=new Set);var a=e+"__bubble";t.has(a)||(Q1(n,e,2,!1),t.add(a))}function Dc(e,n,t){var a=0;n&&(a|=4),Q1(t,e,a,n)}var Lu="_reactListening"+Math.random().toString(36).slice(2);function k0(e){if(!e[Lu]){e[Lu]=!0,Bv.forEach(function(t){t!=="selectionchange"&&(Y3.has(t)||Dc(t,!1,e),Dc(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Lu]||(n[Lu]=!0,Dc("selectionchange",!1,n))}}function Q1(e,n,t,a){switch(hp(n)){case 2:var l=RE;break;case 8:l=ME;break;default:l=nh}t=l.bind(null,n,t,e),l=void 0,!Fc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function Ac(e,n,t,a,l){var r=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var f=a.stateNode.containerInfo;if(f===l)break;if(s===4)for(s=a.return;s!==null;){var m=s.tag;if((m===3||m===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;f!==null;){if(s=il(f),s===null)return;if(m=s.tag,m===5||m===6||m===26||m===27){a=r=s;continue e}f=f.parentNode}}a=a.return}Gv(function(){var g=r,_=c0(t),z=[];e:{var b=ay.get(e);if(b!==void 0){var T=ko,H=e;switch(e){case"keypress":if(Iu(t)===0)break e;case"keydown":case"keyup":T=wb;break;case"focusin":H="focus",T=sc;break;case"focusout":H="blur",T=sc;break;case"beforeblur":case"afterblur":T=sc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=bd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=fb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=xb;break;case Wv:case ey:case ny:T=mb;break;case ty:T=Ab;break;case"scroll":case"scrollend":T=sb;break;case"wheel":T=Mb;break;case"copy":case"cut":case"paste":T=yb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Sd;break;case"submit":T=Cb;break;case"toggle":case"beforetoggle":T=Bb}var q=(n&4)!==0,P=!q&&(e==="scroll"||e==="scrollend"),w=q?b!==null?b+"Capture":null:b;q=[];for(var E=g,C;E!==null;){var M=E;if(C=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||C===null||w===null||(M=Ei(E,w),M!=null&&q.push(Di(E,M,C))),P)break;E=E.return}0<q.length&&(b=new T(b,H,null,t,_),z.push({event:b,listeners:q}))}}if(!(n&7)){e:{if(T=e==="mouseover"||e==="pointerover",b=e==="mouseout"||e==="pointerout",T&&t!==Jc&&(H=t.relatedTarget||t.fromElement)&&(il(H)||H[Cr]))break e;(b||T)&&(H=_.window===_?_:(T=_.ownerDocument)?T.defaultView||T.parentWindow:window,b?(T=t.relatedTarget||t.toElement,b=g,T=T?il(T):null,T!==null&&(P=Hi(T),q=T.tag,T!==P||q!==5&&q!==27&&q!==6)&&(T=null)):(b=null,T=g),b!==T&&(q=bd,M="onMouseLeave",w="onMouseEnter",E="mouse",(e==="pointerout"||e==="pointerover")&&(q=Sd,M="onPointerLeave",w="onPointerEnter",E="pointer"),P=b==null?H:ni(b),C=T==null?H:ni(T),H=new q(M,E+"leave",b,t,_),H.target=P,H.relatedTarget=C,M=null,il(_)===g&&(q=new q(w,E+"enter",T,t,_),q.target=C,q.relatedTarget=P,M=q),P=M,q=b&&T?Yc(b,T,L3):null,b!==null&&pm(z,H,b,q,!1),T!==null&&P!==null&&pm(z,P,T,q,!0)))}e:{if(b=g?ni(g):window,T=b.nodeName&&b.nodeName.toLowerCase(),T==="select"||T==="input"&&b.type==="file")var X=zd;else if(_d(b))if(kv)X=Vb;else{X=Gb;var se=Kb}else T=b.nodeName,!T||T.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?g&&s0(g.elementType)&&(X=zd):X=Qb;if(X&&(X=X(e,g))){$v(z,X,t,_);break e}se&&se(e,b,g)}switch(se=g?ni(g):window,e){case"focusin":(_d(se)||se.contentEditable==="true")&&($l=se,ef=g,ui=null);break;case"focusout":ui=ef=$l=null;break;case"mousedown":nf=!0;break;case"contextmenu":case"mouseup":case"dragend":nf=!1,Ad(z,t,_);break;case"selectionchange":if(Xb)break;case"keydown":case"keyup":Ad(z,t,_)}var F;if(d0)e:{switch(e){case"compositionstart":var ae="onCompositionStart";break e;case"compositionend":ae="onCompositionEnd";break e;case"compositionupdate":ae="onCompositionUpdate";break e}ae=void 0}else Xl?Zv(e,t)&&(ae="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(ae="onCompositionStart");ae&&(Vv&&t.locale!=="ko"&&(Xl||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&Xl&&(F=Qv()):(ga=_,f0="value"in ga?ga.value:ga.textContent,Xl=!0)),se=Yo(g,ae),0<se.length&&(ae=new Ed(ae,e,null,t,_),z.push({event:ae,listeners:se}),F?ae.data=F:(F=Xv(t),F!==null&&(ae.data=F)))),(F=Hb?jb(e,t):qb(e,t))&&(ae=Yo(g,"onBeforeInput"),0<ae.length&&(se=new Ed("onBeforeInput","beforeinput",null,t,_),z.push({event:se,listeners:ae}),se.data=F)),H3(z,e,g,t,_)}G1(z,n)})}function Di(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Yo(e,n){for(var t=n+"Capture",a=[];e!==null;){var l=e,r=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||r===null||(l=Ei(e,t),l!=null&&a.unshift(Di(e,l,r)),l=Ei(e,n),l!=null&&a.push(Di(e,l,r))),e.tag===3)return a;e=e.return}return[]}function L3(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function pm(e,n,t,a,l){for(var r=n._reactName,s=[];t!==null&&t!==a;){var f=t,m=f.alternate,g=f.stateNode;if(f=f.tag,m!==null&&m===a)break;f!==5&&f!==26&&f!==27||g===null||(m=g,l?(g=Ei(t,r),g!=null&&s.unshift(Di(t,g,m))):l||(g=Ei(t,r),g!=null&&s.push(Di(t,g,m)))),t=t.return}s.length!==0&&e.push({event:n,listeners:s})}var K3=/\r\n?/g,G3=/\u0000|\uFFFD/g;function gm(e){return(typeof e=="string"?e:""+e).replace(K3,`
`).replace(G3,"")}function V1(e,n){return n=gm(n),gm(e)===n}function Be(e,n,t,a,l,r){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||hr(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&hr(e,""+a);else return;break;case"className":Au(e,"class",a);break;case"tabIndex":Au(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Au(e,t,a);break;case"style":Kv(e,a,r);return;case"data":if(n!=="object"){Au(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=$u(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(t==="formAction"?(n!=="input"&&Be(e,n,"name",l.name,l,null),Be(e,n,"formEncType",l.formEncType,l,null),Be(e,n,"formMethod",l.formMethod,l,null),Be(e,n,"formTarget",l.formTarget,l,null)):(Be(e,n,"encType",l.encType,l,null),Be(e,n,"method",l.method,l,null),Be(e,n,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=$u(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=xt);return;case"onScroll":a!=null&&Se("scroll",e);return;case"onScrollEnd":a!=null&&Se("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(Y(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(Y(60));(r!=null?r.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=$u(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Se("beforetoggle",e),Se("toggle",e),Xu(e,"popover",a);break;case"xlinkActuate":Yt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Yt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Yt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Yt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Yt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Yt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Xu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=ub.get(t)||t,Xu(e,t,a);else return}Ce=!0}function Yf(e,n,t,a,l,r){switch(t){case"style":Kv(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(Y(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(Y(60));(r!=null?r.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")hr(e,a);else if(typeof a=="number"||typeof a=="bigint")hr(e,""+a);else return;break;case"onScroll":a!=null&&Se("scroll",e);return;case"onScrollEnd":a!=null&&Se("scrollend",e);return;case"onClick":a!=null&&(e.onclick=xt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Uv.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),r=t.slice(2,l?t.length-7:void 0),n=e[qn]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(r,n,l),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(r,a,l);break e}Ce=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Xu(e,t,a)}return}Ce=!0}function gn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",e),Se("load",e);var a=!1,l=!1,r;for(r in t)if(t.hasOwnProperty(r)){var s=t[r];if(s!=null)switch(r){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,n));default:Be(e,n,r,s,t,null)}}l&&Be(e,n,"srcSet",t.srcSet,t,null),a&&Be(e,n,"src",t.src,t,null);return;case"input":Se("invalid",e);var f=r=s=l=null,m=null,g=null;for(a in t)if(t.hasOwnProperty(a)){var _=t[a];if(_!=null)switch(a){case"name":l=_;break;case"type":s=_;break;case"checked":m=_;break;case"defaultChecked":g=_;break;case"value":r=_;break;case"defaultValue":f=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(Y(137,n));break;default:Be(e,n,a,_,t,null)}}qv(e,r,f,m,g,s,l,!1);return;case"select":Se("invalid",e),a=s=r=null;for(l in t)if(t.hasOwnProperty(l)&&(f=t[l],f!=null))switch(l){case"value":r=f;break;case"defaultValue":s=f;break;case"multiple":a=f;default:Be(e,n,l,f,t,null)}n=r,t=s,e.multiple=!!a,n!=null?nr(e,!!a,n,!1):t!=null&&nr(e,!!a,t,!0);return;case"textarea":Se("invalid",e),r=l=a=null;for(s in t)if(t.hasOwnProperty(s)&&(f=t[s],f!=null))switch(s){case"value":a=f;break;case"defaultValue":l=f;break;case"children":r=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(Y(91));break;default:Be(e,n,s,f,t,null)}Lv(e,a,l,r);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Be(e,n,m,a,t,null)}return;case"dialog":Se("beforetoggle",e),Se("toggle",e),Se("cancel",e),Se("close",e);break;case"iframe":case"object":Se("load",e);break;case"video":case"audio":for(a=0;a<xi.length;a++)Se(xi[a],e);break;case"image":Se("error",e),Se("load",e);break;case"details":Se("toggle",e);break;case"embed":case"source":case"link":Se("error",e),Se("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in t)if(t.hasOwnProperty(g)&&(a=t[g],a!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,n));default:Be(e,n,g,a,t,null)}return;default:if(s0(n)){for(_ in t)t.hasOwnProperty(_)&&(a=t[_],a!==void 0&&Yf(e,n,_,a,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(a=t[f],a!=null&&Be(e,n,f,a,t,null))}var Q3={};function V3(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,r=null,s=null,f=null,m=null,g=null,_=null;for(T in t){var z=t[T];if(t.hasOwnProperty(T)&&z!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":m=z;default:a.hasOwnProperty(T)||Be(e,n,T,null,a,z)}}for(var b in a){var T=a[b];if(z=t[b],a.hasOwnProperty(b)&&(T!=null||z!=null))switch(b){case"type":T!==z&&(Ce=!0),r=T;break;case"name":T!==z&&(Ce=!0),l=T;break;case"checked":T!==z&&(Ce=!0),g=T;break;case"defaultChecked":T!==z&&(Ce=!0),_=T;break;case"value":T!==z&&(Ce=!0),s=T;break;case"defaultValue":T!==z&&(Ce=!0),f=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(Y(137,n));break;default:T!==z&&Be(e,n,b,T,a,z)}}Pc(e,s,f,m,g,_,r,l);return;case"select":T=s=f=b=null;for(r in t)if(m=t[r],t.hasOwnProperty(r)&&m!=null)switch(r){case"value":break;case"multiple":T=m;default:a.hasOwnProperty(r)||Be(e,n,r,null,a,m)}for(l in a)if(r=a[l],m=t[l],a.hasOwnProperty(l)&&(r!=null||m!=null))switch(l){case"value":r!==m&&(Ce=!0),b=r;break;case"defaultValue":r!==m&&(Ce=!0),f=r;break;case"multiple":r!==m&&(Ce=!0),s=r;default:r!==m&&Be(e,n,l,r,a,m)}n=f,t=s,a=T,b!=null?nr(e,!!t,b,!1):!!a!=!!t&&(n!=null?nr(e,!!t,n,!0):nr(e,!!t,t?[]:"",!1));return;case"textarea":T=b=null;for(f in t)if(l=t[f],t.hasOwnProperty(f)&&l!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Be(e,n,f,null,a,l)}for(s in a)if(l=a[s],r=t[s],a.hasOwnProperty(s)&&(l!=null||r!=null))switch(s){case"value":l!==r&&(Ce=!0),b=l;break;case"defaultValue":l!==r&&(Ce=!0),T=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(Y(91));break;default:l!==r&&Be(e,n,s,l,a,r)}Yv(e,b,T);return;case"option":for(var H in t)if(b=t[H],t.hasOwnProperty(H)&&b!=null&&!a.hasOwnProperty(H))switch(H){case"selected":e.selected=!1;break;default:Be(e,n,H,null,a,b)}for(m in a)if(b=a[m],T=t[m],a.hasOwnProperty(m)&&b!==T&&(b!=null||T!=null))switch(m){case"selected":b!==T&&(Ce=!0),e.selected=b&&typeof b!="function"&&typeof b!="symbol";break;default:Be(e,n,m,b,a,T)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var q in t)b=t[q],t.hasOwnProperty(q)&&b!=null&&!a.hasOwnProperty(q)&&Be(e,n,q,null,a,b);for(g in a)if(b=a[g],T=t[g],a.hasOwnProperty(g)&&b!==T&&(b!=null||T!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(Y(137,n));break;default:Be(e,n,g,b,a,T)}return;default:if(s0(n)){for(var P in t)b=t[P],t.hasOwnProperty(P)&&b!==void 0&&!a.hasOwnProperty(P)&&Yf(e,n,P,void 0,a,b);for(_ in a)b=a[_],T=t[_],!a.hasOwnProperty(_)||b===T||b===void 0&&T===void 0||Yf(e,n,_,b,a,T);return}}for(var w in t)b=t[w],t.hasOwnProperty(w)&&b!=null&&!a.hasOwnProperty(w)&&Be(e,n,w,null,a,b);for(z in a)b=a[z],T=t[z],!a.hasOwnProperty(z)||b===T||b==null&&T==null||Be(e,n,z,b,a,T)}function bm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Z3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var l=t[a],r=l.transferSize,s=l.initiatorType,f=l.duration;if(r&&f&&bm(s)){for(s=0,f=l.responseEnd,a+=1;a<t.length;a++){var m=t[a],g=m.startTime;if(g>f)break;var _=m.transferSize,z=m.initiatorType;_&&bm(z)&&(m=m.responseEnd,s+=_*(m<f?1:(f-g)/(m-g)))}if(--a,n+=8*(r+s)/(l.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Lf=null,Kf=null;function Ai(e){return e.nodeType===9?e:e.ownerDocument}function Em(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Z1(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function X1(e,n,t,a){return t=Ai(t).createElement(e),t[mn]=a,t[qn]=n,gn(t,e,n),cn(t),t}function Gf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Rc=null;function X3(){var e=window.event;return e&&e.type==="popstate"?e===Rc?!1:(Rc=e,!0):(Rc=null,!1)}var I0=typeof setTimeout=="function"?setTimeout:void 0,$3=typeof clearTimeout=="function"?clearTimeout:void 0,Sm=typeof Promise=="function"?Promise:void 0,Tm=typeof requestAnimationFrame=="function"?requestAnimationFrame:I0,k3=typeof queueMicrotask=="function"?queueMicrotask:typeof Sm<"u"?function(e){return Sm.resolve(null).then(e).catch(I3)}:I0;function I3(e){setTimeout(function(){throw e})}function Ka(e){return e==="head"}function wm(e,n){var t=n,a=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(l),Tr(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Nc(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Nc(t);for(var r=t.firstChild;r;){var s=r.nextSibling,f=r.nodeName;r[Li]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&r.rel.toLowerCase()==="stylesheet"||t.removeChild(r),r=s}}else t==="body"&&Nc(e.ownerDocument.body);t=l}while(t);Tr(n)}function _m(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function $1(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var l=a=0;l<n.length;l++){var r=n[l];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function k1(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function P3(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Qf(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return P3(n,t,e)}function J3(e){return e.documentElement.clientHeight}function F3(e){this.addEventListener("load",e),this.addEventListener("error",e)}function W3(e,n,t,a,l,r,s,f,m){var g=n.nodeType===9?n:n.ownerDocument;try{var _=g.startViewTransition({update:function(){var b=g.defaultView,T=b.navigation&&b.navigation.transition,H=g.fonts.status;a();var q=[];if(H==="loaded"&&(J3(g),g.fonts.status==="loading"&&q.push(g.fonts.ready)),H=q.length,e!==null)for(var P=e.suspenseyImages,w=0,E=0;E<P.length;E++){var C=P[E];if(!C.complete){var M=C.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<b.innerHeight&&M.left<b.innerWidth){if(w+=ip(C),w>oo){q.length=H;break}C=new Promise(F3.bind(C)),q.push(C)}}}if(0<q.length)return b=Promise.race([Promise.all(q),new Promise(function(X){return setTimeout(X,500)})]).then(l,l),(T?Promise.allSettled([T.finished,b]):b).then(r,r);if(l(),T)return T.finished.then(r,r);r()},types:t});g.__reactViewTransition=_;var z=[];return _.ready.then(function(){for(var b=g.documentElement.getAnimations({subtree:!0}),T=0;T<b.length;T++){var H=b[T],q=H.effect,P=q.pseudoElement;if(P!=null&&P.startsWith("::view-transition")){z.push(H),H=q.getKeyframes();for(var w=P=void 0,E=!0,C=0;C<H.length;C++){var M=H[C],X=M.width;if(P===void 0)P=X;else if(P!==X){E=!1;break}if(X=M.height,w===void 0)w=X;else if(w!==X){E=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}E&&P!==void 0&&w!==void 0&&(q.setKeyframes(H),E=getComputedStyle(q.target,q.pseudoElement),E.width!==P||E.height!==w)&&(E=H[0],E.width=P,E.height=w,E=H[H.length-1],E.width=P,E.height=w,q.setKeyframes(H))}}s()},function(b){g.__reactViewTransition===_&&(g.__reactViewTransition=null);try{if(typeof b=="object"&&b!==null)switch(b.name){case"InvalidStateError":(b.message==="View transition was skipped because document visibility state is hidden."||b.message==="Skipping view transition because document visibility state has become hidden."||b.message==="Skipping view transition because viewport size changed."||b.message==="Transition was aborted because of invalid state")&&(b=null)}b!==null&&m(b)}finally{a(),l(),s()}}),_.finished.finally(function(){for(var b=0;b<z.length;b++)z[b].cancel();g.__reactViewTransition===_&&(g.__reactViewTransition=null),f()}),_}catch{return a(),l(),s(),null}}function ul(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}ul.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:Ye({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};ul.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],l=0;l<t.length;l++){var r=t[l].effect;r!==null&&r.target===e&&r.pseudoElement===n&&a.push(t[l])}return a};ul.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function I1(e){return{name:e,group:new ul("group",e),imagePair:new ul("image-pair",e),old:new ul("old",e),new:new ul("new",e)}}function Jn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Jn.prototype.addEventListener=function(e,n,t){var a=null,l=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(P1(r,e,n,t)===-1){var s=this,f=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(m){s.removeEventListener(e,n,t),typeof n=="function"?n.call(this,m):n.handleEvent(m)}),a!==null&&(l=s.removeEventListener.bind(s,e,n,t),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=gr(t),r.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:f,cleanup:l}),jn(this._fragmentFiber.child,!1,eE,e,f,a)}this._eventListeners=r}};function eE(e,n,t,a){return an(e).addEventListener(n,t,a),!1}Jn.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=P1(a,e,n,t),n!==-1)){var l=a[n];t=l.attachedListener;var r=l.cleanup;l=gr(l.optionsOrUseCapture),jn(this._fragmentFiber.child,!1,nE,e,t,l),a.splice(n,1),r!==null&&r()}};function nE(e,n,t,a){return an(e).removeEventListener(n,t,a),!1}function gr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function P1(e,n,t,a){if(e.length===0)return-1;a=zm(a);for(var l=0;l<e.length;l++){var r=e[l];if(r.type===n&&r.listener===t&&zm(r.optionsOrUseCapture)===a)return l}return-1}Jn.prototype.dispatchEvent=function(e){var n=wl(this._fragmentFiber);if(n===null)return!0;n=an(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var l=0;l<t.length;l++){var r=t[l];a.addEventListener(r.type,r.attachedListener,gr(r.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(l=0;l<t.length;l++)r=t[l],a.removeEventListener(r.type,r.attachedListener,gr(r.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};Jn.prototype.focus=function(e){jn(this._fragmentFiber.child,!0,J1,e,void 0,void 0)};function J1(e,n){return e.tag===6?!1:(e=an(e),dE(e,n))}Jn.prototype.focusLast=function(e){var n=[];jn(this._fragmentFiber.child,!0,P0,n,void 0,void 0);for(var t=n.length-1;0<=t&&!J1(n[t],e);t--);};function P0(e,n){return n.push(e),!1}Jn.prototype.blur=function(){var e=wl(this._fragmentFiber);e!==null&&(e=an(e),e=Ai(e).activeElement,e!==null&&jn(this._fragmentFiber.child,!1,tE,e,void 0,void 0))};function tE(e,n){return e.tag===6?!1:(e=an(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Jn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),jn(this._fragmentFiber.child,!1,aE,e,void 0,void 0)};function aE(e,n){return e.tag===6||(e=an(e),n.observe(e)),!1}Jn.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),jn(this._fragmentFiber.child,!1,lE,e,void 0,void 0);for(var t=n=0;t<vt.length;t++){var a=vt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):vt[n++]=a}vt.length=n}};function lE(e,n){return e.tag===6||(e=an(e),n.unobserve(e)),!1}var vt=[],Mc=!1;function rE(e,n,t){vt.push({fragmentInstance:e,observer:n,instance:t}),Mc||(Mc=!0,mE(function(){Mc=!1;var a=vt;vt=[];for(var l=0;l<a.length;l++){var r=a[l];r.observer.unobserve(r.instance)}}))}Jn.prototype.getClientRects=function(){var e=[];return jn(this._fragmentFiber.child,!1,iE,e,void 0,void 0),e};function iE(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=an(e),n.push.apply(n,e.getClientRects());return!1}Jn.prototype.getRootNode=function(e){var n=wl(this._fragmentFiber);return n===null?this:an(n).getRootNode(e)};Jn.prototype.compareDocumentPosition=function(e){var n=wl(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];jn(this._fragmentFiber.child,!1,P0,t,void 0,void 0);var a=an(n);if(t.length===0){if(t=a,rd(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var l=a=t.compareDocumentPosition(e);return t===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Ev(n)[1],t===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=an(t).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=an(t[0]),l=an(t[t.length-1]);var r=rd(this._fragmentFiber)?n.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=n.compareDocumentPosition(e),f=l.compareDocumentPosition(e),m=s&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=a&&r&&s&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||r&&l===e||m||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!r&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||uE(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function uE(e,n,t,a,l){var r=il(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===n||r.alternate===n)){t=!0;break e}r=r.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=l.ownerDocument,l===r||l===r.documentElement||l===r.body;e:{for(r=n,n=wl(n);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==n&&r.alternate!==n)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!r)&&!(n=r===t)&&(n=Yc(t,r,id),n===null?n=!1:(jn(n,!0,U2,r,t),r=Gl,Gl=null,n=r!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!r)&&!(n=r===a)&&(n=Yc(a,r,id),n===null?n=!1:(jn(n,!0,H2,r,a),r=Gl,qc=Gl=null,n=r!==null)),n):!1}function Cm(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Jn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(Y(566));var n=[];jn(this._fragmentFiber.child,!1,P0,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Ev(this._fragmentFiber);if(a=t?a[1]||a[0]||wl(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=an(a),Cm(e,t);return}if(a=an(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var l=n[a];l.tag===6?(l=an(l),Cm(l,t)):an(l).scrollIntoView(e),a+=t?-1:1}};function oE(e,n){return e=an(e),F1(e,n),!1}function F1(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function W1(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];e.addEventListener(l.type,l.attachedListener,gr(l.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){for(var s=0,f=0;f<vt.length;f++){var m=vt[f];(m.fragmentInstance!==n||m.observer!==r||m.instance!==e)&&(vt[s++]=m)}vt.length=s,r.observe(e)}),F1(e,n))}function sE(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];e.removeEventListener(l.type,l.attachedListener,gr(l.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){typeof r.rootMargin=="string"?rE(n,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Vf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Vf(t),$o(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function cE(e,n,t,a){for(;e.nodeType===1;){var l=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Li])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var r=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=ot(e.nextSibling),e===null)break}return null}function fE(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ot(e.nextSibling),e===null))return null;return e}function ep(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ot(e.nextSibling),e===null))return null;return e}function Zf(e){return e.data==="$?"||e.data==="$~"}function J0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function hE(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function ot(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Xf=null;function Om(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return ot(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function xm(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function dE(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function mE(e){Tm(function(){Tm(function(n){return e(n)})})}function np(e,n,t){switch(n=Ai(t),e){case"html":if(e=n.documentElement,!e)throw Error(Y(452));return e;case"head":if(e=n.head,!e)throw Error(Y(453));return e;case"body":if(e=n.body,!e)throw Error(Y(454));return e;default:throw Error(Y(451))}}function tp(e,n,t){for(var a in t){var l=t[a];t.hasOwnProperty(a)&&l!=null&&Be(e,n,a,null,Q3,l)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===xt&&(e.onclick=null),$o(e)}function Nc(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);$o(e)}var st=new Map,Dm=new Set;function Ri(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Wt=Ae.d;Ae.d={f:vE,r:yE,D:pE,C:gE,L:bE,m:EE,X:TE,S:SE,M:wE};function vE(){var e=Wt.f(),n=us();return e||n}function yE(e){var n=Or(e);n!==null&&n.tag===5&&n.type==="form"?Ky(n):Wt.r(e)}var Rr=typeof document>"u"?null:document;function ap(e,n,t){var a=Rr;if(a&&typeof n=="string"&&n){var l=rt(n);l='link[rel="'+e+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),Dm.has(l)||(Dm.add(l),e={rel:e,crossOrigin:t,href:n},a.querySelector(l)===null&&(n=a.createElement("link"),gn(n,"link",e),cn(n),a.head.appendChild(n)))}}function pE(e){Wt.D(e),ap("dns-prefetch",e,null)}function gE(e,n){Wt.C(e,n),ap("preconnect",e,n)}function bE(e,n,t){Wt.L(e,n,t);var a=Rr;if(a&&e&&n){var l='link[rel="preload"][as="'+rt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+rt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+rt(t.imageSizes)+'"]')):l+='[href="'+rt(e)+'"]';var r=l;switch(n){case"style":r=br(e);break;case"script":r=Mr(e)}if(!(st.has(r)||(e=Ye({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),st.set(r,e),a.querySelector(l)!==null||n==="style"&&a.querySelector(Xi(r))||n==="script"&&a.querySelector($i(r))))){var s=a.createElement("link");gn(s,"link",e),n==="style"&&(s[po]=!0,s.onload=s.onerror=function(){Nv(s)}),cn(s),a.head.appendChild(s)}}}function EE(e,n){Wt.m(e,n);var t=Rr;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+rt(a)+'"][href="'+rt(e)+'"]',r=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Mr(e)}if(!st.has(r)&&(e=Ye({rel:"modulepreload",href:e},n),st.set(r,e),t.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector($i(r)))return}a=t.createElement("link"),gn(a,"link",e),cn(a),t.head.appendChild(a)}}}function SE(e,n,t){Wt.S(e,n,t);var a=Rr;if(a&&e){var l=er(a).hoistableStyles,r=br(e);n=n||"default";var s=l.get(r);if(!s){var f={loading:0,preload:null};if(s=a.querySelector(Xi(r)))f.loading=5;else{e=Ye({rel:"stylesheet",href:e,"data-precedence":n},t),(t=st.get(r))&&F0(e,t);var m=s=a.createElement("link");cn(m),gn(m,"link",e),m._p=new Promise(function(g,_){m.onload=g,m.onerror=_}),m.addEventListener("load",function(){f.loading|=1}),m.addEventListener("error",function(){f.loading|=2}),f.loading|=4,io(s,n,a)}s={type:"stylesheet",instance:s,count:1,state:f},l.set(r,s)}}}function TE(e,n){Wt.X(e,n);var t=Rr;if(t&&e){var a=er(t).hoistableScripts,l=Mr(e),r=a.get(l);r||(r=t.querySelector($i(l)),r||(e=Ye({src:e,async:!0},n),(n=st.get(l))&&W0(e,n),r=t.createElement("script"),cn(r),gn(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function wE(e,n){Wt.M(e,n);var t=Rr;if(t&&e){var a=er(t).hoistableScripts,l=Mr(e),r=a.get(l);r||(r=t.querySelector($i(l)),r||(e=Ye({src:e,async:!0,type:"module"},n),(n=st.get(l))&&W0(e,n),r=t.createElement("script"),cn(r),gn(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function Am(e,n,t,a){var l=(l=wa.current)?Ri(l):null;if(!l)throw Error(Y(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=br(t.href),n=er(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=br(t.href);var r=er(l).hoistableStyles,s=r.get(e);if(s||(l=l.ownerDocument||l,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,s),(r=l.querySelector(Xi(e)))?r._p||(s.instance=r,s.state.loading=5):(r=st.get(e),r||(r={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},st.set(e,r)),_E(l,e,r,s.state))),n&&a===null)throw Error(Y(528,""));return s}if(n&&a!==null)throw Error(Y(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=Mr(t),n=er(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(Y(444,e))}}function br(e){return'href="'+rt(e)+'"'}function Xi(e){return'link[rel="stylesheet"]['+e+"]"}function lp(e){return Ye({},e,{"data-precedence":e.precedence,precedence:null})}function _E(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[po]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[po]=!0,n.onload=n.onerror=Nv.bind(null,n),gn(n,"link",t),cn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Mr(e){return'[src="'+rt(e)+'"]'}function $i(e){return"script[async]"+e}function Rm(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+rt(t.href)+'"]');if(a)return n.instance=a,cn(a),a;var l=Ye({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),cn(a),gn(a,"style",l),io(a,t.precedence,e),n.instance=a;case"stylesheet":l=br(t.href);var r=e.querySelector(Xi(l));if(r)return n.state.loading|=4,n.instance=r,cn(r),r;a=lp(t),(l=st.get(l))&&F0(a,l),r=(e.ownerDocument||e).createElement("link"),cn(r);var s=r;return s._p=new Promise(function(f,m){s.onload=f,s.onerror=m}),gn(r,"link",a),n.state.loading|=4,io(r,t.precedence,e),n.instance=r;case"script":return r=Mr(t.src),(l=e.querySelector($i(r)))?(n.instance=l,cn(l),l):(a=t,(l=st.get(r))&&(a=Ye({},t),W0(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),cn(l),gn(l,"link",a),e.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(Y(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,io(a,t.precedence,e));return n.instance}function io(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,r=l,s=0;s<a.length;s++){var f=a[s];if(f.dataset.precedence===n)r=f;else if(r!==l)break}r?r.parentNode.insertBefore(e,r.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function F0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function W0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var uo=null;function Mm(e,n,t){if(uo===null){var a=new Map,l=uo=new Map;l.set(t,a)}else l=uo,a=l.get(t),a||(a=new Map,l.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),l=0;l<t.length;l++){var r=t[l];if(!(r[Li]||r[mn]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(n)||"";s=e+s;var f=a.get(s);f?f.push(r):a.set(s,[r])}}return a}function $f(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function zE(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Nm(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function rp(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function ip(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Bm(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=ip(n),e.suspenseyImages.push(n)),e=xE.bind(e),n.decode().then(e,e))}function CE(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var l=br(a.href),r=n.querySelector(Xi(l));if(r){n=r._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Mi.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=r,cn(r);return}r=n.ownerDocument||n,a=lp(a),(l=st.get(l))&&F0(a,l),r=r.createElement("link"),cn(r);var s=r;s._p=new Promise(function(f,m){s.onload=f,s.onerror=m}),gn(r,"link",a),t.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=Mi.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var oo=0;function OE(e,n){return e.stylesheets&&e.count===0&&so(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&so(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+n);0<e.imgBytes&&oo===0&&(oo=62500*Z3());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&so(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>oo?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function up(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)so(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Mi(){this.count--,up(this)}function xE(){this.imgCount--,up(this)}var Lo=null;function so(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Lo=new Map,n.forEach(DE,e),Lo=null,Mi.call(e))}function DE(e,n){if(!(n.state.loading&4)){var t=Lo.get(e);if(t)var a=t.get(null);else{t=new Map,Lo.set(e,t);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<l.length;r++){var s=l[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(t.set(s.dataset.precedence,s),a=s)}a&&t.set(null,a)}l=n.instance,s=l.getAttribute("data-precedence"),r=t.get(s)||a,r===a&&t.set(null,l),t.set(s,l),this.count++,a=Mi.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),r?r.parentNode.insertBefore(l,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),n.state.loading|=4}}var Er={$$typeof:Ot,Provider:null,Consumer:null,_currentValue:ol,_currentValue2:ol,_threadCount:0};function AE(e,n,t,a,l,r,s,f,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=lc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lc(0),this.hiddenUpdates=lc(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function op(e,n,t,a,l,r,s,f,m,g,_,z){return e=new AE(e,n,t,s,m,g,_,z,f),n=1,r===!0&&(n|=24),r=Un(3,null,null,n),e.current=r,r.stateNode=e,n=b0(),n.refCount++,e.pooledCache=n,n.refCount++,r.memoizedState={element:a,isDehydrated:t,cache:n},T0(r),e}function sp(e){return e?(e=Pl,e):Pl}function cp(e,n,t,a,l,r){l=sp(l),a.context===null?a.context=l:a.pendingContext=l,a=za(n),a.payload={element:t},r=r===void 0?null:r,r!==null&&(a.callback=r),t=Ca(e,a,n),t!==null&&(Hn(t,e,n),si(t,e,n))}function Um(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function eh(e,n){Um(e,n),(e=e.alternate)&&Um(e,n)}function fp(e){if(e.tag===13||e.tag===31){var n=Cl(e,67108864);n!==null&&Hn(n,e,67108864),eh(e,67108864)}}function Hm(e){if(e.tag===13||e.tag===31){var n=In();n=u0(n);var t=Cl(e,n);t!==null&&Hn(t,e,n),eh(e,n)}}var Sr=!0;function RE(e,n,t,a){var l=he.T;he.T=null;var r=Ae.p;try{Ae.p=2,nh(e,n,t,a)}finally{Ae.p=r,he.T=l}}function ME(e,n,t,a){var l=he.T;he.T=null;var r=Ae.p;try{Ae.p=8,nh(e,n,t,a)}finally{Ae.p=r,he.T=l}}function nh(e,n,t,a){if(Sr){var l=kf(a);if(l===null)Ac(e,n,a,Ko,t),jm(e,a);else if(BE(l,e,n,t,a))a.stopPropagation();else if(jm(e,a),n&4&&-1<NE.indexOf(e)){for(;l!==null;){var r=Or(l);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=al(r.pendingLanes);if(s!==0){var f=r;for(f.pendingLanes|=2,f.entangledLanes|=2;s;){var m=1<<31-kn(s);f.entanglements[1]|=m,s&=~m}Ut(r),!(De&6)&&(Uo=Xn()+500,Zi(0))}}break;case 31:case 13:f=Cl(r,2),f!==null&&Hn(f,r,2),us(),eh(r,2)}if(r=kf(a),r===null&&Ac(e,n,a,Ko,t),r===l)break;l=r}l!==null&&a.stopPropagation()}else Ac(e,n,a,null,t)}}function kf(e){return e=c0(e),th(e)}var Ko=null;function th(e){if(Ko=null,e=il(e),e!==null){var n=Hi(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=pv(n),e!==null)return e;e=null}else if(t===31){if(e=gv(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Ko=e,null}function hp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Z2()){case _v:return 2;case zv:return 8;case yo:case X2:return 32;case Cv:return 268435456;default:return 32}default:return 32}}var If=!1,Aa=null,Ra=null,Ma=null,Ni=new Map,Bi=new Map,ya=[],NE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function jm(e,n){switch(e){case"focusin":case"focusout":Aa=null;break;case"dragenter":case"dragleave":Ra=null;break;case"mouseover":case"mouseout":Ma=null;break;case"pointerover":case"pointerout":Ni.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bi.delete(n.pointerId)}}function Jr(e,n,t,a,l,r){return e===null||e.nativeEvent!==r?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:r,targetContainers:[l]},n!==null&&(n=Or(n),n!==null&&fp(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function BE(e,n,t,a,l){switch(n){case"focusin":return Aa=Jr(Aa,e,n,t,a,l),!0;case"dragenter":return Ra=Jr(Ra,e,n,t,a,l),!0;case"mouseover":return Ma=Jr(Ma,e,n,t,a,l),!0;case"pointerover":var r=l.pointerId;return Ni.set(r,Jr(Ni.get(r)||null,e,n,t,a,l)),!0;case"gotpointercapture":return r=l.pointerId,Bi.set(r,Jr(Bi.get(r)||null,e,n,t,a,l)),!0}return!1}function dp(e){var n=il(e.target);if(n!==null){var t=Hi(n);if(t!==null){if(n=t.tag,n===13){if(n=pv(t),n!==null){e.blockedOn=n,cd(e.priority,function(){Hm(t)});return}}else if(n===31){if(n=gv(t),n!==null){e.blockedOn=n,cd(e.priority,function(){Hm(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function co(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=kf(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);Jc=a,t.target.dispatchEvent(a),Jc=null}else return n=Or(t),n!==null&&fp(n),e.blockedOn=t,!1;n.shift()}return!0}function qm(e,n,t){co(e)&&t.delete(n)}function UE(){If=!1,Aa!==null&&co(Aa)&&(Aa=null),Ra!==null&&co(Ra)&&(Ra=null),Ma!==null&&co(Ma)&&(Ma=null),Ni.forEach(qm),Bi.forEach(qm)}function Ku(e,n){e.blockedOn===n&&(e.blockedOn=null,If||(If=!0,ln.unstable_scheduleCallback(ln.unstable_NormalPriority,UE)))}var Gu=null;function Ym(e){Gu!==e&&(Gu=e,ln.unstable_scheduleCallback(ln.unstable_NormalPriority,function(){Gu===e&&(Gu=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],l=e[n+2];if(typeof a!="function"){if(th(a||t)===null)continue;break}var r=Or(t);r!==null&&(e.splice(n,3),n-=3,mf(r,{pending:!0,data:l,method:t.method,action:a},a,l))}}))}function Tr(e){function n(m){return Ku(m,e)}Aa!==null&&Ku(Aa,e),Ra!==null&&Ku(Ra,e),Ma!==null&&Ku(Ma,e),Ni.forEach(n),Bi.forEach(n);for(var t=0;t<ya.length;t++){var a=ya[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ya.length&&(t=ya[0],t.blockedOn===null);)dp(t),t.blockedOn===null&&ya.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var l=t[a],r=t[a+1],s=l[qn]||null;if(typeof r=="function")s||Ym(t);else if(s){var f=null;if(r&&r.hasAttribute("formAction")){if(l=r,s=r[qn]||null)f=s.formAction;else if(th(l)!==null)continue}else f=s.action;typeof f=="function"?t[a+1]=f:(t.splice(a,3),a-=3),Ym(t)}}}function mp(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ah(e){this._internalRoot=e}cs.prototype.render=ah.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(Y(409));var t=n.current,a=In();cp(t,a,e,n,null,null)};cs.prototype.unmount=ah.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;cp(e.current,2,null,e,null,null),us(),n[Cr]=null}};function cs(e){this._internalRoot=e}cs.prototype.unstable_scheduleHydration=function(e){if(e){var n=Mv();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ya.length&&n!==0&&n<ya[t].priority;t++);ya.splice(t,0,e),t===0&&dp(e)}};var Lm=vv.version;if(Lm!=="19.3.1")throw Error(Y(527,Lm,"19.3.1"));Ae.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(Y(188)):(e=Object.keys(e).join(","),Error(Y(268,e)));return e=B2(n),e=e!==null?bv(e):null,e=e===null?null:e.stateNode,e};var HE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:he,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qu.isDisabled&&Qu.supportsFiber)try{ji=Qu.inject(HE),$n=Qu}catch{}}Vo.createRoot=function(e,n){if(!yv(e))throw Error(Y(299));var t=!1,a="",l=Iy,r=Py,s=Jy;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),n=op(e,1,!1,null,null,t,a,null,l,r,s,mp),e[Cr]=n.current,k0(e),new ah(n)};Vo.hydrateRoot=function(e,n,t){if(!yv(e))throw Error(Y(299));var a=!1,l="",r=Iy,s=Py,f=Jy,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),n=op(e,1,!0,n,t??null,a,l,m,r,s,f,mp),n.context=sp(null),t=n.current,a=In(),a=u0(a),l=za(a),l.callback=null,Ca(t,l,a),t=a,n.current.lanes=t,Yi(n,t),Ut(n),e[Cr]=n.current,k0(e),new cs(n)};Vo.version="19.3.1";function vp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vp)}catch(e){console.error(e)}}vp(),sv.exports=Vo;var jE=sv.exports;const qE={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},YE="--accent",LE=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function KE(e){return typeof e=="string"&&LE.test(e.trim())}function GE(e,n){var a;const t="documentElement"in n?n.documentElement:n;KE(e.accentColor)&&t.style.setProperty(YE,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const V=(e,n)=>({zh:e,en:n}),QE=[1,2,3],VE=["mainProduct","service","thirdParty"],ZE=[2,3,4,5],XE=[1,2,3,4,5],$E=[1,2,3,4,5],kE=["q1","q2","q3","q4","y2","y3","y4","y5"],Km={mainProduct:V("主產品","Main product"),service:V("服務","Service"),thirdParty:V("第三方產品","Third-party product")},IE=[-.5,.5],PE=[0,.6],Ui=[0,1],JE=[0,1e6],yp=[0,1e6],Gm=[0,1e8],FE=[0,1e5],WE=1,eS=10,nS=[1,50],tS=0,aS=.5,lS=.1,pp={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},gp={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},rS=["E","F","G","H"],iS=["I","J","K","L","M"],uS=["H","I","J","K","L"],oS=["H","I","J","K","L","M","N","O"],Vu={q1:V("第 1 年 Q1","Y1 Q1"),q2:V("第 1 年 Q2","Y1 Q2"),q3:V("第 1 年 Q3","Y1 Q3"),q4:V("第 1 年 Q4","Y1 Q4"),y2:V("第 2 年","Year 2"),y3:V("第 3 年","Year 3"),y4:V("第 4 年","Year 4"),y5:V("第 5 年","Year 5")},sS={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function cS(e){const n=sS[e.id];return n===void 0?e:{...e,anchor:n}}const dl=()=>({id:"range01",level:"error",message:V("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),fS=()=>({id:"priceChangeRange",level:"error",message:V("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),hS=()=>({id:"termInteger",level:"error",message:V("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),dS=e=>({id:"renewalVsPrice",level:"warning",message:V("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${aS} && plan[${JSON.stringify(e)}] > ${lS}`}),mS=e=>({id:"marginJump",level:"warning",message:V("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),gi={source:"待補來源",asOf:"unverified"},vS=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...gi},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...gi},{segment:"消費硬體回購",range:[.15,.4],...gi}],yS=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...gi}]},pS=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...gi}],wr=e=>V(`收入流 ${e}`,`Stream ${e}`),gS=(e,n)=>V(`收入流 ${e}：${Km[n].zh}`,`Stream ${e}: ${Km[n].en}`);function bS(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:V(`${wr(e).zh}名稱`,`${wr(e).en} name`),question:V("這條收入流叫什麼名字？","What is this revenue stream called?"),why:V("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${pp[e].name}`,repeat:"stream"}}function ES(e,n,t){const a=`product.stream.${e}.element.${n}`,l=gS(e,n),r={id:`${a}.price`,session:1,unit:"currency",label:V(`${l.zh}單價`,`${l.en} price`),question:V("一份合約賣多少錢？","What does one contract sell for?"),why:V("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:JE,leverage:"high",source:`T1!D${t}`,repeat:"element"},s=ZE.map((z,b)=>({id:`${a}.priceChange.${z}`,session:1,unit:"percent",label:V(`${l.zh} 第 ${z} 年調價`,`${l.en} price change, year ${z}`),question:V(`第 ${z} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${z}, up or down?`),why:V("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:IE,...z===2?{benchmarks:pS()}:{},sanityRules:[fS()],leverage:"low",source:`T1!${rS[b]}${t}`,repeat:"year"})),f=XE.map((z,b)=>{const T=`${a}.grossMargin.${z}`,H=z>1?`${a}.grossMargin.${z-1}`:void 0;return{id:T,session:1,unit:"percent",label:V(`${l.zh} 第 ${z} 年毛利率`,`${l.en} gross margin, year ${z}`),question:V(`第 ${z} 年，每賣 100 元能留下幾元毛利？`,`In year ${z}, of every 100 you sell, how much is gross profit?`),why:V("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:Ui,...z===1?{benchmarks:yS(n)}:{},sanityRules:H===void 0?[dl()]:[dl(),mS(H)],leverage:"high",source:`T1!${iS[b]}${t}`,repeat:"year"}}),m=(z,b,T,H,q,P)=>({id:`${a}.${z}`,session:1,unit:"percent",label:V(`${l.zh} ${T}`,`${l.en} ${H}`),question:q,why:P,affects:["revenue","grossProfit"],default:0,validRange:Ui,sanityRules:[dl()],leverage:"medium",source:`T1!${b}${t}`,repeat:"element"}),g={id:`${a}.contractTerm`,session:1,unit:"months",label:V(`${l.zh} 合約期`,`${l.en} contract term`),question:V("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:V("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:WE,validRange:[1,60],sanityRules:[hS()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function _(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",V("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),V("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",V("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),V("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",V("門市賣你的產品，抽多少比例？","What share does a store take?"),V("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[r,...s,...f,g,..._()]}function SS(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:V(`${wr(e).zh} 回購率`,`${wr(e).en} renewal rate`),question:V("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:V("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:tS,validRange:Ui,benchmarks:vS(),sanityRules:[dl(),dS(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function TS(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:V(`${wr(e).zh} 流失率`,`${wr(e).en} churn rate`),question:V("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:V("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:PE,sanityRules:[dl()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function wS(e){const n=pp[e];return[bS(e),...VE.flatMap(t=>ES(e,t,n.elements[t])),SS(e,n.elements.mainProduct),TS(e)]}function _S(){const e={id:"product.capex.method",session:1,unit:"enum",label:V("資本支出算法","Capex method"),question:V("資本支出要系統算，還是你自己填？","Should the system work out capex, or do you enter it?"),why:V("選 N：系統用營收百分比算，但不會低於下面的地板值。選 Y：你自己填每年的金額。","Choose N: the system uses a percent of revenue and never goes below the floor below. Choose Y: you type each year yourself."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:V("資本支出最低金額","Capex floor"),question:V("不管有沒有賺錢，一年至少要花多少資本支出？","However much you earn, what is the least you will spend on capex in a year?"),why:V("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Gm,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:V("資本支出佔營收比例","Capex share of revenue"),question:V("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:V("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:Ui,sanityRules:[dl()],leverage:"low",source:"T1!F36"},a=$E.map((l,r)=>({id:`product.capex.manual.${l}`,session:1,unit:"currency",label:V(`第 ${l} 年資本支出（自己填）`,`Capex you enter, year ${l}`),question:V(`第 ${l} 年你打算花多少資本支出？`,`How much capex do you plan to spend in year ${l}?`),why:V("只有上面的算法選成 Y 時，才會用到這個數字。","This number is used only when the method above is set to Y."),affects:["cashflow","valuation"],default:0,validRange:Gm,leverage:"low",source:`T1!${uS[r]}37`,repeat:"year"}));return[e,n,t,...a]}function zS(e,n,t){const a=gp[e],l=`product.${e}.role.${n}`,r=V(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),s={id:`${l}.name`,session:1,unit:"text",label:V(`${r.zh}名稱`,`${r.en} name`),question:V("這個職位叫什麼名字？","What is this role called?"),why:V("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},f={id:`${l}.salary`,session:1,unit:"currencyPerMonth",label:V(`${r.zh}月薪`,`${r.en} monthly salary`),question:V("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:V("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:yp,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${l}.pctOfRevenue`,session:1,unit:"percent",label:V(`${r.zh}薪資佔營收比例`,`${r.en} salary share of revenue`),question:V("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:V("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Ui,sanityRules:[dl()],leverage:"low",source:`T1!F${t}`,repeat:"role"},g={id:`${l}.manualFlag`,session:1,unit:"enum",label:V(`${r.zh}人數自己填`,`${r.en} manual headcount`),question:V("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:V("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},_=kE.map((z,b)=>({id:`${l}.headcount.${z}`,session:1,unit:"count",label:V(`${r.zh}人數（${Vu[z].zh}）`,`${r.en} headcount (${Vu[z].en})`),question:V(`${Vu[z].zh}這一期的起始人數是多少？`,`How many people do you start ${Vu[z].en} with?`),why:V("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:FE,leverage:"low",source:`T1!${oS[b]}${t}`,repeat:"period"}));return[s,f,m,g,..._]}function Qm(e){const n=gp[e],t=[{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:V(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:V("主管每一個月要付多少錢？","What does a manager cost per month?"),why:V("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:yp,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:V(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:V("一個主管最多帶多少人？","How many people can one manager lead?"),why:V("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:eS,validRange:nS,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(l,r)=>zS(e,r+1,n.roleFirstRow+r)).flat();return[...t,...a]}const CS=[...QE.flatMap(wS),..._S(),...Qm("dev"),...Qm("support")].map(cS),lh=["q1","q2","q3","q4","y2","y3","y4","y5"],OS={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},bp={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},rh={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},ih={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},xS={1:0,2:25,3:50},zt={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},DS={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function AS(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,l=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,r=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${l} > 0 && ${a} > 3 * ${l} && ${r} === value`}}const RS={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},uh=[0,1e4],MS=[0,1e3],Ep=[0,1e6],NS=[0,1e5],Vm=[0,1e8],BS=[1,100],US=[0,1],HS=10,jS=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],qS=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:jS},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],YS="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function LS(){const e=[];for(const n of[1,2,3])for(const t of qS)for(const a of lh){const l=t.id==="direct.local.unitsPerHC",r=[zt];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&r.push(DS),l&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&r.push(AS(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${rh[a]}）`,en:`${t.labelEn} (${ih[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?uh:MS,benchmarks:t.benchmarks,sanityRules:r,leverage:t.leverage,source:`T2!${OS[a]}${t.row+xS[n]}`,repeat:YS})}return e}const KS=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],Sp="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function GS(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:Sp}}function QS(){const e=[];for(const n of KS){const t=GS();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:Ep,sanityRules:[zt],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:HS,validRange:BS,sanityRules:[zt],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of lh)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${rh[a]}）`,en:`${n.roleEn} headcount (${ih[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:uh,sanityRules:[zt],source:`T2!${bp[a]}${n.row}`,repeat:Sp})}return e}const VS=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],ZS={1:"K",2:"L",3:"M",4:"N",5:"O"};function XS(){const e=[];for(const n of VS){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:Ep,sanityRules:[zt],source:`T2!D${n.row}`});for(const t of lh)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${rh[t]}）`,en:`${n.roleEn} headcount (${ih[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:uh,sanityRules:[zt],source:`T2!${bp[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Vm,sanityRules:[zt],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:US,sanityRules:[zt,RS],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Vm,sanityRules:[zt],source:`T2!${ZS[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:NS,sanityRules:[zt],source:"T2!D117"}),e}const $S=[...LS(),...QS(),...XS()],_r=[0,1],Tl=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),kS="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",IS=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:kS}),PS=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:_r,sanityRules:[Tl()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:_r,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[Tl(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],JS=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],FS=JS.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:_r,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[Tl(),IS()],leverage:"high",source:`T3!${e.cell}`})),Tp=[1,2,3,4,5],wp=["D","E","F","G","H"],WS=Tp.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:_r,sanityRules:[Tl()],leverage:"low",source:`T3!${wp[n]}18`,repeat:"y=1..5"})),e5=Tp.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:_r,sanityRules:[Tl(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${wp[n]}19`,repeat:"y=1..5"})),n5=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:_r,sanityRules:[Tl()],leverage:"high",source:"T3!D13"},...FS,...WS,...e5],oh=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],t5=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],fs=[];oh.forEach((e,n)=>{const{row:t,title:a}=e,l=n+1;fs.push({id:`hq.role.${l}.name`,session:3,unit:"text",label:{zh:`總部職位 ${l} 名稱`,en:`HQ role ${l} name`},question:{zh:`總部第 ${l} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${l} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});oh.forEach(({row:e},n)=>{const t=n+1;fs.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});oh.forEach(({row:e},n)=>{const t=n+1;t5.forEach(a=>{fs.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const a5=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[Tl()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],l5=[...PS,...n5,...fs,...a5],_p=[...CS,...$S,...l5];function r5(e){return _p.filter(n=>n.session===e)}var zp={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(Fh,function(){var t=function(i,u){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,c){o.__proto__=c}||function(o,c){for(var h in c)Object.prototype.hasOwnProperty.call(c,h)&&(o[h]=c[h])},t(i,u)};function a(i,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");t(i,u);function o(){this.constructor=i}i.prototype=u===null?Object.create(u):(o.prototype=u.prototype,new o)}var l=function(){return l=Object.assign||function(u){for(var o,c=1,h=arguments.length;c<h;c++){o=arguments[c];for(var d in o)Object.prototype.hasOwnProperty.call(o,d)&&(u[d]=o[d])}return u},l.apply(this,arguments)};function r(i,u,o){for(var c=0,h=u.length,d;c<h;c++)(d||!(c in u))&&(d||(d=Array.prototype.slice.call(u,0,c)),d[c]=u[c]);return i.concat(d||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var s=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:Fh,f=Object.keys,m=Array.isArray;typeof Promise<"u"&&!s.Promise&&(s.Promise=Promise);function g(i,u){return typeof u!="object"||f(u).forEach(function(o){i[o]=u[o]}),i}var _=Object.getPrototypeOf,z={}.hasOwnProperty;function b(i,u){return z.call(i,u)}function T(i,u){typeof u=="function"&&(u=u(_(i))),(typeof Reflect>"u"?f:Reflect.ownKeys)(u).forEach(function(o){q(i,o,u[o])})}var H=Object.defineProperty;function q(i,u,o,c){H(i,u,g(o&&b(o,"get")&&typeof o.get=="function"?{get:o.get,set:o.set,configurable:!0}:{value:o,configurable:!0,writable:!0},c))}function P(i){return{from:function(u){return i.prototype=Object.create(u.prototype),q(i.prototype,"constructor",i),{extend:T.bind(null,i.prototype)}}}}var w=Object.getOwnPropertyDescriptor;function E(i,u){var o=w(i,u),c;return o||(c=_(i))&&E(c,u)}var C=[].slice;function M(i,u,o){return C.call(i,u,o)}function X(i,u){return u(i)}function se(i){if(!i)throw new Error("Assertion Failed")}function F(i){s.setImmediate?setImmediate(i):setTimeout(i,0)}function ae(i,u){return i.reduce(function(o,c,h){var d=u(c,h);return d&&(o[d[0]]=d[1]),o},{})}function ge(i,u){if(typeof u=="string"&&b(i,u))return i[u];if(!u)return i;if(typeof u!="string"){for(var o=[],c=0,h=u.length;c<h;++c){var d=ge(i,u[c]);o.push(d)}return o}var v=u.indexOf(".");if(v!==-1){var y=i[u.substr(0,v)];return y==null?void 0:ge(y,u.substr(v+1))}}function ue(i,u,o){if(!(!i||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(i)))if(typeof u!="string"&&"length"in u){se(typeof o!="string"&&"length"in o);for(var c=0,h=u.length;c<h;++c)ue(i,u[c],o[c])}else{var d=u.indexOf(".");if(d!==-1){var v=u.substr(0,d),y=u.substr(d+1);if(y==="")o===void 0?m(i)&&!isNaN(parseInt(v))?i.splice(v,1):delete i[v]:i[v]=o;else{var p=i[v];if(!p||!b(i,v)){if(o===void 0)return;p=i[v]={}}ue(p,y,o)}}else o===void 0?m(i)&&!isNaN(parseInt(u))?i.splice(u,1):delete i[u]:i[u]=o}}function En(i,u){typeof u=="string"?ue(i,u,void 0):"length"in u&&[].map.call(u,function(o){ue(i,o,void 0)})}function Rn(i){var u={};for(var o in i)b(i,o)&&(u[o]=i[o]);return u}var Ga=[].concat;function gt(i){return Ga.apply([],i)}var ea="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(gt([8,16,32,64].map(function(i){return["Int","Uint","Float"].map(function(u){return u+i+"Array"})}))).filter(function(i){return s[i]}),J=new Set(ea.map(function(i){return s[i]}));function ve(i){var u={};for(var o in i)if(b(i,o)){var c=i[o];u[o]=!c||typeof c!="object"||J.has(c.constructor)?c:ve(c)}return u}var ce=null;function Oe(i){ce=new WeakMap;var u=Me(i);return ce=null,u}function Me(i){if(!i||typeof i!="object")return i;var u=ce.get(i);if(u)return u;if(m(i)){u=[],ce.set(i,u);for(var o=0,c=i.length;o<c;++o)u.push(Me(i[o]))}else if(J.has(i.constructor))u=i;else{var h=_(i);u=h===Object.prototype?{}:Object.create(h),ce.set(i,u);for(var d in i)b(i,d)&&(u[d]=Me(i[d]))}return u}var na={}.toString;function bt(i){return na.call(i).slice(8,-1)}var ye=typeof Symbol<"u"?Symbol.iterator:"@@iterator",xe=typeof ye=="symbol"?function(i){var u;return i!=null&&(u=i[ye])&&u.apply(i)}:function(){return null};function rn(i,u){var o=i.indexOf(u);return o>=0&&i.splice(o,1),o>=0}var Fn={};function Yn(i){var u,o,c,h;if(arguments.length===1){if(m(i))return i.slice();if(this===Fn&&typeof i=="string")return[i];if(h=xe(i)){for(o=[];c=h.next(),!c.done;)o.push(c.value);return o}if(i==null)return[i];if(u=i.length,typeof u=="number"){for(o=new Array(u);u--;)o[u]=i[u];return o}return[i]}for(u=arguments.length,o=new Array(u);u--;)o[u]=arguments[u];return o}var Qa=typeof Symbol<"u"?function(i){return i[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},ki=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Ii=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],ds=ki.concat(Ii),Np={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function xl(i,u){this.name=i,this.message=u}P(xl).from(Error).extend({toString:function(){return this.name+": "+this.message}});function ch(i,u){return i+". Errors: "+Object.keys(u).map(function(o){return u[o].toString()}).filter(function(o,c,h){return h.indexOf(o)===c}).join(`
`)}function Pi(i,u,o,c){this.failures=u,this.failedKeys=c,this.successCount=o,this.message=ch(i,u)}P(Pi).from(xl);function Dl(i,u){this.name="BulkError",this.failures=Object.keys(u).map(function(o){return u[o]}),this.failuresByPos=u,this.message=ch(i,this.failures)}P(Dl).from(xl);var ms=ds.reduce(function(i,u){return i[u]=u+"Error",i},{}),Bp=xl,oe=ds.reduce(function(i,u){var o=u+"Error";function c(h,d){this.name=o,h?typeof h=="string"?(this.message="".concat(h).concat(d?`
 `+d:""),this.inner=d||null):typeof h=="object"&&(this.message="".concat(h.name," ").concat(h.message),this.inner=h):(this.message=Np[u]||o,this.inner=null)}return P(c).from(Bp),i[u]=c,i},{});oe.Syntax=SyntaxError,oe.Type=TypeError,oe.Range=RangeError;var fh=Ii.reduce(function(i,u){return i[u+"Error"]=oe[u],i},{});function Up(i,u){if(!i||i instanceof xl||i instanceof TypeError||i instanceof SyntaxError||!i.name||!fh[i.name])return i;var o=new fh[i.name](u||i.message,i);return"stack"in i&&q(o,"stack",{get:function(){return this.inner.stack}}),o}var Ji=ds.reduce(function(i,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(i[u+"Error"]=oe[u]),i},{});Ji.ModifyError=Pi,Ji.DexieError=xl,Ji.BulkError=Dl;function He(){}function Nr(i){return i}function Hp(i,u){return i==null||i===Nr?u:function(o){return u(i(o))}}function Va(i,u){return function(){i.apply(this,arguments),u.apply(this,arguments)}}function jp(i,u){return i===He?u:function(){var o=i.apply(this,arguments);o!==void 0&&(arguments[0]=o);var c=this.onsuccess,h=this.onerror;this.onsuccess=null,this.onerror=null;var d=u.apply(this,arguments);return c&&(this.onsuccess=this.onsuccess?Va(c,this.onsuccess):c),h&&(this.onerror=this.onerror?Va(h,this.onerror):h),d!==void 0?d:o}}function qp(i,u){return i===He?u:function(){i.apply(this,arguments);var o=this.onsuccess,c=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),o&&(this.onsuccess=this.onsuccess?Va(o,this.onsuccess):o),c&&(this.onerror=this.onerror?Va(c,this.onerror):c)}}function Yp(i,u){return i===He?u:function(){var o=i.apply(this,arguments),c=arguments[0];g(c,o);var h=this.onsuccess,d=this.onerror;this.onsuccess=null,this.onerror=null;var v=u.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?Va(h,this.onsuccess):h),d&&(this.onerror=this.onerror?Va(d,this.onerror):d),o===void 0?v===void 0?void 0:v:g(o,v)}}function Lp(i,u){return i===He?u:function(){return u.apply(this,arguments)===!1?!1:i.apply(this,arguments)}}function vs(i,u){return i===He?u:function(){var o=i.apply(this,arguments);if(o&&typeof o.then=="function"){for(var c=this,h=arguments.length,d=new Array(h);h--;)d[h]=arguments[h];return o.then(function(){return u.apply(c,d)})}return u.apply(this,arguments)}}var Et=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function hh(i,u){Et=i}var Br={},dh=100,ys=typeof Promise>"u"?[]:function(){var i=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[i,_(i),i];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,_(u),i]}(),mh=ys[0],vh=ys[1],Kp=ys[2],Gp=vh&&vh.then,Za=mh&&mh.constructor,ps=!!Kp;function Qp(){queueMicrotask(Zp)}var Ur=function(i,u){Hr.push([i,u]),Fi&&(Qp(),Fi=!1)},gs=!0,Fi=!0,Xa=[],Wi=[],bs=Nr,Ht={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:He,pgp:!1,env:{},finalize:He},le=Ht,Hr=[],$a=0,eu=[];function I(i){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=le;if(typeof i!="function"){if(i!==Br)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Ss(this,this._value);return}this._state=null,this._value=null,++u.ref,ph(this,i)}var Es={get:function(){var i=le,u=lu;function o(c,h){var d=this,v=!i.global&&(i!==le||u!==lu),y=v&&!aa(),p=new I(function(S,x){Ts(d,new yh(Eh(c,i,v,y),Eh(h,i,v,y),S,x,i))});return this._consoleTask&&(p._consoleTask=this._consoleTask),p}return o.prototype=Br,o},set:function(i){q(this,"then",i&&i.prototype===Br?Es:{get:function(){return i},set:Es.set})}};T(I.prototype,{then:Es,_then:function(i,u){Ts(this,new yh(null,null,i,u,le))},catch:function(i){if(arguments.length===1)return this.then(null,i);var u=arguments[0],o=arguments[1];return typeof u=="function"?this.then(null,function(c){return c instanceof u?o(c):nu(c)}):this.then(null,function(c){return c&&c.name===u?o(c):nu(c)})},finally:function(i){return this.then(function(u){return I.resolve(i()).then(function(){return u})},function(u){return I.resolve(i()).then(function(){return nu(u)})})},timeout:function(i,u){var o=this;return i<1/0?new I(function(c,h){var d=setTimeout(function(){return h(new oe.Timeout(u))},i);o.then(c,h).finally(clearTimeout.bind(null,d))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&q(I.prototype,Symbol.toStringTag,"Dexie.Promise"),Ht.env=bh();function yh(i,u,o,c,h){this.onFulfilled=typeof i=="function"?i:null,this.onRejected=typeof u=="function"?u:null,this.resolve=o,this.reject=c,this.psd=h}T(I,{all:function(){var i=Yn.apply(null,arguments).map(ru);return new I(function(u,o){i.length===0&&u([]);var c=i.length;i.forEach(function(h,d){return I.resolve(h).then(function(v){i[d]=v,--c||u(i)},o)})})},resolve:function(i){if(i instanceof I)return i;if(i&&typeof i.then=="function")return new I(function(o,c){i.then(o,c)});var u=new I(Br,!0,i);return u},reject:nu,race:function(){var i=Yn.apply(null,arguments).map(ru);return new I(function(u,o){i.map(function(c){return I.resolve(c).then(u,o)})})},PSD:{get:function(){return le},set:function(i){return le=i}},totalEchoes:{get:function(){return lu}},newPSD:ta,usePSD:ka,scheduler:{get:function(){return Ur},set:function(i){Ur=i}},rejectionMapper:{get:function(){return bs},set:function(i){bs=i}},follow:function(i,u){return new I(function(o,c){return ta(function(h,d){var v=le;v.unhandleds=[],v.onunhandled=d,v.finalize=Va(function(){var y=this;Xp(function(){y.unhandleds.length===0?h():d(y.unhandleds[0])})},v.finalize),i()},u,o,c)})}}),Za&&(Za.allSettled&&q(I,"allSettled",function(){var i=Yn.apply(null,arguments).map(ru);return new I(function(u){i.length===0&&u([]);var o=i.length,c=new Array(o);i.forEach(function(h,d){return I.resolve(h).then(function(v){return c[d]={status:"fulfilled",value:v}},function(v){return c[d]={status:"rejected",reason:v}}).then(function(){return--o||u(c)})})})}),Za.any&&typeof AggregateError<"u"&&q(I,"any",function(){var i=Yn.apply(null,arguments).map(ru);return new I(function(u,o){i.length===0&&o(new AggregateError([]));var c=i.length,h=new Array(c);i.forEach(function(d,v){return I.resolve(d).then(function(y){return u(y)},function(y){h[v]=y,--c||o(new AggregateError(h))})})})}),Za.withResolvers&&(I.withResolvers=Za.withResolvers));function ph(i,u){try{u(function(o){if(i._state===null){if(o===i)throw new TypeError("A promise cannot be resolved with itself.");var c=i._lib&&Al();o&&typeof o.then=="function"?ph(i,function(h,d){o instanceof I?o._then(h,d):o.then(h,d)}):(i._state=!0,i._value=o,gh(i)),c&&Rl()}},Ss.bind(null,i))}catch(o){Ss(i,o)}}function Ss(i,u){if(Wi.push(u),i._state===null){var o=i._lib&&Al();u=bs(u),i._state=!1,i._value=u,$p(i),gh(i),o&&Rl()}}function gh(i){var u=i._listeners;i._listeners=[];for(var o=0,c=u.length;o<c;++o)Ts(i,u[o]);var h=i._PSD;--h.ref||h.finalize(),$a===0&&(++$a,Ur(function(){--$a===0&&ws()},[]))}function Ts(i,u){if(i._state===null){i._listeners.push(u);return}var o=i._state?u.onFulfilled:u.onRejected;if(o===null)return(i._state?u.resolve:u.reject)(i._value);++u.psd.ref,++$a,Ur(Vp,[o,i,u])}function Vp(i,u,o){try{var c,h=u._value;!u._state&&Wi.length&&(Wi=[]),c=Et&&u._consoleTask?u._consoleTask.run(function(){return i(h)}):i(h),!u._state&&Wi.indexOf(h)===-1&&kp(u),o.resolve(c)}catch(d){o.reject(d)}finally{--$a===0&&ws(),--o.psd.ref||o.psd.finalize()}}function Zp(){ka(Ht,function(){Al()&&Rl()})}function Al(){var i=gs;return gs=!1,Fi=!1,i}function Rl(){var i,u,o;do for(;Hr.length>0;)for(i=Hr,Hr=[],o=i.length,u=0;u<o;++u){var c=i[u];c[0].apply(null,c[1])}while(Hr.length>0);gs=!0,Fi=!0}function ws(){var i=Xa;Xa=[],i.forEach(function(c){c._PSD.onunhandled.call(null,c._value,c)});for(var u=eu.slice(0),o=u.length;o;)u[--o]()}function Xp(i){function u(){i(),eu.splice(eu.indexOf(u),1)}eu.push(u),++$a,Ur(function(){--$a===0&&ws()},[])}function $p(i){Xa.some(function(u){return u._value===i._value})||Xa.push(i)}function kp(i){for(var u=Xa.length;u;)if(Xa[--u]._value===i._value){Xa.splice(u,1);return}}function nu(i){return new I(Br,!1,i)}function Ze(i,u){var o=le;return function(){var c=Al(),h=le;try{return la(o,!0),i.apply(this,arguments)}catch(d){u&&u(d)}finally{la(h,!1),c&&Rl()}}}var un={awaits:0,echoes:0,id:0},Ip=0,tu=[],au=0,lu=0,Pp=0;function ta(i,u,o,c){var h=le,d=Object.create(h);d.parent=h,d.ref=0,d.global=!1,d.id=++Pp,Ht.env,d.env=ps?{Promise:I,PromiseProp:{value:I,configurable:!0,writable:!0},all:I.all,race:I.race,allSettled:I.allSettled,any:I.any,resolve:I.resolve,reject:I.reject}:{},u&&g(d,u),++h.ref,d.finalize=function(){--this.parent.ref||this.parent.finalize()};var v=ka(d,i,o,c);return d.ref===0&&d.finalize(),v}function Ml(){return un.id||(un.id=++Ip),++un.awaits,un.echoes+=dh,un.id}function aa(){return un.awaits?(--un.awaits===0&&(un.id=0),un.echoes=un.awaits*dh,!0):!1}(""+Gp).indexOf("[native code]")===-1&&(Ml=aa=He);function ru(i){return un.echoes&&i&&i.constructor===Za?(Ml(),i.then(function(u){return aa(),u},function(u){return aa(),Pe(u)})):i}function Jp(i){++lu,(!un.echoes||--un.echoes===0)&&(un.echoes=un.awaits=un.id=0),tu.push(le),la(i,!0)}function Fp(){var i=tu[tu.length-1];tu.pop(),la(i,!1)}function la(i,u){var o=le;if((u?un.echoes&&(!au++||i!==le):au&&(!--au||i!==le))&&queueMicrotask(u?Jp.bind(null,i):Fp),i!==le&&(le=i,o===Ht&&(Ht.env=bh()),ps)){var c=Ht.env.Promise,h=i.env;(o.global||i.global)&&(Object.defineProperty(s,"Promise",h.PromiseProp),c.all=h.all,c.race=h.race,c.resolve=h.resolve,c.reject=h.reject,h.allSettled&&(c.allSettled=h.allSettled),h.any&&(c.any=h.any))}}function bh(){var i=s.Promise;return ps?{Promise:i,PromiseProp:Object.getOwnPropertyDescriptor(s,"Promise"),all:i.all,race:i.race,allSettled:i.allSettled,any:i.any,resolve:i.resolve,reject:i.reject}:{}}function ka(i,u,o,c,h){var d=le;try{return la(i,!0),u(o,c,h)}finally{la(d,!1)}}function Eh(i,u,o,c){return typeof i!="function"?i:function(){var h=le;o&&Ml(),la(u,!0);try{return i.apply(this,arguments)}finally{la(h,!1),c&&queueMicrotask(aa)}}}function _s(i){Promise===Za&&un.echoes===0?au===0?i():enqueueNativeMicroTask(i):setTimeout(i,0)}var Pe=I.reject;function zs(i,u,o,c){if(!i.idbdb||!i._state.openComplete&&!le.letThrough&&!i._vip){if(i._state.openComplete)return Pe(new oe.DatabaseClosed(i._state.dbOpenError));if(!i._state.isBeingOpened){if(!i._state.autoOpen)return Pe(new oe.DatabaseClosed);i.open().catch(He)}return i._state.dbReadyPromise.then(function(){return zs(i,u,o,c)})}else{var h=i._createTransaction(u,o,i._dbSchema);try{h.create(),i._state.PR1398_maxLoop=3}catch(d){return d.name===ms.InvalidState&&i.isOpen()&&--i._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),i.close({disableAutoOpen:!1}),i.open().then(function(){return zs(i,u,o,c)})):Pe(d)}return h._promise(u,function(d,v){return ta(function(){return le.trans=h,c(d,v,h)})}).then(function(d){if(u==="readwrite")try{h.idbtrans.commit()}catch{}return u==="readonly"?d:h._completion.then(function(){return d})})}}var Sh="4.4.7",Ia="￿",Cs=-1/0,jt="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",Th="String expected.",wh=1e3,iu="__dbnames",Os="readonly",xs="readwrite";function Pa(i,u){return i?u?function(){return i.apply(this,arguments)&&u.apply(this,arguments)}:i:u}var _h={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function uu(i){return typeof i=="string"&&!/\./.test(i)?function(u){return u[i]===void 0&&i in u&&(u=Oe(u),delete u[i]),u}:function(u){return u}}function zh(){throw oe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function ze(i,u){try{var o=Ch(i),c=Ch(u);if(o!==c)return o==="Array"?1:c==="Array"?-1:o==="binary"?1:c==="binary"?-1:o==="string"?1:c==="string"?-1:o==="Date"?1:c!=="Date"?NaN:-1;switch(o){case"number":case"Date":case"string":return i>u?1:i<u?-1:0;case"binary":return eg(Oh(i),Oh(u));case"Array":return Wp(i,u)}}catch{}return NaN}function Wp(i,u){for(var o=i.length,c=u.length,h=o<c?o:c,d=0;d<h;++d){var v=ze(i[d],u[d]);if(v!==0)return v}return o===c?0:o<c?-1:1}function eg(i,u){for(var o=i.length,c=u.length,h=o<c?o:c,d=0;d<h;++d)if(i[d]!==u[d])return i[d]<u[d]?-1:1;return o===c?0:o<c?-1:1}function Ch(i){var u=typeof i;if(u!=="object")return u;if(ArrayBuffer.isView(i))return"binary";var o=bt(i);return o==="ArrayBuffer"?"binary":o}function Oh(i){return i instanceof Uint8Array?i:ArrayBuffer.isView(i)?new Uint8Array(i.buffer,i.byteOffset,i.byteLength):new Uint8Array(i)}function ou(i,u,o){var c=i.schema.yProps;return c?(u&&o.numFailures>0&&(u=u.filter(function(h,d){return!o.failures[d]})),Promise.all(c.map(function(h){var d=h.updatesTable;return u?i.db.table(d).where("k").anyOf(u).delete():i.db.table(d).clear()})).then(function(){return o})):o}var jr=function(){function i(u){this["@@propmod"]=u}return i.prototype.execute=function(u){var o,c=this["@@propmod"];if(c.add!==void 0){var h=c.add;if(m(h))return r(r([],m(u)?u:[],!0),h).sort();if(typeof h=="number")return(Number(u)||0)+h;if(typeof h=="bigint")try{return BigInt(u)+h}catch{return BigInt(0)+h}throw new TypeError("Invalid term ".concat(h))}if(c.remove!==void 0){var d=c.remove;if(m(d))return m(u)?u.filter(function(y){return!d.includes(y)}).sort():[];if(typeof d=="number")return Number(u)-d;if(typeof d=="bigint")try{return BigInt(u)-d}catch{return BigInt(0)-d}throw new TypeError("Invalid subtrahend ".concat(d))}var v=(o=c.replacePrefix)===null||o===void 0?void 0:o[0];return v&&typeof u=="string"&&u.startsWith(v)?c.replacePrefix[1]+u.substring(v.length):u},i}();function xh(i,u){for(var o=f(u),c=o.length,h=!1,d=0;d<c;++d){var v=o[d],y=u[v],p=ge(i,v);y instanceof jr?(ue(i,v,y.execute(p)),h=!0):p!==y&&(ue(i,v,y),h=!0)}return h}var Dh=function(){function i(){}return i.prototype._trans=function(u,o,c){var h=this._tx||le.trans,d=this.name,v=Et&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function y(x,R,N){if(!N.schema[d])throw new oe.NotFound("Table "+d+" not part of transaction");return o(N.idbtrans,N)}var p=Al();try{var S=h&&h.db._novip===this.db._novip?h===le.trans?h._promise(u,y,c):ta(function(){return h._promise(u,y,c)},{trans:h,transless:le.transless||le}):zs(this.db,u,[this.name],y);return v&&(S._consoleTask=v,S=S.catch(function(x){return console.trace(x),Pe(x)})),S}finally{p&&Rl()}},i.prototype.get=function(u,o){var c=this;return u&&u.constructor===Object?this.where(u).first(o):u==null?Pe(new oe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(h){return c.core.get({trans:h,key:u}).then(function(d){return c.hook.reading.fire(d)})}).then(o)},i.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(m(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var o=f(u);if(o.length===1)return this.where(o[0]).equals(u[o[0]]);var c=this.schema.indexes.concat(this.schema.primKey).filter(function(x){if(x.compound&&o.every(function(N){return x.keyPath.indexOf(N)>=0})){for(var R=0;R<o.length;++R)if(o.indexOf(x.keyPath[R])===-1)return!1;return!0}return!1}).sort(function(x,R){return x.keyPath.length-R.keyPath.length})[0];if(c&&this.db._maxKey!==Ia){var h=c.keyPath.slice(0,o.length);return this.where(h).equals(h.map(function(x){return u[x]}))}!c&&Et&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(o.join("+"),"]"));var d=this.schema.idxByName;function v(x,R){return ze(x,R)===0}var y=o.reduce(function(x,R){var N=x[0],K=x[1],D=d[R],A=u[R];return[N||D,N||!D?Pa(K,D&&D.multi?function(U){var B=ge(U,R);return m(B)&&B.some(function(Q){return v(A,Q)})}:function(U){return v(A,ge(U,R))}):K]},[null,null]),p=y[0],S=y[1];return p?this.where(p.name).equals(u[p.keyPath]).filter(S):c?this.filter(S):this.where(o).equals("")},i.prototype.filter=function(u){return this.toCollection().and(u)},i.prototype.count=function(u){return this.toCollection().count(u)},i.prototype.offset=function(u){return this.toCollection().offset(u)},i.prototype.limit=function(u){return this.toCollection().limit(u)},i.prototype.each=function(u){return this.toCollection().each(u)},i.prototype.toArray=function(u){return this.toCollection().toArray(u)},i.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},i.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,m(u)?"[".concat(u.join("+"),"]"):u))},i.prototype.reverse=function(){return this.toCollection().reverse()},i.prototype.mapToClass=function(u){var o=this,c=o.db,h=o.name;this.schema.mappedClass=u,u.prototype instanceof zh&&(u=function(p){a(S,p);function S(){return p!==null&&p.apply(this,arguments)||this}return Object.defineProperty(S.prototype,"db",{get:function(){return c},enumerable:!1,configurable:!0}),S.prototype.table=function(){return h},S}(u));for(var d=new Set,v=u.prototype;v;v=_(v))Object.getOwnPropertyNames(v).forEach(function(p){return d.add(p)});var y=function(p){if(!p)return p;var S=Object.create(u.prototype);for(var x in p)if(!d.has(x))try{S[x]=p[x]}catch{}return S};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=y,this.hook("reading",y),u},i.prototype.defineClass=function(){function u(o){g(this,o)}return this.mapToClass(u)},i.prototype.add=function(u,o){var c=this,h=this.schema.primKey,d=h.auto,v=h.keyPath,y=u;return v&&d&&(y=uu(v)(u)),this._trans("readwrite",function(p){return c.core.mutate({trans:p,type:"add",keys:o!=null?[o]:null,values:[y]})}).then(function(p){return p.numFailures?I.reject(p.failures[0]):p.lastResult}).then(function(p){if(v)try{ue(u,v,p)}catch{}return p})},i.prototype.upsert=function(u,o){var c=this,h=this.schema.primKey.keyPath;return this._trans("readwrite",function(d){return c.core.get({trans:d,key:u}).then(function(v){var y=v??{};return xh(y,o),h&&ue(y,h,u),c.core.mutate({trans:d,type:"put",values:[y],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[o]}}).then(function(p){return p.numFailures?I.reject(p.failures[0]):!!v})})})},i.prototype.update=function(u,o){if(typeof u=="object"&&!m(u)){var c=ge(u,this.schema.primKey.keyPath);return c===void 0?Pe(new oe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(c).modify(o)}else return this.where(":id").equals(u).modify(o)},i.prototype.put=function(u,o){var c=this,h=this.schema.primKey,d=h.auto,v=h.keyPath,y=u;return v&&d&&(y=uu(v)(u)),this._trans("readwrite",function(p){return c.core.mutate({trans:p,type:"put",values:[y],keys:o!=null?[o]:null})}).then(function(p){return p.numFailures?I.reject(p.failures[0]):p.lastResult}).then(function(p){if(v)try{ue(u,v,p)}catch{}return p})},i.prototype.delete=function(u){var o=this;return this._trans("readwrite",function(c){return o.core.mutate({trans:c,type:"delete",keys:[u]}).then(function(h){return ou(o,[u],h)}).then(function(h){return h.numFailures?I.reject(h.failures[0]):void 0})})},i.prototype.clear=function(){var u=this;return this._trans("readwrite",function(o){return u.core.mutate({trans:o,type:"deleteRange",range:_h}).then(function(c){return ou(u,null,c)})}).then(function(o){return o.numFailures?I.reject(o.failures[0]):void 0})},i.prototype.bulkGet=function(u){var o=this;return this._trans("readonly",function(c){return o.core.getMany({keys:u,trans:c}).then(function(h){return h.map(function(d){return o.hook.reading.fire(d)})})})},i.prototype.bulkAdd=function(u,o,c){var h=this,d=Array.isArray(o)?o:void 0;c=c||(d?void 0:o);var v=c?c.allKeys:void 0;return this._trans("readwrite",function(y){var p=h.schema.primKey,S=p.auto,x=p.keyPath;if(x&&d)throw new oe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(d&&d.length!==u.length)throw new oe.InvalidArgument("Arguments objects and keys must have the same length");var R=u.length,N=x&&S?u.map(uu(x)):u;return h.core.mutate({trans:y,type:"add",keys:d,values:N,wantResults:v}).then(function(K){var D=K.numFailures,A=K.results,U=K.lastResult,B=K.failures,Q=v?A:U;if(D===0)return Q;throw new Dl("".concat(h.name,".bulkAdd(): ").concat(D," of ").concat(R," operations failed"),B)})})},i.prototype.bulkPut=function(u,o,c){var h=this,d=Array.isArray(o)?o:void 0;c=c||(d?void 0:o);var v=c?c.allKeys:void 0;return this._trans("readwrite",function(y){var p=h.schema.primKey,S=p.auto,x=p.keyPath;if(x&&d)throw new oe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(d&&d.length!==u.length)throw new oe.InvalidArgument("Arguments objects and keys must have the same length");var R=u.length,N=x&&S?u.map(uu(x)):u;return h.core.mutate({trans:y,type:"put",keys:d,values:N,wantResults:v}).then(function(K){var D=K.numFailures,A=K.results,U=K.lastResult,B=K.failures,Q=v?A:U;if(D===0)return Q;throw new Dl("".concat(h.name,".bulkPut(): ").concat(D," of ").concat(R," operations failed"),B)})})},i.prototype.bulkUpdate=function(u){var o=this,c=u.map(function(v){return v.key}),h=u.map(function(v){return v.changes}),d=[];return this._trans("readwrite",function(v){var y=o.core;return y.getMany({trans:v,keys:c,cache:"clone"}).then(function(p){var S=y.schema.primaryKey,x=S.outbound,R=S.extractKey,N=[],K=[];u.forEach(function(A,U){var B=A.key,Q=A.changes,G=p[U];if(G){for(var j=0,L=Object.keys(Q);j<L.length;j++){var k=L[j];ue(G,k,Q[k])}if(!x&&ze(R(G),B)!==0)throw new oe.Constraint("Cannot update primary key in bulkUpdate()");d.push(U),N.push(B),K.push(G)}});var D=N.length;return y.mutate({trans:v,type:"put",keys:N,values:K,updates:{keys:c,changeSpecs:h}}).then(function(A){var U=A.numFailures,B=A.failures;if(U===0)return D;for(var Q=0,G=Object.keys(B);Q<G.length;Q++){var j=G[Q],L=d[Number(j)];if(L!=null){var k=B[j];delete B[j],B[L]=k}}throw new Dl("".concat(o.name,".bulkUpdate(): ").concat(U," of ").concat(D," operations failed"),B)})})})},i.prototype.bulkDelete=function(u){var o=this,c=u.length;return this._trans("readwrite",function(h){return o.core.mutate({trans:h,type:"delete",keys:u}).then(function(d){return ou(o,u,d)})}).then(function(h){var d=h.numFailures,v=h.lastResult,y=h.failures;if(d===0)return v;throw new Dl("".concat(o.name,".bulkDelete(): ").concat(d," of ").concat(c," operations failed"),y)})},i}();function qr(i){var u={},o=function(y,p){if(p){for(var S=arguments.length,x=new Array(S-1);--S;)x[S-1]=arguments[S];return u[y].subscribe.apply(null,x),i}else if(typeof y=="string")return u[y]};o.addEventType=d;for(var c=1,h=arguments.length;c<h;++c)d(arguments[c]);return o;function d(y,p,S){if(typeof y=="object")return v(y);p||(p=Lp),S||(S=He);var x={subscribers:[],fire:S,subscribe:function(R){x.subscribers.indexOf(R)===-1&&(x.subscribers.push(R),x.fire=p(x.fire,R))},unsubscribe:function(R){x.subscribers=x.subscribers.filter(function(N){return N!==R}),x.fire=x.subscribers.reduce(p,S)}};return u[y]=o[y]=x,x}function v(y){f(y).forEach(function(p){var S=y[p];if(m(S))d(p,y[p][0],y[p][1]);else if(S==="asap")var x=d(p,Nr,function(){for(var N=arguments.length,K=new Array(N);N--;)K[N]=arguments[N];x.subscribers.forEach(function(D){F(function(){D.apply(null,K)})})});else throw new oe.InvalidArgument("Invalid event config")})}}function Yr(i,u){return P(u).from({prototype:i}),u}function ng(i){return Yr(Dh.prototype,function(o,c,h){this.db=i,this._tx=h,this.name=o,this.schema=c,this.hook=i._allTables[o]?i._allTables[o].hook:qr(null,{creating:[jp,He],reading:[Hp,Nr],updating:[Yp,He],deleting:[qp,He]})})}function Nl(i,u){return!(i.filter||i.algorithm||i.or)&&(u?i.justLimit:!i.replayFilter)}function Ds(i,u){i.filter=Pa(i.filter,u)}function As(i,u,o){var c=i.replayFilter;i.replayFilter=c?function(){return Pa(c(),u())}:u,i.justLimit=o&&!c}function tg(i,u){i.isMatch=Pa(i.isMatch,u)}function su(i,u){if(i.isPrimKey)return u.primaryKey;var o=u.getIndexByKeyPath(i.index);if(!o)throw new oe.Schema("KeyPath "+i.index+" on object store "+u.name+" is not indexed");return o}function Ah(i,u,o){var c=su(i,u.schema);return u.openCursor({trans:o,values:!i.keysOnly,reverse:i.dir==="prev",unique:!!i.unique,query:{index:c,range:i.range}})}function cu(i,u,o,c){var h=i.replayFilter?Pa(i.filter,i.replayFilter()):i.filter;if(i.or){var d={},v=function(y,p,S){if(!h||h(p,S,function(N){return p.stop(N)},function(N){return p.fail(N)})){var x=p.primaryKey,R=""+x;R==="[object ArrayBuffer]"&&(R=""+new Uint8Array(x)),b(d,R)||(d[R]=!0,u(y,p,S))}};return Promise.all([i.or._iterate(v,o),Rh(Ah(i,c,o),i.algorithm,v,!i.keysOnly&&i.valueMapper)])}else return Rh(Ah(i,c,o),Pa(i.algorithm,h),u,!i.keysOnly&&i.valueMapper)}function Rh(i,u,o,c){var h=c?function(v,y,p){return o(c(v),y,p)}:o,d=Ze(h);return i.then(function(v){if(v)return v.start(function(){var y=function(){return v.continue()};(!u||u(v,function(p){return y=p},function(p){v.stop(p),y=He},function(p){v.fail(p),y=He}))&&d(v.value,v,function(p){return y=p}),y()})})}var ag=function(){function i(){}return i.prototype._read=function(u,o){var c=this._ctx;return c.error?c.table._trans(null,Pe.bind(null,c.error)):c.table._trans("readonly",u).then(o)},i.prototype._write=function(u){var o=this._ctx;return o.error?o.table._trans(null,Pe.bind(null,o.error)):o.table._trans("readwrite",u,"locked")},i.prototype._addAlgorithm=function(u){var o=this._ctx;o.algorithm=Pa(o.algorithm,u)},i.prototype._iterate=function(u,o){return cu(this._ctx,u,o,this._ctx.table.core)},i.prototype.clone=function(u){var o=Object.create(this.constructor.prototype),c=Object.create(this._ctx);return u&&g(c,u),o._ctx=c,o},i.prototype.raw=function(){return this._ctx.valueMapper=null,this},i.prototype.each=function(u){var o=this._ctx;return this._read(function(c){return cu(o,u,c,o.table.core)})},i.prototype.count=function(u){var o=this;return this._read(function(c){var h=o._ctx,d=h.table.core;if(Nl(h,!0))return d.count({trans:c,query:{index:su(h,d.schema),range:h.range}}).then(function(y){return Math.min(y,h.limit)});var v=0;return cu(h,function(){return++v,!1},c,d).then(function(){return v})}).then(u)},i.prototype.sortBy=function(u,o){var c=u.split(".").reverse(),h=c[0],d=c.length-1;function v(S,x){return x?v(S[c[x]],x-1):S[h]}var y=this._ctx.dir==="next"?1:-1;function p(S,x){var R=v(S,d),N=v(x,d);return ze(R,N)*y}return this.toArray(function(S){return S.slice().sort(p)}).then(o)},i.prototype.toArray=function(u){var o=this;return this._read(function(c){var h=o._ctx;if(Nl(h,!0)&&h.limit>0){var d=h.valueMapper,v=su(h,h.table.core.schema);return h.table.core.query({trans:c,limit:h.limit,values:!0,direction:h.dir==="prev"?"prev":void 0,query:{index:v,range:h.range}}).then(function(p){var S=p.result;return d?S.map(d):S})}else{var y=[];return cu(h,function(p){return y.push(p)},c,h.table.core).then(function(){return y})}},u)},i.prototype.offset=function(u){var o=this._ctx;return u<=0?this:(o.offset+=u,Nl(o)?As(o,function(){var c=u;return function(h,d){return c===0?!0:c===1?(--c,!1):(d(function(){h.advance(c),c=0}),!1)}}):As(o,function(){var c=u;return function(){return--c<0}}),this)},i.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),As(this._ctx,function(){var o=u;return function(c,h,d){return--o<=0&&h(d),o>=0}},!0),this},i.prototype.until=function(u,o){return Ds(this._ctx,function(c,h,d){return u(c.value)?(h(d),o):!0}),this},i.prototype.first=function(u){return this.limit(1).toArray(function(o){return o[0]}).then(u)},i.prototype.last=function(u){return this.reverse().first(u)},i.prototype.filter=function(u){return Ds(this._ctx,function(o){return u(o.value)}),tg(this._ctx,u),this},i.prototype.and=function(u){return this.filter(u)},i.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},i.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},i.prototype.desc=function(){return this.reverse()},i.prototype.eachKey=function(u){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(c,h){u(h.key,h)})},i.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},i.prototype.eachPrimaryKey=function(u){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(c,h){u(h.primaryKey,h)})},i.prototype.keys=function(u){var o=this._ctx;o.keysOnly=!o.isMatch;var c=[];return this.each(function(h,d){c.push(d.key)}).then(function(){return c}).then(u)},i.prototype.primaryKeys=function(u){var o=this._ctx;if(Nl(o,!0)&&o.limit>0)return this._read(function(h){var d=su(o,o.table.core.schema);return o.table.core.query({trans:h,values:!1,limit:o.limit,direction:o.dir==="prev"?"prev":void 0,query:{index:d,range:o.range}})}).then(function(h){var d=h.result;return d}).then(u);o.keysOnly=!o.isMatch;var c=[];return this.each(function(h,d){c.push(d.primaryKey)}).then(function(){return c}).then(u)},i.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},i.prototype.firstKey=function(u){return this.limit(1).keys(function(o){return o[0]}).then(u)},i.prototype.lastKey=function(u){return this.reverse().firstKey(u)},i.prototype.distinct=function(){var u=this._ctx,o=u.index&&u.table.schema.idxByName[u.index];if(!o||!o.multi)return this;var c={};return Ds(this._ctx,function(h){var d=h.primaryKey.toString(),v=b(c,d);return c[d]=!0,!v}),this},i.prototype.modify=function(u){var o=this,c=this._ctx;return this._write(function(h){var d;typeof u=="function"?d=u:d=function(B){return xh(B,u)};var v=c.table.core,y=v.schema.primaryKey,p=y.outbound,S=y.extractKey,x=200,R=o.db._options.modifyChunkSize;R&&(typeof R=="object"?x=R[v.name]||R["*"]||200:x=R);var N=[],K=0,D=[],A=function(B,Q){var G=Q.failures,j=Q.numFailures;K+=B-j;for(var L=0,k=f(G);L<k.length;L++){var Z=k[L];N.push(G[Z])}},U=u===Mh;return o.clone().primaryKeys().then(function(B){var Q=Nl(c)&&c.limit===1/0&&(typeof u!="function"||U)&&{index:c.index,range:c.range},G=function(j){var L=Math.min(x,B.length-j),k=B.slice(j,j+L);return(U?Promise.resolve([]):v.getMany({trans:h,keys:k,cache:"immutable"})).then(function(Z){var $=[],ne=[],we=p?[]:null,re=U?k:[];if(!U)for(var te=0;te<L;++te){var fe=Z[te],de={value:Oe(fe),primKey:B[j+te]};d.call(de,de.value,de)!==!1&&(de.value==null?re.push(B[j+te]):!p&&ze(S(fe),S(de.value))!==0?(re.push(B[j+te]),$.push(de.value)):(ne.push(de.value),p&&we.push(B[j+te])))}return Promise.resolve($.length>0&&v.mutate({trans:h,type:"add",values:$}).then(function(Le){for(var ie in Le.failures)re.splice(parseInt(ie),1);A($.length,Le)})).then(function(){return(ne.length>0||Q&&typeof u=="object")&&v.mutate({trans:h,type:"put",keys:we,values:ne,criteria:Q,changeSpec:typeof u!="function"&&u,isAdditionalChunk:j>0}).then(function(Le){return A(ne.length,Le)})}).then(function(){return(re.length>0||Q&&U)&&v.mutate({trans:h,type:"delete",keys:re,criteria:Q,isAdditionalChunk:j>0}).then(function(Le){return ou(c.table,re,Le)}).then(function(Le){return A(re.length,Le)})}).then(function(){return B.length>j+L&&G(j+x)})})};return G(0).then(function(){if(N.length>0)throw new Pi("Error modifying one or more objects",N,K,D);return B.length})})})},i.prototype.delete=function(){var u=this._ctx,o=u.range;return Nl(u)&&!u.table.schema.yProps&&(u.isPrimKey||o.type===3)?this._write(function(c){var h=u.table.core.schema.primaryKey,d=o;return u.table.core.count({trans:c,query:{index:h,range:d}}).then(function(v){return u.table.core.mutate({trans:c,type:"deleteRange",range:d}).then(function(y){var p=y.failures,S=y.numFailures;if(S)throw new Pi("Could not delete some values",Object.keys(p).map(function(x){return p[x]}),v-S);return v-S})})}):this.modify(Mh)},i}(),Mh=function(i,u){return u.value=null};function lg(i){return Yr(ag.prototype,function(o,c){this.db=i;var h=_h,d=null;if(c)try{h=c()}catch(S){d=S}var v=o._ctx,y=v.table,p=y.hook.reading.fire;this._ctx={table:y,index:v.index,isPrimKey:!v.index||y.schema.primKey.keyPath&&v.index===y.schema.primKey.name,range:h,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:d,or:v.or,valueMapper:p!==Nr?p:null}})}function rg(i,u){return i<u?-1:i===u?0:1}function ig(i,u){return i>u?-1:i===u?0:1}function Ln(i,u,o){var c=i instanceof Bh?new i.Collection(i):i;return c._ctx.error=o?new o(u):new TypeError(u),c}function Bl(i){var u=new i.Collection(i,function(){return Nh("")});return u._addAlgorithm(function(){return!1}),u}function ug(i){return i==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function og(i){return i==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function sg(i,u,o,c,h,d){for(var v=Math.min(i.length,c.length),y=-1,p=0;p<v;++p){var S=u[p];if(S!==c[p])return h(i[p],o[p])<0?i.substr(0,p)+o[p]+o.substr(p+1):h(i[p],c[p])<0?i.substr(0,p)+c[p]+o.substr(p+1):y>=0?i.substr(0,y)+u[y]+o.substr(y+1):null;h(i[p],S)<0&&(y=p)}return v<c.length&&d==="next"?i+o.substr(i.length):v<i.length&&d==="prev"?i.substr(0,o.length):y<0?null:i.substr(0,y)+c[y]+o.substr(y+1)}function fu(i,u,o,c){var h,d,v,y,p,S,x,R=o.length;if(!o.every(function(A){return typeof A=="string"}))return Ln(i,Th);function N(A){h=ug(A),d=og(A),v=A==="next"?rg:ig;var U=o.map(function(B){return{lower:d(B),upper:h(B)}}).sort(function(B,Q){return v(B.lower,Q.lower)});y=U.map(function(B){return B.upper}),p=U.map(function(B){return B.lower}),S=A,x=A==="next"?"":c}N("next");var K=new i.Collection(i,function(){return ra(y[0],p[R-1]+c)});K._ondirectionchange=function(A){N(A)};var D=0;return K._addAlgorithm(function(A,U,B){var Q=A.key;if(typeof Q!="string")return!1;var G=d(Q);if(u(G,p,D))return!0;for(var j=null,L=D;L<R;++L){var k=sg(Q,G,y[L],p[L],v,S);k===null&&j===null?D=L+1:(j===null||v(j,k)>0)&&(j=k)}return U(j!==null?function(){A.continue(j+x)}:B),!1}),K}function ra(i,u,o,c){return{type:2,lower:i,upper:u,lowerOpen:o,upperOpen:c}}function Nh(i){return{type:1,lower:i,upper:i}}var Bh=function(){function i(){}return Object.defineProperty(i.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),i.prototype.between=function(u,o,c,h){c=c!==!1,h=h===!0;try{return this._cmp(u,o)>0||this._cmp(u,o)===0&&(c||h)&&!(c&&h)?Bl(this):new this.Collection(this,function(){return ra(u,o,!c,!h)})}catch{return Ln(this,jt)}},i.prototype.equals=function(u){return u==null?Ln(this,jt):new this.Collection(this,function(){return Nh(u)})},i.prototype.above=function(u){return u==null?Ln(this,jt):new this.Collection(this,function(){return ra(u,void 0,!0)})},i.prototype.aboveOrEqual=function(u){return u==null?Ln(this,jt):new this.Collection(this,function(){return ra(u,void 0,!1)})},i.prototype.below=function(u){return u==null?Ln(this,jt):new this.Collection(this,function(){return ra(void 0,u,!1,!0)})},i.prototype.belowOrEqual=function(u){return u==null?Ln(this,jt):new this.Collection(this,function(){return ra(void 0,u)})},i.prototype.startsWith=function(u){return typeof u!="string"?Ln(this,Th):this.between(u,u+Ia,!0,!0)},i.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):fu(this,function(o,c){return o.indexOf(c[0])===0},[u],Ia)},i.prototype.equalsIgnoreCase=function(u){return fu(this,function(o,c){return o===c[0]},[u],"")},i.prototype.anyOfIgnoreCase=function(){var u=Yn.apply(Fn,arguments);return u.length===0?Bl(this):fu(this,function(o,c){return c.indexOf(o)!==-1},u,"")},i.prototype.startsWithAnyOfIgnoreCase=function(){var u=Yn.apply(Fn,arguments);return u.length===0?Bl(this):fu(this,function(o,c){return c.some(function(h){return o.indexOf(h)===0})},u,Ia)},i.prototype.anyOf=function(){var u=this,o=Yn.apply(Fn,arguments),c=this._cmp;try{o.sort(c)}catch{return Ln(this,jt)}if(o.length===0)return Bl(this);var h=new this.Collection(this,function(){return ra(o[0],o[o.length-1])});h._ondirectionchange=function(v){c=v==="next"?u._ascending:u._descending,o.sort(c)};var d=0;return h._addAlgorithm(function(v,y,p){for(var S=v.key;c(S,o[d])>0;)if(++d,d===o.length)return y(p),!1;return c(S,o[d])===0?!0:(y(function(){v.continue(o[d])}),!1)}),h},i.prototype.notEqual=function(u){return this.inAnyRange([[Cs,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},i.prototype.noneOf=function(){var u=Yn.apply(Fn,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return Ln(this,jt)}var o=u.reduce(function(c,h){return c?c.concat([[c[c.length-1][1],h]]):[[Cs,h]]},null);return o.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(o,{includeLowers:!1,includeUppers:!1})},i.prototype.inAnyRange=function(u,o){var c=this,h=this._cmp,d=this._ascending,v=this._descending,y=this._min,p=this._max;if(u.length===0)return Bl(this);if(!u.every(function(L){return L[0]!==void 0&&L[1]!==void 0&&d(L[0],L[1])<=0}))return Ln(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",oe.InvalidArgument);var S=!o||o.includeLowers!==!1,x=o&&o.includeUppers===!0;function R(L,k){for(var Z=0,$=L.length;Z<$;++Z){var ne=L[Z];if(h(k[0],ne[1])<0&&h(k[1],ne[0])>0){ne[0]=y(ne[0],k[0]),ne[1]=p(ne[1],k[1]);break}}return Z===$&&L.push(k),L}var N=d;function K(L,k){return N(L[0],k[0])}var D;try{D=u.reduce(R,[]),D.sort(K)}catch{return Ln(this,jt)}var A=0,U=x?function(L){return d(L,D[A][1])>0}:function(L){return d(L,D[A][1])>=0},B=S?function(L){return v(L,D[A][0])>0}:function(L){return v(L,D[A][0])>=0};function Q(L){return!U(L)&&!B(L)}var G=U,j=new this.Collection(this,function(){return ra(D[0][0],D[D.length-1][1],!S,!x)});return j._ondirectionchange=function(L){L==="next"?(G=U,N=d):(G=B,N=v),D.sort(K)},j._addAlgorithm(function(L,k,Z){for(var $=L.key;G($);)if(++A,A===D.length)return k(Z),!1;return Q($)?!0:(c._cmp($,D[A][1])===0||c._cmp($,D[A][0])===0||k(function(){N===d?L.continue(D[A][0]):L.continue(D[A][1])}),!1)}),j},i.prototype.startsWithAnyOf=function(){var u=Yn.apply(Fn,arguments);return u.every(function(o){return typeof o=="string"})?u.length===0?Bl(this):this.inAnyRange(u.map(function(o){return[o,o+Ia]})):Ln(this,"startsWithAnyOf() only works with strings")},i}();function cg(i){return Yr(Bh.prototype,function(o,c,h){if(this.db=i,this._ctx={table:o,index:c===":id"?null:c,or:h},this._cmp=this._ascending=ze,this._descending=function(d,v){return ze(v,d)},this._max=function(d,v){return ze(d,v)>0?d:v},this._min=function(d,v){return ze(d,v)<0?d:v},this._IDBKeyRange=i._deps.IDBKeyRange,!this._IDBKeyRange)throw new oe.MissingAPI})}function ct(i){return Ze(function(u){return Lr(u),i(u.target.error),!1})}function Lr(i){i.stopPropagation&&i.stopPropagation(),i.preventDefault&&i.preventDefault()}var hu="storagemutated",Rs="x-storagemutated-1",ia=qr(null,hu),fg=function(){function i(){}return i.prototype._lock=function(){return se(!le.global),++this._reculock,this._reculock===1&&!le.global&&(le.lockOwnerFor=this),this},i.prototype._unlock=function(){if(se(!le.global),--this._reculock===0)for(le.global||(le.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{ka(u[1],u[0])}catch{}}return this},i.prototype._locked=function(){return this._reculock&&le.lockOwnerFor!==this},i.prototype.create=function(u){var o=this;if(!this.mode)return this;var c=this.db.idbdb,h=this.db._state.dbOpenError;if(se(!this.idbtrans),!u&&!c)switch(h&&h.name){case"DatabaseClosedError":throw new oe.DatabaseClosed(h);case"MissingAPIError":throw new oe.MissingAPI(h.message,h);default:throw new oe.OpenFailed(h)}if(!this.active)throw new oe.TransactionInactive;return se(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):c.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=Ze(function(d){Lr(d),o._reject(u.error)}),u.onabort=Ze(function(d){Lr(d),o.active&&o._reject(new oe.Abort(u.error)),o.active=!1,o.on("abort").fire(d)}),u.oncomplete=Ze(function(){o.active=!1,o._resolve(),"mutatedParts"in u&&ia.storagemutated.fire(u.mutatedParts)}),this},i.prototype._promise=function(u,o,c){var h=this;if(u==="readwrite"&&this.mode!=="readwrite")return Pe(new oe.ReadOnly("Transaction is readonly"));if(!this.active)return Pe(new oe.TransactionInactive);if(this._locked())return new I(function(v,y){h._blockedFuncs.push([function(){h._promise(u,o,c).then(v,y)},le])});if(c)return ta(function(){var v=new I(function(y,p){h._lock();var S=o(y,p,h);S&&S.then&&S.then(y,p)});return v.finally(function(){return h._unlock()}),v._lib=!0,v});var d=new I(function(v,y){var p=o(v,y,h);p&&p.then&&p.then(v,y)});return d._lib=!0,d},i.prototype._root=function(){return this.parent?this.parent._root():this},i.prototype.waitFor=function(u){var o=this._root(),c=I.resolve(u);if(o._waitingFor)o._waitingFor=o._waitingFor.then(function(){return c});else{o._waitingFor=c,o._waitingQueue=[];var h=o.idbtrans.objectStore(o.storeNames[0]);(function v(){for(++o._spinCount;o._waitingQueue.length;)o._waitingQueue.shift()();o._waitingFor&&(h.get(-1/0).onsuccess=v)})()}var d=o._waitingFor;return new I(function(v,y){c.then(function(p){return o._waitingQueue.push(Ze(v.bind(null,p)))},function(p){return o._waitingQueue.push(Ze(y.bind(null,p)))}).finally(function(){o._waitingFor===d&&(o._waitingFor=null)})})},i.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new oe.Abort))},i.prototype.table=function(u){var o=this._memoizedTables||(this._memoizedTables={});if(b(o,u))return o[u];var c=this.schema[u];if(!c)throw new oe.NotFound("Table "+u+" not part of transaction");var h=new this.db.Table(u,c,this);return h.core=this.db.core.table(u),o[u]=h,h},i}();function hg(i){return Yr(fg.prototype,function(o,c,h,d,v){var y=this;o!=="readonly"&&c.forEach(function(p){var S,x=(S=h[p])===null||S===void 0?void 0:S.yProps;x&&(c=c.concat(x.map(function(R){return R.updatesTable})))}),this.db=i,this.mode=o,this.storeNames=c,this.schema=h,this.chromeTransactionDurability=d,this.idbtrans=null,this.on=qr(this,"complete","error","abort"),this.parent=v||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new I(function(p,S){y._resolve=p,y._reject=S}),this._completion.then(function(){y.active=!1,y.on.complete.fire()},function(p){var S=y.active;return y.active=!1,y.on.error.fire(p),y.parent?y.parent._reject(p):S&&y.idbtrans&&y.idbtrans.abort(),Pe(p)})})}function Ms(i,u,o,c,h,d,v,y){return{name:i,keyPath:u,unique:o,multi:c,auto:h,compound:d,src:(o&&!v?"&":"")+(c?"*":"")+(h?"++":"")+Uh(u),type:y}}function Uh(i){return typeof i=="string"?i:i?"["+[].join.call(i,"+")+"]":""}function Ns(i,u,o){return{name:i,primKey:u,indexes:o,mappedClass:null,idxByName:ae(o,function(c){return[c.name,c]})}}function dg(i){return i.length===1?i[0]:i}var Kr=function(i){try{return i.only([[]]),Kr=function(){return[[]]},[[]]}catch{return Kr=function(){return Ia},Ia}};function Bs(i){return i==null?function(){}:typeof i=="string"?mg(i):function(u){return ge(u,i)}}function mg(i){var u=i.split(".");return u.length===1?function(o){return o[i]}:function(o){return ge(o,i)}}function Hh(i){return[].slice.call(i)}var vg=0;function Gr(i){return i==null?":id":typeof i=="string"?i:"[".concat(i.join("+"),"]")}function yg(i,u,o){function c(N,K){var D=Hh(N.objectStoreNames),A=D.length>0?K.objectStore(D[0]):{};return{schema:{name:N.name,tables:D.map(function(U){return K.objectStore(U)}).map(function(U){var B=U.keyPath,Q=U.autoIncrement,G=m(B),j=B==null,L={},k={name:U.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:j,compound:G,keyPath:B,autoIncrement:Q,unique:!0,extractKey:Bs(B)},indexes:Hh(U.indexNames).map(function(Z){return U.index(Z)}).map(function(Z){var $=Z.name,ne=Z.unique,we=Z.multiEntry,re=Z.keyPath,te=m(re),fe={name:$,compound:te,keyPath:re,unique:ne,multiEntry:we,extractKey:Bs(re)};return L[Gr(re)]=fe,fe}),getIndexByKeyPath:function(Z){return L[Gr(Z)]}};return L[":id"]=k.primaryKey,B!=null&&(L[Gr(B)]=k.primaryKey),k})},hasGetAll:D.length>0&&"getAll"in A&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in A}}function h(N){if(N.type===3)return null;if(N.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var K=N.lower,D=N.upper,A=N.lowerOpen,U=N.upperOpen,B=K===void 0?D===void 0?null:u.upperBound(D,!!U):D===void 0?u.lowerBound(K,!!A):u.bound(K,D,!!A,!!U);return B}function d(N){var K=N.name;function D(B){var Q=B.trans,G=B.type,j=B.keys,L=B.values,k=B.range;return new Promise(function(Z,$){Z=Ze(Z);var ne=Q.objectStore(K),we=ne.keyPath==null,re=G==="put"||G==="add";if(!re&&G!=="delete"&&G!=="deleteRange")throw new Error("Invalid operation type: "+G);var te=(j||L||{length:1}).length;if(j&&L&&j.length!==L.length)throw new Error("Given keys array must have same length as given values array.");if(te===0)return Z({numFailures:0,failures:{},results:[],lastResult:void 0});var fe,de=[],Le=[],ie=0,nn=function(hn){++ie,Lr(hn)};if(G==="deleteRange"){if(k.type===4)return Z({numFailures:ie,failures:Le,results:[],lastResult:void 0});k.type===3?de.push(fe=ne.clear()):de.push(fe=ne.delete(h(k)))}else{var Wn=re?we?[L,j]:[L,null]:[j,null],zn=Wn[0],Wa=Wn[1];if(re)for(var Tn=0;Tn<te;++Tn)de.push(fe=Wa&&Wa[Tn]!==void 0?ne[G](zn[Tn],Wa[Tn]):ne[G](zn[Tn])),fe.onerror=nn;else for(var Tn=0;Tn<te;++Tn)de.push(fe=ne[G](zn[Tn])),fe.onerror=nn}var et=function(hn){var el=hn.target.result;de.forEach(function(ft,_u){return ft.error!=null&&(Le[_u]=ft.error)}),Z({numFailures:ie,failures:Le,results:G==="delete"?j:de.map(function(ft){return ft.result}),lastResult:el})};fe.onerror=function(hn){nn(hn),et(hn)},fe.onsuccess=et})}function A(B){var Q=B.trans,G=B.values,j=B.query,L=B.reverse,k=B.unique;return new Promise(function(Z,$){Z=Ze(Z);var ne=j.index,we=j.range,re=Q.objectStore(K),te=ne.isPrimaryKey?re:re.index(ne.name),fe=L?k?"prevunique":"prev":k?"nextunique":"next",de=G||!("openKeyCursor"in te)?te.openCursor(h(we),fe):te.openKeyCursor(h(we),fe);de.onerror=ct($),de.onsuccess=Ze(function(Le){var ie=de.result;if(!ie){Z(null);return}ie.___id=++vg,ie.done=!1;var nn=ie.continue.bind(ie),Wn=ie.continuePrimaryKey;Wn&&(Wn=Wn.bind(ie));var zn=ie.advance.bind(ie),Wa=function(){throw new Error("Cursor not started")},Tn=function(){throw new Error("Cursor not stopped")};ie.trans=Q,ie.stop=ie.continue=ie.continuePrimaryKey=ie.advance=Wa,ie.fail=Ze($),ie.next=function(){var et=this,hn=1;return this.start(function(){return hn--?et.continue():et.stop()}).then(function(){return et})},ie.start=function(et){var hn=new Promise(function(ft,_u){ft=Ze(ft),de.onerror=ct(_u),ie.fail=_u,ie.stop=function(l2){ie.stop=ie.continue=ie.continuePrimaryKey=ie.advance=Tn,ft(l2)}}),el=function(){if(de.result)try{et()}catch(ft){ie.fail(ft)}else ie.done=!0,ie.start=function(){throw new Error("Cursor behind last entry")},ie.stop()};return de.onsuccess=Ze(function(ft){de.onsuccess=el,el()}),ie.continue=nn,ie.continuePrimaryKey=Wn,ie.advance=zn,el(),hn},Z(ie)},$)})}function U(B,Q){return function(G){return new Promise(function(j,L){var k;j=Ze(j);var Z=G.trans,$=G.values,ne=G.limit,we=G.query,re=(k=G.direction)!==null&&k!==void 0?k:"next",te=ne===1/0?void 0:ne,fe=we.index,de=we.range,Le=Z.objectStore(K),ie=fe.isPrimaryKey?Le:Le.index(fe.name),nn=h(de);if(ne===0)return j({result:[]});if(Q){var Wn={query:nn,count:te,direction:re},zn=$?ie.getAll(Wn):ie.getAllKeys(Wn);zn.onsuccess=function(hn){return j({result:hn.target.result})},zn.onerror=ct(L)}else if(B&&re==="next"){var zn=$?ie.getAll(nn,te):ie.getAllKeys(nn,te);zn.onsuccess=function(el){return j({result:el.target.result})},zn.onerror=ct(L)}else{var Wa=0,Tn=$||!("openKeyCursor"in ie)?ie.openCursor(nn,re):ie.openKeyCursor(nn,re),et=[];Tn.onsuccess=function(){var hn=Tn.result;if(!hn)return j({result:et});if(et.push($?hn.value:hn.primaryKey),++Wa===ne)return j({result:et});hn.continue()},Tn.onerror=ct(L)}})}}return{name:K,schema:N,mutate:D,getMany:function(B){var Q=B.trans,G=B.keys;return new Promise(function(j,L){j=Ze(j);for(var k=Q.objectStore(K),Z=G.length,$=new Array(Z),ne=0,we=0,re,te=function(ie){var nn=ie.target;($[nn._pos]=nn.result)!=null,++we===ne&&j($)},fe=ct(L),de=0;de<Z;++de){var Le=G[de];Le!=null&&(re=k.get(G[de]),re._pos=de,re.onsuccess=te,re.onerror=fe,++ne)}ne===0&&j($)})},get:function(B){var Q=B.trans,G=B.key;return new Promise(function(j,L){j=Ze(j);var k=Q.objectStore(K),Z=k.get(G);Z.onsuccess=function($){return j($.target.result)},Z.onerror=ct(L)})},query:U(p,S),openCursor:A,count:function(B){var Q=B.query,G=B.trans,j=Q.index,L=Q.range;return new Promise(function(k,Z){var $=G.objectStore(K),ne=j.isPrimaryKey?$:$.index(j.name),we=h(L),re=we?ne.count(we):ne.count();re.onsuccess=Ze(function(te){return k(te.target.result)}),re.onerror=ct(Z)})}}}var v=c(i,o),y=v.schema,p=v.hasGetAll,S=v.hasIdb3Features,x=y.tables.map(function(N){return d(N)}),R={};return x.forEach(function(N){return R[N.name]=N}),{stack:"dbcore",transaction:i.transaction.bind(i),table:function(N){var K=R[N];if(!K)throw new Error("Table '".concat(N,"' not found"));return R[N]},MIN_KEY:-1/0,MAX_KEY:Kr(u),schema:y}}function pg(i,u){return u.reduce(function(o,c){var h=c.create;return l(l({},o),h(o))},i)}function gg(i,u,o,c){var h=o.IDBKeyRange;o.indexedDB;var d=pg(yg(u,h,c),i.dbcore);return{dbcore:d}}function du(i,u){var o=u.db,c=gg(i._middlewares,o,i._deps,u);i.core=c.dbcore,i.tables.forEach(function(h){var d=h.name;i.core.schema.tables.some(function(v){return v.name===d})&&(h.core=i.core.table(d),i[d]instanceof i.Table&&(i[d].core=h.core))})}function mu(i,u,o,c){o.forEach(function(h){var d=c[h];u.forEach(function(v){var y=E(v,h);(!y||"value"in y&&y.value===void 0)&&(v===i.Transaction.prototype||v instanceof i.Transaction?q(v,h,{get:function(){return this.table(h)},set:function(p){H(this,h,{value:p,writable:!0,configurable:!0,enumerable:!0})}}):v[h]=new i.Table(h,d))})})}function Us(i,u){u.forEach(function(o){for(var c in o)o[c]instanceof i.Table&&delete o[c]})}function bg(i,u){return i._cfg.version-u._cfg.version}function Eg(i,u,o,c){var h=i._dbSchema;o.objectStoreNames.contains("$meta")&&!h.$meta&&(h.$meta=Ns("$meta",qh("")[0],[]),i._storeNames.push("$meta"));var d=i._createTransaction("readwrite",i._storeNames,h);d.create(o),d._completion.catch(c);var v=d._reject.bind(d),y=le.transless||le;ta(function(){if(le.trans=d,le.transless=y,u===0)f(h).forEach(function(p){js(o,p,h[p].primKey,h[p].indexes)}),du(i,o),I.follow(function(){return i.on.populate.fire(d)}).catch(v);else return du(i,o),Tg(i,d,u).then(function(p){return wg(i,p,d,o)}).catch(v)})}function Sg(i,u){jh(i._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var o=yu(i,i.idbdb,u);pu(i,i._dbSchema,u);for(var c=Hs(o,i._dbSchema),h=function(S){if(S.change.length||S.recreate)return console.warn("Unable to patch indexes of table ".concat(S.name," because it has changes on the type of index or primary key.")),{value:void 0};var x=u.objectStore(S.name);S.add.forEach(function(R){Et&&console.debug("Dexie upgrade patch: Creating missing index ".concat(S.name,".").concat(R.src)),vu(x,R)})},d=0,v=c.change;d<v.length;d++){var y=v[d],p=h(y);if(typeof p=="object")return p.value}}function Tg(i,u,o){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(c){return c??o}):I.resolve(o)}function wg(i,u,o,c){var h=[],d=i._versions,v=i._dbSchema=yu(i,i.idbdb,c),y=d.filter(function(S){return S._cfg.version>=u});if(y.length===0)return I.resolve();y.forEach(function(S){h.push(function(){var x=v,R=S._cfg.dbschema;pu(i,x,c),pu(i,R,c),v=i._dbSchema=R;var N=Hs(x,R);N.add.forEach(function(Q){js(c,Q[0],Q[1].primKey,Q[1].indexes)}),N.change.forEach(function(Q){if(Q.recreate)throw new oe.Upgrade("Not yet support for changing primary key");var G=c.objectStore(Q.name);Q.add.forEach(function(j){return vu(G,j)}),Q.change.forEach(function(j){G.deleteIndex(j.name),vu(G,j)}),Q.del.forEach(function(j){return G.deleteIndex(j)})});var K=S._cfg.contentUpgrade;if(K&&S._cfg.version>u){du(i,c),o._memoizedTables={};var D=Rn(R);N.del.forEach(function(Q){D[Q]=x[Q]}),Us(i,[i.Transaction.prototype]),mu(i,[i.Transaction.prototype],f(D),D),o.schema=D;var A=Qa(K);A&&Ml();var U,B=I.follow(function(){if(U=K(o),U&&A){var Q=aa.bind(null,null);U.then(Q,Q)}});return U&&typeof U.then=="function"?I.resolve(U):B.then(function(){return U})}}),h.push(function(x){var R=S._cfg.dbschema;_g(R,x),Us(i,[i.Transaction.prototype]),mu(i,[i.Transaction.prototype],i._storeNames,i._dbSchema),o.schema=i._dbSchema}),h.push(function(x){i.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(i.idbdb.version/10)===S._cfg.version?(i.idbdb.deleteObjectStore("$meta"),delete i._dbSchema.$meta,i._storeNames=i._storeNames.filter(function(R){return R!=="$meta"})):x.objectStore("$meta").put(S._cfg.version,"version"))})});function p(){return h.length?I.resolve(h.shift()(o.idbtrans)).then(p):I.resolve()}return p().then(function(){jh(v,c)})}function Hs(i,u){var o={del:[],add:[],change:[]},c;for(c in i)u[c]||o.del.push(c);for(c in u){var h=i[c],d=u[c];if(!h)o.add.push([c,d]);else{var v={name:c,def:d,recreate:!1,del:[],add:[],change:[]};if(""+(h.primKey.keyPath||"")!=""+(d.primKey.keyPath||"")||h.primKey.auto!==d.primKey.auto)v.recreate=!0,o.change.push(v);else{var y=h.idxByName,p=d.idxByName,S=void 0;for(S in y)p[S]||v.del.push(S);for(S in p){var x=y[S],R=p[S];x?x.src!==R.src&&v.change.push(R):v.add.push(R)}(v.del.length>0||v.add.length>0||v.change.length>0)&&o.change.push(v)}}}return o}function js(i,u,o,c){var h=i.db.createObjectStore(u,o.keyPath?{keyPath:o.keyPath,autoIncrement:o.auto}:{autoIncrement:o.auto});return c.forEach(function(d){return vu(h,d)}),h}function jh(i,u){f(i).forEach(function(o){u.db.objectStoreNames.contains(o)||(Et&&console.debug("Dexie: Creating missing table",o),js(u,o,i[o].primKey,i[o].indexes))})}function _g(i,u){[].slice.call(u.db.objectStoreNames).forEach(function(o){return i[o]==null&&u.db.deleteObjectStore(o)})}function vu(i,u){i.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function yu(i,u,o){var c={},h=M(u.objectStoreNames,0);return h.forEach(function(d){for(var v=o.objectStore(d),y=v.keyPath,p=Ms(Uh(y),y||"",!0,!1,!!v.autoIncrement,y&&typeof y!="string",!0),S=[],x=0;x<v.indexNames.length;++x){var R=v.index(v.indexNames[x]);y=R.keyPath;var N=Ms(R.name,y,!!R.unique,!!R.multiEntry,!1,y&&typeof y!="string",!1);S.push(N)}c[d]=Ns(d,p,S)}),c}function zg(i,u,o){i.verno=u.version/10;var c=i._dbSchema=yu(i,u,o);i._storeNames=M(u.objectStoreNames,0),mu(i,[i._allTables],f(c),c)}function Cg(i,u){var o=yu(i,i.idbdb,u),c=Hs(o,i._dbSchema);return!(c.add.length||c.change.some(function(h){return h.add.length||h.change.length}))}function pu(i,u,o){for(var c=o.db.objectStoreNames,h=0;h<c.length;++h){var d=c[h],v=o.objectStore(d);i._hasGetAll="getAll"in v;for(var y=0;y<v.indexNames.length;++y){var p=v.indexNames[y],S=v.index(p).keyPath,x=typeof S=="string"?S:"["+M(S).join("+")+"]";if(u[d]){var R=u[d].idxByName[x];R&&(R.name=p,delete u[d].idxByName[x],u[d].idxByName[p]=R)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&s.WorkerGlobalScope&&s instanceof s.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(i._hasGetAll=!1)}function qh(i){return i.split(",").map(function(u,o){var c,h=u.split(":"),d=(c=h[1])===null||c===void 0?void 0:c.trim();u=h[0].trim();var v=u.replace(/([&*]|\+\+)/g,""),y=/^\[/.test(v)?v.match(/^\[(.*)\]$/)[1].split("+"):v;return Ms(v,y||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),m(y),o===0,d)})}var Og=function(){function i(){}return i.prototype._createTableSchema=function(u,o,c){return Ns(u,o,c)},i.prototype._parseIndexSyntax=function(u){return qh(u)},i.prototype._parseStoresSpec=function(u,o){var c=this;f(u).forEach(function(h){if(u[h]!==null){var d=c._parseIndexSyntax(u[h]),v=d.shift();if(!v)throw new oe.Schema("Invalid schema for table "+h+": "+u[h]);if(v.unique=!0,v.multi)throw new oe.Schema("Primary key cannot be multiEntry*");d.forEach(function(p){if(p.auto)throw new oe.Schema("Only primary key can be marked as autoIncrement (++)");if(!p.keyPath)throw new oe.Schema("Index must have a name and cannot be an empty string")});var y=c._createTableSchema(h,v,d);o[h]=y}})},i.prototype.stores=function(u){var o=this.db;this._cfg.storesSource=this._cfg.storesSource?g(this._cfg.storesSource,u):u;var c=o._versions,h={},d={};return c.forEach(function(v){g(h,v._cfg.storesSource),d=v._cfg.dbschema={},v._parseStoresSpec(h,d)}),o._dbSchema=d,Us(o,[o._allTables,o,o.Transaction.prototype]),mu(o,[o._allTables,o,o.Transaction.prototype,this._cfg.tables],f(d),d),o._storeNames=f(d),this},i.prototype.upgrade=function(u){return this._cfg.contentUpgrade=vs(this._cfg.contentUpgrade||He,u),this},i}();function xg(i){return Yr(Og.prototype,function(o){this.db=i,this._cfg={version:o,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var Qr=Dg();function Dg(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var i=new Set,u=new FinalizationRegistry(function(v){i.delete(v)}),o=function(){return Array.from(i).map(function(v){return v.deref()}).filter(function(v){return v!==void 0})},c=function(v){var y=new WeakRef(v._novip);if(i.add(y),u.register(v._novip,y,y),i.size>v._options.maxConnections){var p=i.values().next().value;i.delete(p),u.unregister(p)}},h=function(v){if(v)for(var y=i.values(),p=y.next();!p.done;){var S=p.value;if(S.deref()===v._novip){i.delete(S),u.unregister(S);return}p=y.next()}};return{toArray:o,add:c,remove:h}}else{var d=[],o=function(){return d},c=function(S){d.push(S._novip)},h=function(S){if(S){var x=d.indexOf(S._novip);x!==-1&&d.splice(x,1)}};return{toArray:o,add:c,remove:h}}}function qs(i,u){var o=i._dbNamesDB;return o||(o=i._dbNamesDB=new qt(iu,{addons:[],indexedDB:i,IDBKeyRange:u}),o.version(1).stores({dbnames:"name"})),o.table("dbnames")}function Ys(i){return i&&typeof i.databases=="function"}function Ag(i){var u=i.indexedDB,o=i.IDBKeyRange;return Ys(u)?Promise.resolve(u.databases()).then(function(c){return c.map(function(h){return h.name}).filter(function(h){return h!==iu})}):qs(u,o).toCollection().primaryKeys()}function Rg(i,u){var o=i.indexedDB,c=i.IDBKeyRange;!Ys(o)&&u!==iu&&qs(o,c).put({name:u}).catch(He)}function Mg(i,u){var o=i.indexedDB,c=i.IDBKeyRange;!Ys(o)&&u!==iu&&qs(o,c).delete(u).catch(He)}function Ls(i){return ta(function(){return le.letThrough=!0,i()})}function Ng(){var i=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!i||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(o){var c=function(){return indexedDB.databases().finally(o)};u=setInterval(c,100),c()}).finally(function(){return clearInterval(u)})}var Ks;function Gs(i){return!("from"in i)}var Sn=function(i,u){if(this)g(this,arguments.length?{d:1,from:i,to:arguments.length>1?u:i}:{d:0});else{var o=new Sn;return i&&"d"in i&&g(o,i),o}};T(Sn.prototype,(Ks={add:function(i){return Zr(this,i),this},addKey:function(i){return Vr(this,i,i),this},addKeys:function(i){var u=this;return i.forEach(function(o){return Vr(u,o,o)}),this},hasKey:function(i){var u=gu(this).next(i).value;return u&&ze(u.from,i)<=0&&ze(u.to,i)>=0}},Ks[ye]=function(){return gu(this)},Ks));function Vr(i,u,o){var c=ze(u,o);if(!isNaN(c)){if(c>0)throw RangeError();if(Gs(i))return g(i,{from:u,to:o,d:1});var h=i.l,d=i.r;if(ze(o,i.from)<0)return h?Vr(h,u,o):i.l={from:u,to:o,d:1,l:null,r:null},Lh(i);if(ze(u,i.to)>0)return d?Vr(d,u,o):i.r={from:u,to:o,d:1,l:null,r:null},Lh(i);ze(u,i.from)<0&&(i.from=u,i.l=null,i.d=d?d.d+1:1),ze(o,i.to)>0&&(i.to=o,i.r=null,i.d=i.l?i.l.d+1:1);var v=!i.r;h&&!i.l&&Zr(i,h),d&&v&&Zr(i,d)}}function Zr(i,u){function o(c,h){var d=h.from,v=h.to,y=h.l,p=h.r;Vr(c,d,v),y&&o(c,y),p&&o(c,p)}Gs(u)||o(i,u)}function Yh(i,u){var o=gu(u),c=o.next();if(c.done)return!1;for(var h=c.value,d=gu(i),v=d.next(h.from),y=v.value;!c.done&&!v.done;){if(ze(y.from,h.to)<=0&&ze(y.to,h.from)>=0)return!0;ze(h.from,y.from)<0?h=(c=o.next(y.from)).value:y=(v=d.next(h.from)).value}return!1}function gu(i){var u=Gs(i)?null:{s:0,n:i};return{next:function(o){for(var c=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,c)for(;u.n.l&&ze(o,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!c||ze(o,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function Lh(i){var u,o,c=(((u=i.r)===null||u===void 0?void 0:u.d)||0)-(((o=i.l)===null||o===void 0?void 0:o.d)||0),h=c>1?"r":c<-1?"l":"";if(h){var d=h==="r"?"l":"r",v=l({},i),y=i[h];i.from=y.from,i.to=y.to,i[h]=y[h],v[h]=y[d],i[d]=v,v.d=Kh(v)}i.d=Kh(i)}function Kh(i){var u=i.r,o=i.l;return(u?o?Math.max(u.d,o.d):u.d:o?o.d:0)+1}function bu(i,u){return f(u).forEach(function(o){i[o]?Zr(i[o],u[o]):i[o]=ve(u[o])}),i}function Qs(i,u){return i.all||u.all||Object.keys(i).some(function(o){return u[o]&&Yh(u[o],i[o])})}var Ja={},Vs={},Zs=!1;function Eu(i,u){bu(Vs,i),Zs||(Zs=!0,setTimeout(function(){Zs=!1;var o=Vs;Vs={},Xs(o,!1)},0))}function Xs(i,u){u===void 0&&(u=!1);var o=new Set;if(i.all)for(var c=0,h=Object.values(Ja);c<h.length;c++){var d=h[c];Gh(d,i,o,u)}else for(var v in i){var y=/^idb\:\/\/(.*)\/(.*)\//.exec(v);if(y){var p=y[1],S=y[2],d=Ja["idb://".concat(p,"/").concat(S)];d&&Gh(d,i,o,u)}}o.forEach(function(x){return x()})}function Gh(i,u,o,c){for(var h=[],d=0,v=Object.entries(i.queries.query);d<v.length;d++){for(var y=v[d],p=y[0],S=y[1],x=[],R=0,N=S;R<N.length;R++){var K=N[R];Qs(u,K.obsSet)?K.subscribers.forEach(function(B){return o.add(B)}):c&&x.push(K)}c&&h.push([p,x])}if(c)for(var D=0,A=h;D<A.length;D++){var U=A[D],p=U[0],x=U[1];i.queries.query[p]=x}}function Bg(i){var u=i._state,o=i._deps.indexedDB;if(u.isBeingOpened||i.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?Pe(u.dbOpenError):i});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var c=u.openCanceller,h=Math.round(i.verno*10),d=!1;function v(){if(u.openCanceller!==c)throw new oe.DatabaseClosed("db.open() was cancelled")}var y=u.dbReadyResolve,p=null,S=!1,x=function(){return new I(function(N,K){if(v(),!o)throw new oe.MissingAPI;var D=i.name,A=u.autoSchema||!h?o.open(D):o.open(D,h);if(!A)throw new oe.MissingAPI;A.onerror=ct(K),A.onblocked=Ze(i._fireOnBlocked),A.onupgradeneeded=Ze(function(U){if(p=A.transaction,u.autoSchema&&!i._options.allowEmptyDB){A.onerror=Lr,p.abort(),A.result.close();var B=o.deleteDatabase(D);B.onsuccess=B.onerror=Ze(function(){K(new oe.NoSuchDatabase("Database ".concat(D," doesnt exist")))})}else{p.onerror=ct(K);var Q=U.oldVersion>Math.pow(2,62)?0:U.oldVersion;S=Q<1,i.idbdb=A.result,d&&Sg(i,p),Eg(i,Q/10,p,K)}},K),A.onsuccess=Ze(function(){p=null;var U=i.idbdb=A.result,B=M(U.objectStoreNames);if(B.length>0)try{var Q=U.transaction(dg(B),"readonly");if(u.autoSchema)zg(i,U,Q);else if(pu(i,i._dbSchema,Q),!Cg(i,Q)&&!d)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),U.close(),h=U.version+1,d=!0,N(x());du(i,Q)}catch{}Qr.add(i),U.onversionchange=Ze(function(G){u.vcFired=!0,i.on("versionchange").fire(G)}),U.onclose=Ze(function(){i.close({disableAutoOpen:!1})}),S&&Rg(i._deps,D),N()},K)}).catch(function(N){switch(N==null?void 0:N.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),x();break;case"VersionError":if(h>0)return h=0,x();break}return I.reject(N)})},R=typeof navigator<"u"&&!!o&&o===s.indexedDB;return I.race([c,(R?Ng():I.resolve()).then(x)]).then(function(){return v(),u.onReadyBeingFired=[],I.resolve(Ls(function(){return i.on.ready.fire(i.vip)})).then(function N(){if(u.onReadyBeingFired.length>0){var K=u.onReadyBeingFired.reduce(vs,He);return u.onReadyBeingFired=[],I.resolve(Ls(function(){return K(i.vip)})).then(N)}})}).finally(function(){u.openCanceller===c&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(N){u.dbOpenError=N;try{p&&p.abort()}catch{}return c===u.openCanceller&&i._close(),Pe(N)}).finally(function(){u.openComplete=!0,y()}).then(function(){if(S){var N={};i.tables.forEach(function(K){K.schema.indexes.forEach(function(D){D.name&&(N["idb://".concat(i.name,"/").concat(K.name,"/").concat(D.name)]=new Sn(-1/0,[[[]]]))}),N["idb://".concat(i.name,"/").concat(K.name,"/")]=N["idb://".concat(i.name,"/").concat(K.name,"/:dels")]=new Sn(-1/0,[[[]]])}),ia(hu).fire(N),Xs(N,!0)}return i})}function $s(i){var u=function(v){return i.next(v)},o=function(v){return i.throw(v)},c=d(u),h=d(o);function d(v){return function(y){var p=v(y),S=p.value;return p.done?S:!S||typeof S.then!="function"?m(S)?Promise.all(S).then(c,h):c(S):S.then(c,h)}}return d(u)()}function Ug(i,u,o){var c=arguments.length;if(c<2)throw new oe.InvalidArgument("Too few arguments");for(var h=new Array(c-1);--c;)h[c-1]=arguments[c];o=h.pop();var d=gt(h);return[i,d,o]}function Qh(i,u,o,c,h){return I.resolve().then(function(){var d=le.transless||le,v=i._createTransaction(u,o,i._dbSchema,c);v.explicit=!0;var y={trans:v,transless:d};if(c)v.idbtrans=c.idbtrans;else try{v.create(),v.idbtrans._explicit=!0,i._state.PR1398_maxLoop=3}catch(R){return R.name===ms.InvalidState&&i.isOpen()&&--i._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),i.close({disableAutoOpen:!1}),i.open().then(function(){return Qh(i,u,o,null,h)})):Pe(R)}var p=Qa(h);p&&Ml();var S,x=I.follow(function(){if(S=h.call(v,v),S)if(p){var R=aa.bind(null,null);S.then(R,R)}else typeof S.next=="function"&&typeof S.throw=="function"&&(S=$s(S))},y);return(S&&typeof S.then=="function"?I.resolve(S).then(function(R){return v.active?R:Pe(new oe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):x.then(function(){return S})).then(function(R){return c&&v._resolve(),v._completion.then(function(){return R})}).catch(function(R){return v._reject(R),Pe(R)})})}function Su(i,u,o){for(var c=m(i)?i.slice():[i],h=0;h<o;++h)c.push(u);return c}function Hg(i){return l(l({},i),{table:function(u){var o=i.table(u),c=o.schema,h=Object.create(null),d=[];function v(A,U,B){var Q=Gr(A),G=h[Q]=h[Q]||[],j=A==null?0:typeof A=="string"?1:A.length,L=U>0,k=l(l({},B),{name:L?"".concat(Q,"(virtual-from:").concat(B.name,")"):B.name,lowLevelIndex:B,isVirtual:L,keyTail:U,keyLength:j,extractKey:Bs(A),unique:!L&&B.unique});if(G.push(k),k.isPrimaryKey||d.push(k),j>1){var Z=j===2?A[0]:A.slice(0,j-1);v(Z,U+1,B)}return G.sort(function($,ne){return $.keyTail-ne.keyTail}),k}var y=v(c.primaryKey.keyPath,0,c.primaryKey);h[":id"]=[y];for(var p=0,S=c.indexes;p<S.length;p++){var x=S[p];v(x.keyPath,0,x)}function R(A){var U=h[Gr(A)];return U&&U[0]}function N(A,U){return{type:A.type===1?2:A.type,lower:Su(A.lower,A.lowerOpen?i.MAX_KEY:i.MIN_KEY,U),lowerOpen:!0,upper:Su(A.upper,A.upperOpen?i.MIN_KEY:i.MAX_KEY,U),upperOpen:!0}}function K(A){var U=A.query.index;return U.isVirtual?l(l({},A),{query:{index:U.lowLevelIndex,range:N(A.query.range,U.keyTail)}}):A}var D=l(l({},o),{schema:l(l({},c),{primaryKey:y,indexes:d,getIndexByKeyPath:R}),count:function(A){return o.count(K(A))},query:function(A){return o.query(K(A))},openCursor:function(A){var U=A.query.index,B=U.keyTail,Q=U.isVirtual,G=U.keyLength;if(!Q)return o.openCursor(A);function j(L){function k($){$!=null?L.continue(Su($,A.reverse?i.MAX_KEY:i.MIN_KEY,B)):A.unique?L.continue(L.key.slice(0,G).concat(A.reverse?i.MIN_KEY:i.MAX_KEY,B)):L.continue()}var Z=Object.create(L,{continue:{value:k},continuePrimaryKey:{value:function($,ne){L.continuePrimaryKey(Su($,i.MAX_KEY,B),ne)}},primaryKey:{get:function(){return L.primaryKey}},key:{get:function(){var $=L.key;return G===1?$[0]:$.slice(0,G)}},value:{get:function(){return L.value}}});return Z}return o.openCursor(K(A)).then(function(L){return L&&j(L)})}});return D}})}var jg={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Hg};function ks(i,u,o,c){return o=o||{},c=c||"",f(i).forEach(function(h){if(!b(u,h))o[c+h]=void 0;else{var d=i[h],v=u[h];if(typeof d=="object"&&typeof v=="object"&&d&&v){var y=bt(d),p=bt(v);y!==p?o[c+h]=u[h]:y==="Object"?ks(d,v,o,c+h+"."):d!==v&&(o[c+h]=u[h])}else d!==v&&(o[c+h]=u[h])}}),f(u).forEach(function(h){b(i,h)||(o[c+h]=u[h])}),o}function Is(i,u){return u.type==="delete"?u.keys:u.keys||u.values.map(i.extractKey)}var qg={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(i){return l(l({},i),{table:function(u){var o=i.table(u),c=o.schema.primaryKey,h=l(l({},o),{mutate:function(d){var v=le.trans,y=v.table(u).hook,p=y.deleting,S=y.creating,x=y.updating;switch(d.type){case"add":if(S.fire===He)break;return v._promise("readwrite",function(){return R(d)},!0);case"put":if(S.fire===He&&x.fire===He)break;return v._promise("readwrite",function(){return R(d)},!0);case"delete":if(p.fire===He)break;return v._promise("readwrite",function(){return R(d)},!0);case"deleteRange":if(p.fire===He)break;return v._promise("readwrite",function(){return N(d)},!0)}return o.mutate(d);function R(D){var A=le.trans,U=D.keys||Is(c,D);if(!U)throw new Error("Keys missing");return D=D.type==="add"||D.type==="put"?l(l({},D),{keys:U}):l({},D),D.type!=="delete"&&(D.values=r([],D.values)),D.keys&&(D.keys=r([],D.keys)),Yg(o,D,U).then(function(B){var Q=U.map(function(G,j){var L=B[j],k={onerror:null,onsuccess:null};if(D.type==="delete")p.fire.call(k,G,L,A);else if(D.type==="add"||L===void 0){var Z=S.fire.call(k,G,D.values[j],A);G==null&&Z!=null&&(G=Z,D.keys[j]=G,c.outbound||ue(D.values[j],c.keyPath,G))}else{var $=ks(L,D.values[j]),ne=x.fire.call(k,$,G,L,A);if(ne){var we=D.values[j];Object.keys(ne).forEach(function(re){b(we,re)?we[re]=ne[re]:ue(we,re,ne[re])})}}return k});return o.mutate(D).then(function(G){for(var j=G.failures,L=G.results,k=G.numFailures,Z=G.lastResult,$=0;$<U.length;++$){var ne=L?L[$]:U[$],we=Q[$];ne==null?we.onerror&&we.onerror(j[$]):we.onsuccess&&we.onsuccess(D.type==="put"&&B[$]?D.values[$]:ne)}return{failures:j,results:L,numFailures:k,lastResult:Z}}).catch(function(G){return Q.forEach(function(j){return j.onerror&&j.onerror(G)}),Promise.reject(G)})})}function N(D){return K(D.trans,D.range,1e4)}function K(D,A,U){return o.query({trans:D,values:!1,query:{index:c,range:A},limit:U}).then(function(B){var Q=B.result;return R({type:"delete",keys:Q,trans:D}).then(function(G){return G.numFailures>0?Promise.reject(G.failures[0]):Q.length<U?{failures:[],numFailures:0,lastResult:void 0}:K(D,l(l({},A),{lower:Q[Q.length-1],lowerOpen:!0}),U)})})}}});return h}})}};function Yg(i,u,o){return u.type==="add"?Promise.resolve([]):i.getMany({trans:u.trans,keys:o,cache:"immutable"})}function Vh(i,u,o){try{if(!u||u.keys.length<i.length)return null;for(var c=[],h=0,d=0;h<u.keys.length&&d<i.length;++h)ze(u.keys[h],i[d])===0&&(c.push(o?Oe(u.values[h]):u.values[h]),++d);return c.length===i.length?c:null}catch{return null}}var Lg={stack:"dbcore",level:-1,create:function(i){return{table:function(u){var o=i.table(u);return l(l({},o),{getMany:function(c){if(!c.cache)return o.getMany(c);var h=Vh(c.keys,c.trans._cache,c.cache==="clone");return h?I.resolve(h):o.getMany(c).then(function(d){return c.trans._cache={keys:c.keys,values:c.cache==="clone"?Oe(d):d},d})},mutate:function(c){return c.type!=="add"&&(c.trans._cache=null),o.mutate(c)}})}}}};function Zh(i,u){return i.trans.mode==="readonly"&&!!i.subscr&&!i.trans.explicit&&i.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function Xh(i,u){switch(i){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var Kg={stack:"dbcore",level:0,name:"Observability",create:function(i){var u=i.schema.name,o=new Sn(i.MIN_KEY,i.MAX_KEY);return l(l({},i),{transaction:function(c,h,d){if(le.subscr&&h!=="readonly")throw new oe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(le.querier));return i.transaction(c,h,d)},table:function(c){var h=i.table(c),d=h.schema,v=d.primaryKey,y=d.indexes,p=v.extractKey,S=v.outbound,x=v.autoIncrement&&y.filter(function(D){return D.compound&&D.keyPath.includes(v.keyPath)}),R=l(l({},h),{mutate:function(D){var A,U,B=D.trans,Q=D.mutatedParts||(D.mutatedParts={}),G=function(fe){var de="idb://".concat(u,"/").concat(c,"/").concat(fe);return Q[de]||(Q[de]=new Sn)},j=G(""),L=G(":dels"),k=D.type,Z=D.type==="deleteRange"?[D.range]:D.type==="delete"?[D.keys]:D.values.length<50?[Is(v,D).filter(function(fe){return fe!=null}),D.values]:[],$=Z[0],ne=Z[1],we=D.trans._cache;if(m($)){j.addKeys($);var re=k==="delete"||$.length===ne.length?Vh($,we):null;re||L.addKeys($),(re||ne)&&Gg(G,d,re,ne)}else if($){var te={from:(A=$.lower)!==null&&A!==void 0?A:i.MIN_KEY,to:(U=$.upper)!==null&&U!==void 0?U:i.MAX_KEY};L.add(te),j.add(te)}else j.add(o),L.add(o),d.indexes.forEach(function(fe){return G(fe.name).add(o)});return h.mutate(D).then(function(fe){return $&&(D.type==="add"||D.type==="put")&&(j.addKeys(fe.results),x&&x.forEach(function(de){for(var Le=D.values.map(function(zn){return de.extractKey(zn)}),ie=de.keyPath.findIndex(function(zn){return zn===v.keyPath}),nn=0,Wn=fe.results.length;nn<Wn;++nn)Le[nn][ie]=fe.results[nn];G(de.name).addKeys(Le)})),B.mutatedParts=bu(B.mutatedParts||{},Q),fe})}}),N=function(D){var A,U,B=D.query,Q=B.index,G=B.range;return[Q,new Sn((A=G.lower)!==null&&A!==void 0?A:i.MIN_KEY,(U=G.upper)!==null&&U!==void 0?U:i.MAX_KEY)]},K={get:function(D){return[v,new Sn(D.key)]},getMany:function(D){return[v,new Sn().addKeys(D.keys)]},count:N,query:N,openCursor:N};return f(K).forEach(function(D){R[D]=function(A){var U=le.subscr,B=!!U,Q=Zh(le,h)&&Xh(D,A),G=Q?A.obsSet={}:U;if(B){var j=function(re){var te="idb://".concat(u,"/").concat(c,"/").concat(re);return G[te]||(G[te]=new Sn)},L=j(""),k=j(":dels"),Z=K[D](A),$=Z[0],ne=Z[1];if(D==="query"&&$.isPrimaryKey&&!A.values?k.add(ne):j($.name||"").add(ne),!$.isPrimaryKey)if(D==="count")k.add(o);else{var we=D==="query"&&S&&A.values&&h.query(l(l({},A),{values:!1}));return h[D].apply(this,arguments).then(function(re){if(D==="query"){if(S&&A.values)return we.then(function(Le){var ie=Le.result;return L.addKeys(ie),re});var te=A.values?re.result.map(p):re.result;A.values?L.addKeys(te):k.addKeys(te)}else if(D==="openCursor"){var fe=re,de=A.values;return fe&&Object.create(fe,{key:{get:function(){return k.addKey(fe.primaryKey),fe.key}},primaryKey:{get:function(){var Le=fe.primaryKey;return k.addKey(Le),Le}},value:{get:function(){return de&&L.addKey(fe.primaryKey),fe.value}}})}return re})}}return h[D].apply(this,arguments)}}),R}})}};function Gg(i,u,o,c){function h(d){var v=i(d.name||"");function y(S){return S!=null?d.extractKey(S):null}var p=function(S){return d.multiEntry&&m(S)?S.forEach(function(x){return v.addKey(x)}):v.addKey(S)};(o||c).forEach(function(S,x){var R=o&&y(o[x]),N=c&&y(c[x]);ze(R,N)!==0&&(R!=null&&p(R),N!=null&&p(N))})}u.indexes.forEach(h)}function $h(i,u,o){if(o.numFailures===0)return u;if(u.type==="deleteRange")return null;var c=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(o.numFailures===c)return null;var h=l({},u);return m(h.keys)&&(h.keys=h.keys.filter(function(d,v){return!(v in o.failures)})),"values"in h&&m(h.values)&&(h.values=h.values.filter(function(d,v){return!(v in o.failures)})),h}function Qg(i,u){return u.lower===void 0?!0:u.lowerOpen?ze(i,u.lower)>0:ze(i,u.lower)>=0}function Vg(i,u){return u.upper===void 0?!0:u.upperOpen?ze(i,u.upper)<0:ze(i,u.upper)<=0}function Ps(i,u){return Qg(i,u)&&Vg(i,u)}function kh(i,u,o,c,h,d){if(!o||o.length===0)return i;var v=u.query.index,y=v.multiEntry,p=u.query.range,S=c.schema.primaryKey,x=S.extractKey,R=v.extractKey,N=(v.lowLevelIndex||v).extractKey,K=o.reduce(function(A,U){var B=A,Q=[];if(U.type==="add"||U.type==="put")for(var G=new Sn,j=U.values.length-1;j>=0;--j){var L=U.values[j],k=x(L);if(!G.hasKey(k)){var Z=R(L);(y&&m(Z)?Z.some(function(te){return Ps(te,p)}):Ps(Z,p))&&(G.addKey(k),Q.push(L))}}switch(U.type){case"add":{var $=new Sn().addKeys(u.values?A.map(function(te){return x(te)}):A);B=A.concat(u.values?Q.filter(function(te){var fe=x(te);return $.hasKey(fe)?!1:($.addKey(fe),!0)}):Q.map(function(te){return x(te)}).filter(function(te){return $.hasKey(te)?!1:($.addKey(te),!0)}));break}case"put":{var ne=new Sn().addKeys(U.values.map(function(te){return x(te)}));B=A.filter(function(te){return!ne.hasKey(u.values?x(te):te)}).concat(u.values?Q:Q.map(function(te){return x(te)}));break}case"delete":var we=new Sn().addKeys(U.keys);B=A.filter(function(te){return!we.hasKey(u.values?x(te):te)});break;case"deleteRange":var re=U.range;B=A.filter(function(te){return!Ps(x(te),re)});break}return B},i);if(K===i)return i;var D=function(A,U){return ze(N(A),N(U))||ze(x(A),x(U))};return K.sort(u.direction==="prev"||u.direction==="prevunique"?function(A,U){return D(U,A)}:D),u.limit&&u.limit<1/0&&(K.length>u.limit?K.length=u.limit:i.length===u.limit&&K.length<u.limit&&(h.dirty=!0)),d?Object.freeze(K):K}function Ih(i,u){return ze(i.lower,u.lower)===0&&ze(i.upper,u.upper)===0&&!!i.lowerOpen==!!u.lowerOpen&&!!i.upperOpen==!!u.upperOpen}function Zg(i,u,o,c){if(i===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var h=ze(i,u);if(h===0){if(o&&c)return 0;if(o)return 1;if(c)return-1}return h}function Xg(i,u,o,c){if(i===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var h=ze(i,u);if(h===0){if(o&&c)return 0;if(o)return-1;if(c)return 1}return h}function $g(i,u){return Zg(i.lower,u.lower,i.lowerOpen,u.lowerOpen)<=0&&Xg(i.upper,u.upper,i.upperOpen,u.upperOpen)>=0}function kg(i,u,o,c){var h,d=Ja["idb://".concat(i,"/").concat(u)];if(!d)return[];var v=d.queries[o];if(!v)return[null,!1,d,null];var y=c.query?c.query.index.name:null,p=v[y||""];if(!p)return[null,!1,d,null];switch(o){case"query":var S=(h=c.direction)!==null&&h!==void 0?h:"next",x=p.find(function(K){var D;return K.req.limit===c.limit&&K.req.values===c.values&&((D=K.req.direction)!==null&&D!==void 0?D:"next")===S&&Ih(K.req.query.range,c.query.range)});if(x)return[x,!0,d,p];var R=p.find(function(K){var D,A="limit"in K.req?K.req.limit:1/0;return A>=c.limit&&((D=K.req.direction)!==null&&D!==void 0?D:"next")===S&&(c.values?K.req.values:!0)&&$g(K.req.query.range,c.query.range)});return[R,!1,d,p];case"count":var N=p.find(function(K){return Ih(K.req.query.range,c.query.range)});return[N,!!N,d,p]}}function Ig(i,u,o,c){i.subscribers.add(o),c.addEventListener("abort",function(){i.subscribers.delete(o),i.subscribers.size===0&&Pg(i,u)})}function Pg(i,u){setTimeout(function(){i.subscribers.size===0&&rn(u,i)},3e3)}var Jg={stack:"dbcore",level:0,name:"Cache",create:function(i){var u=i.schema.name,o=l(l({},i),{transaction:function(c,h,d){var v=i.transaction(c,h,d);if(h==="readwrite"){var y=new AbortController,p=y.signal,S=function(x){return function(){if(y.abort(),h==="readwrite"){for(var R=new Set,N=0,K=c;N<K.length;N++){var D=K[N],A=Ja["idb://".concat(u,"/").concat(D)];if(A){var U=i.table(D),B=A.optimisticOps.filter(function(de){return de.trans===v});if(v._explicit&&x&&v.mutatedParts)for(var Q=0,G=Object.values(A.queries.query);Q<G.length;Q++)for(var j=G[Q],L=0,k=j.slice();L<k.length;L++){var Z=k[L];Qs(Z.obsSet,v.mutatedParts)&&(rn(j,Z),Z.subscribers.forEach(function(de){return R.add(de)}))}else if(B.length>0){A.optimisticOps=A.optimisticOps.filter(function(de){return de.trans!==v});for(var $=0,ne=Object.values(A.queries.query);$<ne.length;$++)for(var j=ne[$],we=0,re=j.slice();we<re.length;we++){var Z=re[we];if(Z.res!=null&&v.mutatedParts)if(x&&!Z.dirty){var te=Object.isFrozen(Z.res),fe=kh(Z.res,Z.req,B,U,Z,te);Z.dirty?(rn(j,Z),Z.subscribers.forEach(function(ie){return R.add(ie)})):fe!==Z.res&&(Z.res=fe,Z.promise=I.resolve({result:fe}))}else Z.dirty&&rn(j,Z),Z.subscribers.forEach(function(ie){return R.add(ie)})}}}}R.forEach(function(de){return de()})}}};v.addEventListener("abort",S(!1),{signal:p}),v.addEventListener("error",S(!1),{signal:p}),v.addEventListener("complete",S(!0),{signal:p})}return v},table:function(c){var h=i.table(c),d=h.schema.primaryKey,v=l(l({},h),{mutate:function(y){var p=le.trans;if(d.outbound||p.db._options.cache==="disabled"||p.explicit||p.idbtrans.mode!=="readwrite")return h.mutate(y);var S=Ja["idb://".concat(u,"/").concat(c)];if(!S)return h.mutate(y);var x=h.mutate(y);return(y.type==="add"||y.type==="put")&&(y.values.length>=50||Is(d,y).some(function(R){return R==null}))?x.then(function(R){var N=l(l({},y),{values:y.values.map(function(D,A){var U;if(R.failures[A])return D;var B=!((U=d.keyPath)===null||U===void 0)&&U.includes(".")?Oe(D):l({},D);return ue(B,d.keyPath,R.results[A]),B})}),K=$h(S,N,R);S.optimisticOps.push(K),queueMicrotask(function(){return y.mutatedParts&&Eu(y.mutatedParts)})}):(S.optimisticOps.push(y),y.mutatedParts&&Eu(y.mutatedParts),x.then(function(R){if(R.numFailures>0){rn(S.optimisticOps,y);var N=$h(S,y,R);N&&S.optimisticOps.push(N),y.mutatedParts&&Eu(y.mutatedParts)}}),x.catch(function(){rn(S.optimisticOps,y),y.mutatedParts&&Eu(y.mutatedParts)})),x},query:function(y){var p;if(!Zh(le,h)||!Xh("query",y))return h.query(y);var S=((p=le.trans)===null||p===void 0?void 0:p.db._options.cache)==="immutable",x=le,R=x.requery,N=x.signal,K=kg(u,c,"query",y),D=K[0],A=K[1],U=K[2],B=K[3];if(D&&A)D.obsSet=y.obsSet;else{var Q=h.query(y).then(function(G){var j=G.result;if(D&&(D.res=j),S){for(var L=0,k=j.length;L<k;++L)Object.freeze(j[L]);Object.freeze(j)}return G}).catch(function(G){return B&&D&&rn(B,D),Promise.reject(G)});D={obsSet:y.obsSet,promise:Q,subscribers:new Set,type:"query",req:y,dirty:!1},B?B.push(D):(B=[D],U||(U=Ja["idb://".concat(u,"/").concat(c)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),U.queries.query[y.query.index.name||""]=B)}return Ig(D,B,R,N),D.promise.then(function(G){var j=kh(G.result,y,U==null?void 0:U.optimisticOps,h,D,S);return{result:S?j:Oe(j)}})}});return v}});return o}};function Tu(i,u){return new Proxy(i,{get:function(o,c,h){return c==="db"?u:Reflect.get(o,c,h)}})}var qt=function(){function i(u,o){var c=this;this._middlewares={},this.verno=0;var h=i.dependencies;this._options=o=l({addons:i.addons,autoOpen:!0,indexedDB:h.indexedDB,IDBKeyRange:h.IDBKeyRange,cache:"cloned",maxConnections:wh},o),this._deps={indexedDB:o.indexedDB,IDBKeyRange:o.IDBKeyRange};var d=o.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var v={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:He,dbReadyPromise:null,cancelOpen:He,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:o.autoOpen};v.dbReadyPromise=new I(function(p){v.dbReadyResolve=p}),v.openCanceller=new I(function(p,S){v.cancelOpen=S}),this._state=v,this.name=u,this.on=qr(this,"populate","blocked","versionchange","close",{ready:[vs,He]}),this.once=function(p,S){var x=function(){for(var R=[],N=0;N<arguments.length;N++)R[N]=arguments[N];c.on(p).unsubscribe(x),S.apply(c,R)};return c.on(p,x)},this.on.ready.subscribe=X(this.on.ready.subscribe,function(p){return function(S,x){i.vip(function(){var R=c._state;if(R.openComplete)R.dbOpenError||I.resolve().then(S),x&&p(S);else if(R.onReadyBeingFired)R.onReadyBeingFired.push(S),x&&p(S);else{p(S);var N=c;x||p(function K(){N.on.ready.unsubscribe(S),N.on.ready.unsubscribe(K)})}})}}),this.Collection=lg(this),this.Table=ng(this),this.Transaction=hg(this),this.Version=xg(this),this.WhereClause=cg(this),this.on("versionchange",function(p){p.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(c.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(c.name,"'. Closing db now to resume the delete request.")),c.close({disableAutoOpen:!1})}),this.on("blocked",function(p){!p.newVersion||p.newVersion<p.oldVersion?console.warn("Dexie.delete('".concat(c.name,"') was blocked")):console.warn("Upgrade '".concat(c.name,"' blocked by other connection holding version ").concat(p.oldVersion/10))}),this._maxKey=Kr(o.IDBKeyRange),this._createTransaction=function(p,S,x,R){return new c.Transaction(p,S,x,c._options.chromeTransactionDurability,R)},this._fireOnBlocked=function(p){c.on("blocked").fire(p),Qr.toArray().filter(function(S){return S.name===c.name&&S!==c&&!S._state.vcFired}).map(function(S){return S.on("versionchange").fire(p)})},this.use(Lg),this.use(Jg),this.use(Kg),this.use(jg),this.use(qg);var y=new Proxy(this,{get:function(p,S,x){if(S==="_vip")return!0;if(S==="table")return function(N){return Tu(c.table(N),y)};var R=Reflect.get(p,S,x);return R instanceof Dh?Tu(R,y):S==="tables"?R.map(function(N){return Tu(N,y)}):S==="_createTransaction"?function(){var N=R.apply(this,arguments);return Tu(N,y)}:R}});this.vip=y,d.forEach(function(p){return p(c)})}return i.prototype.version=function(u){if(isNaN(u)||u<.1)throw new oe.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new oe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var o=this._versions,c=o.filter(function(h){return h._cfg.version===u})[0];return c||(c=new this.Version(u),o.push(c),o.sort(bg),c.stores({}),this._state.autoSchema=!1,c)},i.prototype._whenReady=function(u){var o=this;return this.idbdb&&(this._state.openComplete||le.letThrough||this._vip)?u():new I(function(c,h){if(o._state.openComplete)return h(new oe.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen){h(new oe.DatabaseClosed);return}o.open().catch(He)}o._state.dbReadyPromise.then(c,h)}).then(u)},i.prototype.use=function(u){var o=u.stack,c=u.create,h=u.level,d=u.name;d&&this.unuse({stack:o,name:d});var v=this._middlewares[o]||(this._middlewares[o]=[]);return v.push({stack:o,create:c,level:h??10,name:d}),v.sort(function(y,p){return y.level-p.level}),this},i.prototype.unuse=function(u){var o=u.stack,c=u.name,h=u.create;return o&&this._middlewares[o]&&(this._middlewares[o]=this._middlewares[o].filter(function(d){return h?d.create!==h:c?d.name!==c:!1})),this},i.prototype.open=function(){var u=this;return ka(Ht,function(){return Bg(u)})},i.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(Qr.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new I(function(o){u.dbReadyResolve=o}),u.openCanceller=new I(function(o,c){u.cancelOpen=c}))},i.prototype.close=function(u){var o=u===void 0?{disableAutoOpen:!0}:u,c=o.disableAutoOpen,h=this._state;c?(h.isBeingOpened&&h.cancelOpen(new oe.DatabaseClosed),this._close(),h.autoOpen=!1,h.dbOpenError=new oe.DatabaseClosed):(this._close(),h.autoOpen=this._options.autoOpen||h.isBeingOpened,h.openComplete=!1,h.dbOpenError=null)},i.prototype.delete=function(u){var o=this;u===void 0&&(u={disableAutoOpen:!0});var c=arguments.length>0&&typeof arguments[0]!="object",h=this._state;return new I(function(d,v){var y=function(){o.close(u);var p=o._deps.indexedDB.deleteDatabase(o.name);p.onsuccess=Ze(function(){Mg(o._deps,o.name),d()}),p.onerror=ct(v),p.onblocked=o._fireOnBlocked};if(c)throw new oe.InvalidArgument("Invalid closeOptions argument to db.delete()");h.isBeingOpened?h.dbReadyPromise.then(y):y()})},i.prototype.backendDB=function(){return this.idbdb},i.prototype.isOpen=function(){return this.idbdb!==null},i.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},i.prototype.hasFailed=function(){return this._state.dbOpenError!==null},i.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(i.prototype,"tables",{get:function(){var u=this;return f(this._allTables).map(function(o){return u._allTables[o]})},enumerable:!1,configurable:!0}),i.prototype.transaction=function(){var u=Ug.apply(this,arguments);return this._transaction.apply(this,u)},i.prototype._transaction=function(u,o,c){var h=this,d=le.trans;(!d||d.db!==this||u.indexOf("!")!==-1)&&(d=null);var v=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var y,p;try{if(p=o.map(function(x){var R=x instanceof h.Table?x.name:x;if(typeof R!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return R}),u=="r"||u===Os)y=Os;else if(u=="rw"||u==xs)y=xs;else throw new oe.InvalidArgument("Invalid transaction mode: "+u);if(d){if(d.mode===Os&&y===xs)if(v)d=null;else throw new oe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");d&&p.forEach(function(x){if(d&&d.storeNames.indexOf(x)===-1)if(v)d=null;else throw new oe.SubTransaction("Table "+x+" not included in parent transaction.")}),v&&d&&!d.active&&(d=null)}}catch(x){return d?d._promise(null,function(R,N){N(x)}):Pe(x)}var S=Qh.bind(null,this,y,p,d,c);return d?d._promise(y,S,"lock"):le.trans?ka(le.transless,function(){return h._whenReady(S)}):this._whenReady(S)},i.prototype.table=function(u){if(!b(this._allTables,u))throw new oe.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},i}(),Fg=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Wg=function(){function i(u){this._subscribe=u}return i.prototype.subscribe=function(u,o,c){return this._subscribe(!u||typeof u=="function"?{next:u,error:o,complete:c}:u)},i.prototype[Fg]=function(){return this},i}(),wu;try{wu={indexedDB:s.indexedDB||s.mozIndexedDB||s.webkitIndexedDB||s.msIndexedDB,IDBKeyRange:s.IDBKeyRange||s.webkitIDBKeyRange}}catch{wu={indexedDB:null,IDBKeyRange:null}}function Ph(i){var u=!1,o,c=new Wg(function(h){var d=Qa(i);function v(B){var Q=Al();try{d&&Ml();var G=ta(i,B);return d&&(G=G.finally(aa)),G}finally{Q&&Rl()}}var y=!1,p,S={},x={},R={get closed(){return y},unsubscribe:function(){y||(y=!0,p&&p.abort(),N&&ia.storagemutated.unsubscribe(A))}};h.start&&h.start(R);var N=!1,K=function(){return _s(U)};function D(){return Qs(x,S)}var A=function(B){bu(S,B),D()&&K()},U=function(){if(!(y||!wu.indexedDB)){S={};var B={};p&&p.abort(),p=new AbortController;var Q={subscr:B,signal:p.signal,requery:K,querier:i,trans:null},G=v(Q);N||(ia.storagemutated.subscribe(A),N=!0),Promise.resolve(G).then(function(j){u=!0,o=j,!(y||Q.signal.aborted)&&(D()?K():(x=B,D()?K():(S={},_s(function(){return!y&&h.next&&h.next(j)}))))},function(j){y||Q.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(j==null?void 0:j.name)||y||_s(function(){y||h.error&&h.error(j)}))})}};return setTimeout(K,0),R});return c.hasValue=function(){return u},c.getValue=function(){return o},c}var Fa=qt;T(Fa,l(l({},Ji),{delete:function(i){var u=new Fa(i,{addons:[]});return u.delete()},exists:function(i){return new Fa(i,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(i){try{return Ag(Fa.dependencies).then(i)}catch{return Pe(new oe.MissingAPI)}},defineClass:function(){function i(u){g(this,u)}return i},ignoreTransaction:function(i){return le.trans?ka(le.transless||Ht,i):i()},vip:Ls,async:function(i){return function(){try{var u=$s(i.apply(this,arguments));return!u||typeof u.then!="function"?I.resolve(u):u}catch(o){return Pe(o)}}},spawn:function(i,u,o){try{var c=$s(i.apply(o,u||[]));return!c||typeof c.then!="function"?I.resolve(c):c}catch(h){return Pe(h)}},currentTransaction:{get:function(){return le.trans||null}},waitFor:function(i,u){var o=I.resolve(typeof i=="function"?Fa.ignoreTransaction(i):i).timeout(u||6e4);return le.trans?le.trans.waitFor(o):o},Promise:I,debug:{get:function(){return Et},set:function(i){hh(i)}},derive:P,extend:g,props:T,override:X,Events:qr,on:ia,liveQuery:Ph,extendObservabilitySet:bu,getByKeyPath:ge,setByKeyPath:ue,delByKeyPath:En,shallowClone:Rn,deepClone:Oe,getObjectDiff:ks,cmp:ze,asap:F,minKey:Cs,addons:[],connections:{get:Qr.toArray},errnames:ms,dependencies:wu,cache:Ja,semVer:Sh,version:Sh.split(".").map(function(i){return parseInt(i)}).reduce(function(i,u,o){return i+u/Math.pow(10,o*2)})})),Fa.maxKey=Kr(Fa.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(ia(hu,function(i){if(!ua){var u;u=new CustomEvent(Rs,{detail:i}),ua=!0,dispatchEvent(u),ua=!1}}),addEventListener(Rs,function(i){var u=i.detail;ua||Js(u)}));function Js(i){var u=ua;try{ua=!0,ia.storagemutated.fire(i),Xs(i,!0)}finally{ua=u}}var ua=!1,oa,Fs=function(){};typeof BroadcastChannel<"u"&&(Fs=function(){oa=new BroadcastChannel(Rs),oa.onmessage=function(i){return i.data&&Js(i.data)}},Fs(),typeof oa.unref=="function"&&oa.unref(),ia(hu,function(i){ua||oa.postMessage(i)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(i){if(!qt.disableBfCache&&i.persisted){Et&&console.debug("Dexie: handling persisted pagehide"),oa==null||oa.close();for(var u=0,o=Qr.toArray();u<o.length;u++){var c=o[u];c.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(i){!qt.disableBfCache&&i.persisted&&(Et&&console.debug("Dexie: handling persisted pageshow"),Fs(),Js({all:new Sn(-1/0,[[]])}))}));function e2(i){return new jr({add:i})}function n2(i){return new jr({remove:i})}function t2(i,u){return new jr({replacePrefix:[i,u]})}I.rejectionMapper=Up,hh(Et);var a2=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:wh,Dexie:qt,Entity:zh,PropModification:jr,RangeSet:Sn,add:e2,cmp:ze,default:qt,liveQuery:Ph,mergeRanges:Zr,rangesOverlap:Yh,remove:n2,replacePrefix:t2});return l(qt,a2,{default:qt}),qt})})(zp);var i5=zp.exports;const Pf=u2(i5),Zm=Symbol.for("Dexie"),Go=globalThis[Zm]||(globalThis[Zm]=Pf);if(Pf.semVer!==Go.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Pf.semVer} and ${Go.semVer}`);const{liveQuery:IT,mergeRanges:PT,rangesOverlap:JT,RangeSet:FT,cmp:WT,Entity:ew,PropModification:nw,replacePrefix:tw,add:aw,remove:lw,DexieYProvider:rw}=Go;class u5 extends Go{constructor(){super("bpc");Jh(this,"plans");this.version(1).stores({plans:"id, updatedAt"})}}const Na=new u5;function sh(){return new Date().toISOString()}function Cp(e,n=""){const t=sh();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}async function o5(){return(await Na.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function s5(e){return Na.plans.get(e)}async function c5(e){const n=Cp(d5(),e);return await Na.plans.put(n),n}async function f5(e,n){const t=await Na.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:sh()};return await Na.plans.put(a),a}function h5(){const e={};for(const n of _p){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function d5(){return crypto.randomUUID()}const m5=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"opportunity-analysis",title:{zh:"機會分析",en:"Opportunity Analysis"},lessons:[],plannedLessons:["s1.11-opportunity-analysis"],fields:[]},{id:"revenue-stream",title:{zh:"收入流：誰付錢、付什麼",en:"Revenue Stream: Who Pays, and For What"},lessons:["s1.01-who-pays"],fields:["product.stream.1.name"]},{id:"bundling",title:{zh:"價值綑綁",en:"Bundling"},lessons:["s1.02-bundling"],fields:[]},{id:"component-price",title:{zh:"元件單價",en:"Price per Component"},lessons:["s1.02-bundling"],fields:["product.stream.1.element.mainProduct.price"]},{id:"gross-margin",title:{zh:"毛利率",en:"Gross Profit Margin"},lessons:["s1.03-margin-is-a-choice"],fields:["product.stream.1.element.mainProduct.grossMargin.1"]},{id:"price-change",title:{zh:"價格變動",en:"Price Change"},lessons:["s1.04-price-level-vs-trajectory"],fields:["product.stream.1.element.mainProduct.priceChange.2"]},{id:"pricing-model",title:{zh:"收費模式",en:"Pricing Model"},lessons:["s1.06-renewal-math","s1.07-renewal-leverage"],plannedLessons:["s1.12-pricing-model"],fields:["product.stream.1.renewalRate"]},{id:"net-realization",title:{zh:"淨實現",en:"Net Realization"},lessons:["s1.05-net-realization","s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"],crossListedWith:"net-realization"}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],v5=`---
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
`,y5=`---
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
`,p5=`---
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
`,g5=`---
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
`,b5=`---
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
`,E5=`---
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
`,S5=`---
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
`,T5=`---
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
`,w5=`---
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
`,_5=`---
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
`,z5=`---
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
`,C5=`---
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
`,O5=`---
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
`,x5=`---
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
`,D5=`---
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
`,A5=`---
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
`,R5=`---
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
`,M5=`---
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
`,N5=`---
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
`,B5=`---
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
`,U5=`---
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
`,H5=`---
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
`,j5=`---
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
`,q5=`---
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
`,Y5=`---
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
`,L5=`---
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
`;function K5(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function fo(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const Jf=/^([^:]+):\s*(.*)$/;function Op(e,n,t){return e[n].text.startsWith("- ")?Q5(e,n,t):G5(e,n,t)}function G5(e,n,t){const a={};let l=n;for(;l<e.length&&e[l].indent===t&&!e[l].text.startsWith("- ");){const r=Jf.exec(e[l].text);if(!r)break;const s=r[1].trim();if(r[2]!==""){a[s]=fo(r[2]),l+=1;continue}const f=e[l+1];if(f&&f.indent>t){const[m,g]=Op(e,l+1,f.indent);a[s]=m,l=g}else a[s]="",l+=1}return[a,l]}function Q5(e,n,t){const a=[];let l=n;for(;l<e.length&&e[l].indent===t&&e[l].text.startsWith("- ");){const r=e[l].text.slice(2).trim(),s=Jf.exec(r);if(!s){a.push(fo(r)),l+=1;continue}const f={[s[1].trim()]:fo(s[2])};l+=1;const m=t+2;for(;l<e.length&&e[l].indent===m&&!e[l].text.startsWith("- ");){const g=Jf.exec(e[l].text);if(!g)break;f[g[1].trim()]=fo(g[2]),l+=1}a.push(f)}return[a,l]}function V5(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=Op(K5(n[1]),0,0),a=f=>typeof f=="string"?f:"",l=f=>{const m=f??{};return{zh:a(m.zh),en:a(m.en)}},r=f=>{const m=a(f),g=Number(m);return m!==""&&Number.isFinite(g)?g:0},s=f=>Array.isArray(f)?f.map(a):[];return{id:a(t.id),session:r(t.session),order:r(t.order),title:l(t.title),drivers:s(t.drivers),runtimeMinutes:r(t.runtimeMinutes),learningOutcome:l(t.learningOutcome),body:n[2].trim()}}const Z5=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":v5,"../../content/s1-product/s1.02-bundling.mdx":y5,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":p5,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":g5,"../../content/s1-product/s1.05-net-realization.mdx":b5,"../../content/s1-product/s1.06-renewal-math.mdx":E5,"../../content/s1-product/s1.07-renewal-leverage.mdx":S5,"../../content/s1-product/s1.08-rd-investment.mdx":T5,"../../content/s1-product/s1.09-team-and-span.mdx":w5,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":_5,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":z5,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":C5,"../../content/s2-gtm/s2.03-sales-ramp.mdx":O5,"../../content/s2-gtm/s2.04-channel-discount.mdx":x5,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":D5,"../../content/s2-gtm/s2.06-marketing-floor.mdx":A5,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":R5,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":M5,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":N5,"../../content/s3-mgmt/s3.02-span-of-control.mdx":B5,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":U5,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":H5,"../../content/s3-mgmt/s3.05-depreciation.mdx":j5,"../../content/s3-mgmt/s3.06-discount-rate.mdx":q5,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":Y5,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":L5}),xp=Object.values(Z5).map(V5).sort((e,n)=>e.session-n.session||e.order-n.order);function Ff(e){return xp.filter(n=>n.session===e)}const X5=new Map(xp.map(e=>[e.id,e.session]));function $5(e,n){const t=e[n];return t==="read"||t==="done"}function k5(e){const n=X5.get(e);if(n!==1&&n!==2&&n!==3)return;const a=Ff(n).findIndex(l=>l.id===e);if(!(a<0))return{session:n,unitIndex:a}}function I5(e,n){var f;const t=e.fields.length,a=e.fields.filter(m=>n.values[m]!==void 0).length,l=(((f=e.plannedLessons)==null?void 0:f.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:l};const r=e.lessons.every(m=>$5(n.progress,m));return{status:r&&a===t?"done":a>0||r?"partial":"todo",filled:a,total:t,planned:l}}function Xm(e){return!e.progress.planned&&e.item.crossListedWith===void 0}function P5(e,n){const t=e.map(m=>{const g=m.items.map(z=>({item:z,progress:I5(z,n),target:z.lessons.length>0?k5(z.lessons[0]):void 0})),_=g.filter(Xm);return{section:m,rows:g,done:_.filter(z=>z.progress.status==="done").length,total:_.length}}),a=t.flatMap(m=>m.rows).filter(Xm),l=a.filter(m=>m.progress.status==="done").length,r=a.length,s=r===0?0:Math.round(l/r*100),f=a.find(m=>m.progress.status!=="done"&&m.target!==void 0)??null;return{sections:t,overallDone:l,overallTotal:r,overallPct:s,next:f}}const J5={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},F5={done:"已完成",partial:"進行中",todo:"未開始"};function W5({progress:e,values:n,onOpenItem:t}){const a=P5(m5,{progress:e,values:n});return O.jsxs("div",{className:"shell",children:[O.jsxs("main",{className:"shell-main",children:[O.jsxs("h1",{children:["商業計畫課程 ",O.jsx("span",{className:"shell-brand-en",children:"Business Plan Course"})]}),O.jsxs("p",{children:["總進度 ",O.jsxs("strong",{children:[a.overallPct,"%"]}),"（",a.overallDone," / ",a.overallTotal," 項完成）"]}),O.jsx("div",{role:"progressbar","aria-label":"總進度","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":a.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:O.jsx("div",{style:{width:`${a.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),a.next!==null&&a.next.target!==void 0&&O.jsx("p",{style:{marginTop:16},children:O.jsxs("button",{onClick:()=>t(a.next.target),children:["下一步：",a.next.item.title.zh]})}),a.sections.map(l=>O.jsxs("section",{style:{marginTop:24},children:[O.jsxs("h2",{children:[l.section.title.zh," ",O.jsx("span",{className:"shell-brand-en",children:l.section.title.en})," ","（",l.done," / ",l.total,"）"]}),O.jsx("ul",{style:{listStyle:"none",padding:0,margin:0},children:l.rows.map(r=>O.jsx(eT,{row:r,onOpenItem:t},r.item.id))})]},l.section.id))]}),O.jsx("footer",{className:"shell-footer",children:O.jsx("span",{children:"本機為主：你的資料只存在這台裝置。"})})]})}function eT({row:e,onOpenItem:n}){const{item:t,progress:a,target:l}=e,r=a.planned||l===void 0,s=a.planned?"施工中":a.total>0?`欄位 ${a.filled} / ${a.total}`:"";return O.jsx("li",{style:{margin:"2px 0"},children:O.jsxs("button",{disabled:r,"aria-label":`${t.title.zh}：${F5[a.status]??a.status}`,onClick:()=>{l!==void 0&&n(l)},style:{display:"flex",gap:8,alignItems:"baseline",width:"100%",maxWidth:480,textAlign:"left",padding:"6px 10px",opacity:r?.55:1},children:[O.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:J5[a.status]??"#cbd5e1",flex:"none",alignSelf:"center"}}),O.jsxs("span",{children:[t.title.zh," ",O.jsx("small",{className:"shell-brand-en",children:t.title.en})]}),s!==""&&O.jsx("span",{style:{marginInlineStart:"auto",whiteSpace:"nowrap"},children:s})]})})}const nT="@session",tT="zh";function W(e,n){return e[n]}function Dp(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))Dp(n);return Object.freeze(e)}const ee=Dp({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{previous:{zh:"上一場",en:"Previous session"},next:{zh:"下一場",en:"Next session"},finish:{zh:"看結果",en:"See the result"},unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},why:{zh:"為什麼問這個",en:"Why we ask"},range:{zh:"可填範圍",en:"Allowed range"},benchmark:{zh:"業界參考",en:"Industry benchmark"},unverified:{zh:"未驗證",en:"Unverified"},leverage:{zh:"高槓桿",en:"High leverage"},leverageHint:{zh:"這個數字對結果影響很大，值得多花時間。",en:"This number moves the result a lot. Worth your time."},defaults:{zh:"預設",en:"Default"},reset:{zh:"還原預設",en:"Reset to default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});function Ya({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:l,className:r,hint:s}){const f=[a?l:void 0,s!==void 0?`${String(e)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return O.jsxs(O.Fragment,{children:[O.jsx("button",{type:t,className:["touch-target",r].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":f===""?void 0:f,children:e}),s!==void 0&&O.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:s})]})}const da=[1,2,3],aT={1:ee.sessions.s1,2:ee.sessions.s2,3:ee.sessions.s3};function lT({current:e,lang:n,blocked:t,reached:a,onGo:l}){const r=t.has(e);return O.jsxs("nav",{className:"session-nav","aria-label":W(ee.a11y.mainNav,n),children:[O.jsx("ol",{className:"session-list",children:da.filter(s=>s<=a).map(s=>O.jsx("li",{children:O.jsxs("button",{type:"button",className:["session-pill",s===e?"session-pill-current":"",t.has(s)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>l(s),"aria-current":s===e?"step":void 0,children:[W(aT[s],n),t.has(s)&&O.jsxs("span",{className:"session-flag",children:[" · ",W(ee.nav.blocked,n)]})]})},s))}),O.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?W(ee.nav.blocked,n):""})]})}function rT({lang:e,isFirst:n,isLast:t,nextBlocked:a,nextBlockedReason:l,onPrevious:r,onNext:s}){const f="next-blocked-reason";return O.jsxs("div",{className:"session-step",children:[O.jsx(Ya,{onClick:r,disabled:n,children:W(ee.nav.previous,e)}),O.jsx(Ya,{onClick:s,disabled:a,describedBy:a?f:void 0,children:W(t?ee.nav.finish:ee.nav.next,e)}),O.jsx("span",{id:f,className:"nav-status",role:"status","aria-live":"polite",children:a?l??"":""})]})}function hs({children:e,labelledBy:n,className:t,as:a="section"}){const l=a;return O.jsx(l,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const $m=e=>{let n;const t=new Set,a=(g,_)=>{const z=typeof g=="function"?g(n):g;if(!Object.is(z,n)){const b=n;n=_??(typeof z!="object"||z===null)?z:Object.assign({},n,z),t.forEach(T=>T(n,b))}},l=()=>n,f={setState:a,getState:l,getInitialState:()=>m,subscribe:g=>(t.add(g),()=>t.delete(g))},m=n=e(a,l,f);return f},iT=e=>e?$m(e):$m;function uT(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function oT(e){return uT(e.values,e.saved)}function sT(e){return iT()((t,a)=>({planId:e,values:{},saved:{},loading:!0,error:null,setValue(l,r){const s={...a().values,[l]:r};t({values:s})},reset(l){const{values:r,saved:s}=a();if(!(l in r))return;const f={...r};l in s?f[l]=s[l]:delete f[l],t({values:f})},async load(){try{const l=await Na.plans.get(e),r={...(l==null?void 0:l.values)??{}};t({values:r,saved:{...r},loading:!1,error:null})}catch(l){t({loading:!1,error:l instanceof Error?l.message:String(l)})}},async save(){const{planId:l,values:r}=a();try{const m={...await Na.plans.get(l)??Cp(l),values:{...r},updatedAt:sh()};await Na.plans.put(m),t({saved:{...r},error:null})}catch(s){throw t({error:s instanceof Error?s.message:String(s)}),s}}}))}function cT(e){const n=be.useMemo(()=>sT(e),[e]);be.useEffect(()=>{n.getState().load()},[n]);const t=be.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,dirty:oT(t),loading:t.loading,error:t.error}}const fT="modulepreload",hT=function(e,n){return new URL(e,n).href},km={},dT=function(n,t,a){let l=Promise.resolve();if(t&&t.length>0){const s=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),m=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));l=Promise.allSettled(t.map(g=>{if(g=hT(g,a),g in km)return;km[g]=!0;const _=g.endsWith(".css"),z=_?'[rel="stylesheet"]':"";if(!!a)for(let H=s.length-1;H>=0;H--){const q=s[H];if(q.href===g&&(!_||q.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${g}"]${z}`))return;const T=document.createElement("link");if(T.rel=_?"stylesheet":fT,_||(T.as="script"),T.crossOrigin="",T.href=g,m&&T.setAttribute("nonce",m),document.head.appendChild(T),_)return new Promise((H,q)=>{T.addEventListener("load",H),T.addEventListener("error",()=>q(new Error(`Unable to preload CSS for ${g}`)))})}))}function r(s){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=s,window.dispatchEvent(f),!f.defaultPrevented)throw s}return l.then(s=>{for(const f of s||[])f.status==="rejected"&&r(f.reason);return n().catch(r)})},mT=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),vT=async e=>(await dT(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(e);function yT(e=mT,n=vT){let t=null,a=!1,l=!1,r=0,s=0;const f=new Map,m=T=>{l||(l=!0,console.warn(`[app/worker] engine worker unavailable (${T}); falling back to main-thread computation. The UI may stall on large projections.`))},g=T=>{a=!0,m(T)},_=()=>{if(a)return null;if(t!==null)return t;try{const T=e();return T.onmessage=H=>{const q=H.data;if(typeof(q==null?void 0:q.id)!="number")return;const P=f.get(q.id);P&&(f.delete(q.id),q.ok&&q.result!==void 0?P.resolve(q.result):P.reject(new Error(q.error??"engine.worker: unknown failure")))},T.onerror=H=>{g(typeof H=="object"&&H!==null&&"message"in H?String(H.message):"onerror");const q=[...f.values()];f.clear(),t=null;for(const P of q)P.reject(new Error("engine.worker: worker terminated during computation"))},t=T,T}catch(T){return g(T instanceof Error?T.message:String(T)),null}};return{computeProjection:T=>{const H=++r,P=(async()=>{const w=_();return w!==null?new Promise((E,C)=>{f.set(H,{resolve:E,reject:C}),w.postMessage({id:H,inputs:T})}):n(T)})();return Object.defineProperty(P,"requestId",{value:H,enumerable:!1}),P},terminateWorker(){const T=t;t=null;const H=[...f.values()];f.clear();for(const q of H)q.reject(new Error("engine.worker: client terminated"));try{T==null||T.terminate()}catch{}},get usingFallback(){return a},tryApply:T=>T<=s?!1:(s=T,!0)}}let Bc=null;function pT(){return Bc===null&&(Bc=yT()),Bc}const gT=250;function bT(e){const n=e.delayMs??gT;let t=null,a=0,l=0,r=!1;const s=()=>{t!==null&&(clearTimeout(t),t=null);const f=++a;l=f,Promise.resolve().then(()=>e.run(f)).then(m=>{!r&&l===f&&e.publish(m,f)},m=>{!r&&l===f&&e.fail(m,f)})};return{schedule(){r=!1,t!==null&&clearTimeout(t),t=setTimeout(s,n)},flush(){t!==null&&s()},cancel(){r=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const ET={result:null,loading:!1,error:null};function ST(e,n=pT()){let t=ET;const a=new Set;let l=null;const r=m=>{t=m;for(const g of a)g()},s=n,f=bT({delayMs:e,run:async()=>{const m=l;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const g=s.computeProjection(m);try{const _=await g;return s.tryApply(g.requestId)?_:null}catch(_){throw r({...t,loading:!1,error:TT(_)}),_}},publish:m=>{r(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{r({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){l=m,t.result===null&&r({...t,loading:!0}),f.schedule()},flush(){f.flush()},dispose(){f.cancel(),a.clear()}}}function TT(e){return e instanceof Error?e.message:String(e)}function wT(e){const n=be.useMemo(()=>ST(),[]);be.useEffect(()=>()=>n.dispose(),[n]);const t=be.useMemo(()=>JSON.stringify(e),[e]);be.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=be.useCallback(r=>n.subscribe(r),[n]),l=be.useSyncExternalStore(a,n.getSnapshot);return{result:l.result,loading:l.loading,error:l.error}}function _T({id:e,min:n,max:t,step:a,value:l,onChange:r,minLabel:s,maxLabel:f,disabled:m=!1}){return O.jsxs("div",{className:"slider-row",children:[O.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(l)?l:n,disabled:m,onChange:g=>r(Number(g.currentTarget.value)),"aria-valuetext":String(l)}),O.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[s,O.jsx("span",{className:"slider-bounds-sep",children:" → "}),f]})]})}function zT(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return CT(a/100);default:return 1}}function CT(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function OT({label:e,children:n,tone:t="neutral"}){return O.jsxs("details",{className:["tooltip",t==="warn"?"tooltip-warn":""].filter(Boolean).join(" "),children:[O.jsx("summary",{className:"tooltip-trigger",children:e}),O.jsx("div",{className:"tooltip-body",children:n})]})}const xT=[1,3,6,12,24];function Ap(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function DT(e,n){return Ap(e)?`${n}-input-term1`:`${n}-input`}function AT({driver:e,value:n,lang:t,violations:a,onChange:l,onReset:r,dense:s=!1}){const f=be.useId(),m=DT(e,f),g=`${f}-why`,_=`${f}-hint`,z=`${f}-error`,b=a.filter(w=>w.level==="error"),T=a.filter(w=>w.level==="warning"),[H,q]=e.validRange??[void 0,void 0],P=H!==void 0&&q!==void 0&&typeof n=="number";return O.jsxs("div",{"data-driver-id":e.id,className:["field",s?"field-dense":"",e.leverage==="high"?"field-high-leverage":"",b.length>0?"field-error":""].filter(Boolean).join(" "),children:[O.jsxs("div",{className:"field-head",children:[O.jsx("label",{className:"field-label",htmlFor:m,children:W(e.label,t)}),e.leverage==="high"&&O.jsx("span",{className:"leverage-tag",title:W(ee.form.leverageHint,t),children:W(ee.form.leverage,t)})]}),O.jsx("p",{className:"field-question",children:W(e.question,t)}),e.why!==void 0&&O.jsx(OT,{label:W(ee.form.why,t),children:O.jsx("p",{id:g,children:W(e.why,t)})}),O.jsx(RT,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:l,describedBy:[H!==void 0?_:"",b.length>0?z:""].filter(Boolean).join(" ")}),P&&O.jsx(_T,{id:`${f}-slider`,min:H,max:q,step:zT(e.unit,H,q),value:typeof n=="number"?n:H,onChange:l,minLabel:jl(H,e,t),maxLabel:jl(q,e,t)}),H!==void 0&&q!==void 0&&O.jsxs("p",{id:_,className:"hint",children:[W(ee.form.range,t),": ",jl(H,e,t)," –"," ",jl(q,e,t)]}),e.benchmarks!==void 0&&e.benchmarks.length>0&&O.jsx("ul",{className:"benchmarks",children:e.benchmarks.map((w,E)=>{const C=w.asOf==="unverified";return O.jsxs("li",{className:C?"benchmark-unverified":"",children:[O.jsx("span",{className:"benchmark-segment",children:w.segment})," ",O.jsxs("span",{className:"benchmark-range",children:[jl(w.range[0],e,t)," – ",jl(w.range[1],e,t)]})," ",C&&O.jsx("span",{className:"unverified-tag",children:W(ee.form.unverified,t)})]},`${w.segment}-${String(E)}`)})}),O.jsxs("div",{id:z,className:"field-messages",role:"status","aria-live":"polite",children:[b.map(w=>O.jsx("p",{className:"msg-error",children:W(w.message,t)},w.ruleId)),T.map(w=>O.jsx("p",{className:"msg-warning",children:W(w.message,t)},w.ruleId))]}),O.jsx(Ya,{onClick:r,className:"field-reset",children:W(ee.form.reset,t)})]})}function RT({driver:e,inputId:n,uid:t,value:a,lang:l,onChange:r,describedBy:s}){var f,m;if(Ap(e))return O.jsx(MT,{driver:e,inputId:n,uid:t,value:a,lang:l,onChange:r,describedBy:s});switch(e.unit){case"enum":return O.jsx("select",{id:n,value:String(a),"aria-describedby":s||void 0,onChange:g=>r(g.currentTarget.value),children:(e.enumValues??[]).map(g=>O.jsx("option",{value:g,children:g},g))});case"boolean":return O.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":s||void 0,onChange:g=>r(g.currentTarget.checked)});case"text":return O.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":s||void 0,onChange:g=>r(g.currentTarget.value)});default:return O.jsx("input",{id:n,type:"number",inputMode:"decimal",value:typeof a=="number"?a:"",min:(f=e.validRange)==null?void 0:f[0],max:(m=e.validRange)==null?void 0:m[1],step:e.unit==="percent"||e.unit==="ratio"?.01:1,"aria-describedby":s||void 0,onChange:g=>r(g.currentTarget.valueAsNumber)})}}function MT({driver:e,inputId:n,uid:t,value:a,lang:l,onChange:r,describedBy:s}){const[f,m]=e.validRange??[1,60],g=typeof a=="number"?a:Number(a),_=Number.isFinite(g)?g:f,z=xT.filter(E=>E>=f&&E<=m),b=z.includes(_),T=`${t}-term`,H=`${t}-term-other`,[q,P]=be.useState(!1),w=q||!b;return O.jsxs("div",{className:"term-control",children:[O.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":W(e.label,l),children:z.map((E,C)=>O.jsxs("label",{className:"term-choice",htmlFor:C===0?n:`${t}-term${E}`,children:[O.jsx("input",{id:C===0?n:`${t}-term${E}`,type:"radio",name:T,value:E,checked:!w&&_===E,onChange:()=>{P(!1),r(E)}}),O.jsx("span",{className:"term-choice-text",children:E})]},E))}),O.jsxs("div",{className:"term-escape",children:[O.jsxs("label",{className:"term-escape-label",htmlFor:H,children:[O.jsx("input",{id:H,type:"radio",name:T,checked:w,onChange:()=>P(!0)}),O.jsx("span",{children:W(ee.form.other,l)})]}),O.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",min:f,max:m,step:1,value:w?_:"",disabled:!w,"aria-label":`${W(ee.form.other,l)} — ${W(ee.form.range,l)} ${f}–${m}`,"aria-describedby":s||void 0,onChange:E=>r(E.currentTarget.valueAsNumber)}),O.jsx("span",{className:"hint","aria-hidden":"true",children:W(ee.form.monthsSuffix,l)})]})]})}function jl(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function Rp({drivers:e,values:n,lang:t,violations:a,onChange:l,onReset:r,dense:s=!1}){return e.length===0?null:O.jsx(O.Fragment,{children:e.map(f=>O.jsx(AT,{driver:f,value:n[f.id]??NT(f),lang:t,violations:a.filter(m=>m.driverId===f.id),onChange:m=>l(f.id,m),onReset:()=>r(f.id),dense:s},f.id))})}function NT(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function BT(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function UT({drivers:e,values:n,lang:t,violations:a,onChange:l,onReset:r}){return e.length===0?null:O.jsxs("details",{className:"advanced",children:[O.jsxs("summary",{id:"advanced-heading",className:"advanced-summary",children:[W(ee.form.advanced,t),O.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),O.jsx("p",{className:"hint",children:W(ee.form.advancedHint,t)}),O.jsx(Rp,{drivers:e,values:n,lang:t,violations:a,onChange:l,onReset:r,dense:!0})]})}function Fr(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((l,r)=>{const s=`${n}-${String(r)}`;if(l.startsWith("`")&&l.endsWith("`")&&l.length>2){t.push(O.jsx("code",{className:"md-code",children:l.slice(1,-1)},s));return}if(l.startsWith("**")&&l.endsWith("**")&&l.length>4){t.push(O.jsx("strong",{children:l.slice(2,-2)},s));return}l!==""&&t.push(l)}),t}function Im(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function HT(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function jT({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const r=n[a].trim();if(r===""){a+=1;continue}const s=/^(#{1,6})\s+(.*)$/.exec(r);if(s!==null){const g=Math.min(s[1].length+1,6),_=`h-${String(a)}`,z=Fr(s[2],_);t.push(g===2?O.jsx("h3",{children:z},_):g===3?O.jsx("h4",{children:z},_):O.jsx("h5",{children:z},_)),a+=1;continue}if(r.startsWith("|")&&a+1<n.length&&HT(n[a+1].trim())){const g=Im(r);a+=2;const _=[];for(;a<n.length&&n[a].trim().startsWith("|");)_.push(Im(n[a].trim())),a+=1;const z=`t-${String(a)}`;t.push(O.jsx("div",{className:"wide-scroll",children:O.jsxs("table",{className:"md-table",children:[O.jsx("thead",{children:O.jsx("tr",{children:g.map((b,T)=>O.jsx("th",{scope:"col",children:Fr(b,`${z}-h${String(T)}`)},`${z}-h${String(T)}`))})}),O.jsx("tbody",{children:_.map((b,T)=>O.jsx("tr",{children:b.map((H,q)=>O.jsx("td",{children:Fr(H,`${z}-r${String(T)}c${String(q)}`)},`${z}-r${String(T)}c${String(q)}`))},`${z}-r${String(T)}`))})]})},z));continue}if(/^[-*]\s+/.test(r)){const g=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)g.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const _=`l-${String(a)}`;t.push(O.jsx("ul",{children:g.map((z,b)=>O.jsx("li",{children:Fr(z,`${_}-${String(b)}`)},`${_}-${String(b)}`))},_));continue}const f=[r];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)f.push(n[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(O.jsx("p",{children:Fr(f.join(" "),m)},m))}return O.jsx("div",{className:"prose",children:t})}const Pm=new Map;function qT(e){const n=Pm.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return Pm.set(e.test,t),t}function YT(e,n,t,a){if(a===void 0||a.length===0)return[];const l=[];for(const r of a){let s;try{s=qT(r)(n,t)}catch(f){l.push({ruleId:r.id,level:"error",driverId:e,message:{zh:`驗證規則 ${r.id} 無法執行：${f instanceof Error?f.message:String(f)}`,en:`Validation rule ${r.id} could not run: ${f instanceof Error?f.message:String(f)}`}});continue}s===!0&&l.push({ruleId:r.id,level:r.level,driverId:e,message:r.message})}return l}function LT(e,n,t){const a=[];for(const l of e)a.push(...YT(l,n[l],n,t.get(l)));return a}function Uc(e){return e.some(n=>n.level==="error")}const KT={zh:"回選單",en:"Back to menu"};function Zu(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Hc(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function GT({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:l}){const[r,s]=be.useState(tT),[f,m]=be.useState(t),[g,_]=be.useState(t),[z,b]=be.useState(n),[T,H]=be.useState(!1),[q,P]=be.useState(()=>{const ye=Ff(t).length;return ye===0?0:Math.min(Math.max(a,0),ye-1)}),w=cT(e),E=be.useMemo(()=>({...h5(),...w.values}),[w.values]),C=be.useMemo(()=>Ff(f),[f]),M=be.useMemo(()=>r5(f),[f]),{perUnit:X,unitIds:se,advanced:F}=be.useMemo(()=>{const ye=new Map;for(const Fn of M)ye.set(Fn.id,Fn);const xe=new Set,rn=new Map;for(const Fn of C){const Yn=[];for(const Qa of Fn.drivers){const ki=ye.get(Qa);ki!==void 0&&(xe.add(Qa),Yn.some(Ii=>Ii.id===Qa)||Yn.push(ki))}rn.set(Fn.id,Yn)}return{perUnit:rn,unitIds:[...xe],advanced:BT(f,M,xe)}},[C,M,f]),ae=be.useMemo(()=>{const ye=new Map;for(const xe of M)ye.set(xe.id,xe.sanityRules);return ye},[M]),ge=be.useMemo(()=>LT([...se,...F.map(ye=>ye.id)],E,ae),[se,F,E,ae]),ue=be.useMemo(()=>Uc(ge)?new Set([f]):new Set,[ge,f]),En=be.useMemo(()=>({values:E}),[E]),Rn=wT(En),Ga=be.useRef(f);be.useEffect(()=>{Ga.current!==f&&(Ga.current=f,P(0))},[f]);const gt=C[q],ea=(gt!==void 0?X.get(gt.id):void 0)??[],{dirty:J,save:ve}=w;be.useEffect(()=>{J&&ve()},[J,ve]);const ce=be.useCallback(ye=>{b(xe=>{const rn={...xe,...ye};return f5(e,{tutorialProgress:rn}),rn})},[e]),Oe=be.useCallback((ye,xe)=>ce({[ye]:xe}),[ce]),Me=be.useCallback(ye=>{H(!1),m(ye),_(xe=>ye>xe?ye:xe),ce({[nT]:String(ye)})},[ce]),na=be.useCallback(()=>{if(Uc(ge))return;if(q<C.length-1){P(xe=>xe+1);return}const ye=da[da.indexOf(f)+1];ye===void 0?H(!0):Me(ye)},[ge,q,C.length,f,Me]),bt=be.useCallback(()=>{if(q>0){P(xe=>xe-1);return}const ye=da[da.indexOf(f)-1];ye!==void 0&&Me(ye)},[q,f,Me]);return O.jsxs("div",{className:"shell",children:[O.jsxs("header",{className:"shell-header",children:[O.jsx("span",{className:"shell-brand",children:W(ee.brand,r)}),O.jsx("span",{className:"shell-brand-en",children:W(ee.brandNote,r)}),O.jsx("span",{className:"header-spacer"}),l!==void 0&&O.jsx(Ya,{onClick:l,children:W(KT,r)}),O.jsxs("label",{className:"lang-switch",htmlFor:"wizard-lang",children:[W(ee.language,r),O.jsxs("select",{id:"wizard-lang",value:r,onChange:ye=>s(ye.currentTarget.value),children:[O.jsx("option",{value:"zh",children:"中文"}),O.jsx("option",{value:"en",children:"English"})]})]})]}),O.jsx(lT,{current:f,lang:r,blocked:ue,reached:g,onGo:Me}),O.jsxs("main",{className:"shell-main wizard-main",children:[T?O.jsx(XT,{lang:r,projection:Rn,onRestart:()=>Me(1)}):O.jsxs(O.Fragment,{children:[O.jsx("div",{className:"wizard-lesson",children:gt!==void 0&&O.jsx(QT,{unit:gt,lang:r,state:z[gt.id]??"todo",onMark:Oe})}),O.jsxs("div",{className:"wizard-form",children:[O.jsxs(hs,{className:"wizard-card",children:[O.jsx(Rp,{drivers:ea,values:E,lang:r,violations:ge,onChange:(ye,xe)=>w.setValue(ye,xe),onReset:ye=>w.reset(ye)}),ea.length===0&&O.jsx("p",{className:"hint",children:W(ee.form.noUnitDrivers,r)})]}),O.jsx(UT,{drivers:F,values:E,lang:r,violations:ge,onChange:(ye,xe)=>w.setValue(ye,xe),onReset:ye=>w.reset(ye)}),O.jsx(rT,{lang:r,isFirst:f===da[0]&&q===0,isLast:f===da[da.length-1]&&q===C.length-1,nextBlocked:Uc(ge),nextBlockedReason:W(ee.nav.blocked,r),onPrevious:bt,onNext:na})]})]}),O.jsx("aside",{className:"wizard-summary","aria-label":W(ee.a11y.summaryRegion,r),children:O.jsx(VT,{lang:r,projection:Rn})})]}),O.jsx("footer",{className:"shell-footer",children:O.jsx("span",{children:W(ee.localFirst,r)})})]})}const Jm={todo:ee.unit.todo,read:ee.unit.read,done:ee.unit.done};function QT({unit:e,lang:n,state:t,onMark:a}){const l=`${e.id}-title`,r=t in Jm?t:"todo";return O.jsxs(hs,{labelledBy:l,className:"wizard-card",children:[O.jsx("h2",{id:l,children:W(e.title,n)}),O.jsxs("p",{className:"hint",children:[e.runtimeMinutes," ",W(ee.unit.runtime,n)," · ",W(Jm[r],n)]}),O.jsx("p",{className:"outcome-label",children:W(ee.unit.outcome,n)}),O.jsx("p",{children:W(e.learningOutcome,n)}),O.jsx(jT,{source:e.body}),O.jsxs("div",{className:"mark-row",children:[O.jsx(Ya,{onClick:()=>a(e.id,"read"),children:W(ee.unit.markRead,n)}),O.jsx(Ya,{onClick:()=>a(e.id,"done"),children:W(ee.unit.markDone,n)})]})]})}function VT({lang:e,projection:n}){const{result:t,loading:a,error:l}=n;return O.jsxs(hs,{className:"summary-card",children:[O.jsx("h2",{children:W(ee.summary.title,e)}),l!==null&&O.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[W(ee.summary.error,e),": ",l]}),l===null&&t===null&&a&&O.jsx("p",{role:"status","aria-live":"polite",children:W(ee.summary.computing,e)}),l===null&&t===null&&!a&&O.jsx("p",{role:"status","aria-live":"polite",children:W(ee.summary.waiting,e)}),t!==null&&O.jsx(ZT,{lang:e,result:t})]})}function ZT({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,l=[{label:W(ee.summary.revenue,e),value:Zu(n.annual.revenue[0]??0,e)},{label:W(ee.summary.grossProfit,e),value:Zu(n.annual.grossProfit[0]??0,e)},{label:W(ee.summary.ebitda,e),value:Zu(n.annual.ebitda[0]??0,e)},{label:W(ee.summary.cashTrough,e),value:Zu(t,e)},{label:W(ee.summary.runway,e),value:a>0?W(ee.summary.months,e).replace("{n}",String(a)):W(ee.summary.never,e)}];return O.jsx("dl",{className:"summary-rows",children:l.map(r=>O.jsxs("div",{className:"summary-row",children:[O.jsx("dt",{children:r.label}),O.jsx("dd",{className:"tabular",children:r.value})]},r.label))})}function XT({lang:e,projection:n,onRestart:t}){const a="finish-title",l=n.result;return O.jsxs(hs,{labelledBy:a,className:"wizard-card finish-card",children:[O.jsx("h2",{id:a,children:W(ee.finish.title,e)}),O.jsx("p",{children:W(ee.finish.lede,e)}),l!==null&&O.jsx("div",{className:"wide-scroll",children:O.jsxs("table",{className:"md-table",children:[O.jsx("thead",{children:O.jsxs("tr",{children:[O.jsx("th",{scope:"col",children:W(ee.summary.year,e)}),O.jsx("th",{scope:"col",children:W(ee.summary.revenue,e)}),O.jsx("th",{scope:"col",children:W(ee.summary.grossProfit,e)}),O.jsx("th",{scope:"col",children:W(ee.summary.ebitda,e)})]})}),O.jsx("tbody",{children:l.annual.revenue.map((r,s)=>O.jsxs("tr",{children:[O.jsx("th",{scope:"row",children:W(ee.summary.yearN,e).replace("{n}",String(s+1))}),O.jsx("td",{className:"tabular",children:Hc(l.annual.revenue[s]??0,e)}),O.jsx("td",{className:"tabular",children:Hc(l.annual.grossProfit[s]??0,e)}),O.jsx("td",{className:"tabular",children:Hc(l.annual.ebitda[s]??0,e)})]},s))})]})}),O.jsx("h3",{children:W(ee.finish.nextSteps,e)}),O.jsxs("ul",{children:[O.jsx("li",{children:W(ee.finish.step1,e)}),O.jsx("li",{children:W(ee.finish.step2,e)}),O.jsx("li",{children:W(ee.finish.step3,e)})]}),O.jsx(Ya,{disabled:!0,hint:W(ee.finish.exportPlaceholder,e),children:W(ee.finish.exportPlaceholder,e)}),O.jsx(Ya,{onClick:t,children:W(ee.finish.restart,e)})]})}function $T(){const[e,n]=be.useState(null),[t,a]=be.useState(null),[l,r]=be.useState({kind:"menu"});return be.useEffect(()=>{let s=!1;return(async()=>{try{const m=(await o5())[0]??await c5(ee.brand.zh);s||n(m)}catch(f){s||a(f instanceof Error?f.message:String(f))}})(),()=>{s=!0}},[]),t!==null?O.jsxs("div",{className:"shell",children:[O.jsx("main",{className:"shell-main",children:O.jsx("p",{className:"msg-error",role:"alert",children:t})}),O.jsx("footer",{className:"shell-footer",children:O.jsx("span",{children:ee.localFirst.zh})})]}):e===null?O.jsx("div",{className:"shell",children:O.jsx("main",{className:"shell-main",children:O.jsx("p",{role:"status","aria-live":"polite",children:ee.summary.computing.zh})})}):l.kind==="wizard"?O.jsx(GT,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:l.target.session,initialUnit:l.target.unitIndex,onExit:()=>{(async()=>{const s=await s5(e.id);s!==void 0&&n(s),r({kind:"menu"})})()}}):O.jsx(W5,{progress:e.tutorialProgress,values:e.values,onOpenItem:s=>r({kind:"wizard",target:s})})}typeof document<"u"&&GE(qE,document);const Mp=document.getElementById("root");if(Mp===null)throw new Error("main: #root is missing from index.html");jE.createRoot(Mp).render(O.jsx(be.StrictMode,{children:O.jsx($T,{})}));
