var l2=Object.defineProperty;var u2=(n,e,t)=>e in n?l2(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ph=(n,e,t)=>u2(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const s of u.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function t(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(l){if(l.ep)return;l.ep=!0;const u=t(l);fetch(l.href,u)}})();var Jh=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function r2(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Jm={exports:{}},Ko={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i2=Symbol.for("react.transitional.element"),o2=Symbol.for("react.fragment");function Fm(n,e,t){var a=null;if(t!==void 0&&(a=""+t),e.key!==void 0&&(a=""+e.key),"key"in e){t={};for(var l in e)l!=="key"&&(t[l]=e[l])}else t=e;return e=t.ref,{$$typeof:i2,type:n,key:a,ref:e!==void 0?e:null,props:t}}Ko.Fragment=o2;Ko.jsx=Fm;Ko.jsxs=Fm;Jm.exports=Ko;var A=Jm.exports,Wm={exports:{}},yn={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jf=Symbol.for("react.transitional.element"),s2=Symbol.for("react.portal"),c2=Symbol.for("react.fragment"),f2=Symbol.for("react.strict_mode"),h2=Symbol.for("react.profiler"),d2=Symbol.for("react.consumer"),m2=Symbol.for("react.context"),v2=Symbol.for("react.forward_ref"),y2=Symbol.for("react.suspense"),p2=Symbol.for("react.memo"),nv=Symbol.for("react.lazy"),g2=Symbol.for("react.activity"),b2=Symbol.for("react.view_transition"),Fh=Symbol.iterator;function E2(n){return n===null||typeof n!="object"?null:(n=Fh&&n[Fh]||n["@@iterator"],typeof n=="function"?n:null)}var ev={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tv=Object.assign,av={};function Ou(n,e,t){this.props=n,this.context=e,this.refs=av,this.updater=t||ev}Ou.prototype.isReactComponent={};Ou.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ou.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function lv(){}lv.prototype=Ou.prototype;function Ff(n,e,t){this.props=n,this.context=e,this.refs=av,this.updater=t||ev}var Wf=Ff.prototype=new lv;Wf.constructor=Ff;tv(Wf,Ou.prototype);Wf.isPureReactComponent=!0;var Wh=Array.isArray;function Hc(){}var Gn={H:null,A:null,T:null,S:null},uv=Object.prototype.hasOwnProperty;function n0(n,e,t){var a=t.ref;return{$$typeof:Jf,type:n,key:e,ref:a!==void 0?a:null,props:t}}function S2(n,e){return n0(n.type,e,n.props)}function e0(n){return typeof n=="object"&&n!==null&&n.$$typeof===Jf}function T2(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var nd=/\/+/g;function Fs(n,e){return typeof n=="object"&&n!==null&&n.key!=null?T2(""+n.key):e.toString(36)}function w2(n){switch(n.status){case"fulfilled":return n.value;case"rejected":throw n.reason;default:switch(typeof n.status=="string"?n.then(Hc,Hc):(n.status="pending",n.then(function(e){n.status==="pending"&&(n.status="fulfilled",n.value=e)},function(e){n.status==="pending"&&(n.status="rejected",n.reason=e)})),n.status){case"fulfilled":return n.value;case"rejected":throw n.reason}}throw n}function ql(n,e,t,a,l){var u=typeof n;(u==="undefined"||u==="boolean")&&(n=null);var s=!1;if(n===null)s=!0;else switch(u){case"bigint":case"string":case"number":s=!0;break;case"object":switch(n.$$typeof){case Jf:case s2:s=!0;break;case nv:return s=n._init,ql(s(n._payload),e,t,a,l)}}if(s)return l=l(n),s=a===""?"."+Fs(n,0):a,Wh(l)?(t="",s!=null&&(t=s.replace(nd,"$&/")+"/"),ql(l,e,t,"",function(g){return g})):l!=null&&(e0(l)&&(l=S2(l,t+(l.key==null||n&&n.key===l.key?"":(""+l.key).replace(nd,"$&/")+"/")+s)),e.push(l)),1;s=0;var h=a===""?".":a+":";if(Wh(n))for(var m=0;m<n.length;m++)a=n[m],u=h+Fs(a,m),s+=ql(a,e,t,u,l);else if(m=E2(n),typeof m=="function")for(n=m.call(n),m=0;!(a=n.next()).done;)a=a.value,u=h+Fs(a,m++),s+=ql(a,e,t,u,l);else if(u==="object"){if(typeof n.then=="function")return ql(w2(n),e,t,a,l);throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return s}function wi(n,e,t){if(n==null)return n;var a=[],l=0;return ql(n,a,"","",function(u){return e.call(t,u,l++)}),a}function _2(n){if(n._status===-1){var e=n._result,t=e();t.then(function(a){(n._status===0||n._status===-1)&&(n._status=1,n._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(n._status===0||n._status===-1)&&(n._status=2,n._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),n._status===-1&&(n._status=0,n._result=t)}if(n._status===1)return n._result.default;throw n._result}var ed=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)};function rv(n){var e=Gn.T,t={};t.types=e!==null?e.types:null,Gn.T=t;try{var a=n(),l=Gn.S;l!==null&&l(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Hc,ed)}catch(u){ed(u)}finally{e!==null&&t.types!==null&&(e.types=t.types),Gn.T=e}}function iv(n){var e=Gn.T;if(e!==null){var t=e.types;t===null?e.types=[n]:t.indexOf(n)===-1&&t.push(n)}else rv(iv.bind(null,n))}var O2={map:wi,forEach:function(n,e,t){wi(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return wi(n,function(){e++}),e},toArray:function(n){return wi(n,function(e){return e})||[]},only:function(n){if(!e0(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};yn.Activity=g2;yn.Children=O2;yn.Component=Ou;yn.Fragment=c2;yn.Profiler=h2;yn.PureComponent=Ff;yn.StrictMode=f2;yn.Suspense=y2;yn.ViewTransition=b2;yn.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Gn;yn.__COMPILER_RUNTIME={__proto__:null,c:function(n){return Gn.H.useMemoCache(n)}};yn.addTransitionType=iv;yn.cache=function(n){return function(){return n.apply(null,arguments)}};yn.cacheSignal=function(){return null};yn.cloneElement=function(n,e,t){if(n==null)throw Error("The argument must be a React element, but you passed "+n+".");var a=tv({},n.props),l=n.key;if(e!=null)for(u in e.key!==void 0&&(l=""+e.key),e)!uv.call(e,u)||u==="key"||u==="__self"||u==="__source"||u==="ref"&&e.ref===void 0||(a[u]=e[u]);var u=arguments.length-2;if(u===1)a.children=t;else if(1<u){for(var s=Array(u),h=0;h<u;h++)s[h]=arguments[h+2];a.children=s}return n0(n.type,l,a)};yn.createContext=function(n){return n={$$typeof:m2,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null},n.Provider=n,n.Consumer={$$typeof:d2,_context:n},n};yn.createElement=function(n,e,t){var a,l={},u=null;if(e!=null)for(a in e.key!==void 0&&(u=""+e.key),e)uv.call(e,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=e[a]);var s=arguments.length-2;if(s===1)l.children=t;else if(1<s){for(var h=Array(s),m=0;m<s;m++)h[m]=arguments[m+2];l.children=h}if(n&&n.defaultProps)for(a in s=n.defaultProps,s)l[a]===void 0&&(l[a]=s[a]);return n0(n,u,l)};yn.createRef=function(){return{current:null}};yn.forwardRef=function(n){return{$$typeof:v2,render:n}};yn.isValidElement=e0;yn.lazy=function(n){return{$$typeof:nv,_payload:{_status:-1,_result:n},_init:_2}};yn.memo=function(n,e){return{$$typeof:p2,type:n,compare:e===void 0?null:e}};yn.startTransition=rv;yn.unstable_useCacheRefresh=function(){return Gn.H.useCacheRefresh()};yn.use=function(n){return Gn.H.use(n)};yn.useActionState=function(n,e,t){return Gn.H.useActionState(n,e,t)};yn.useCallback=function(n,e){return Gn.H.useCallback(n,e)};yn.useContext=function(n){return Gn.H.useContext(n)};yn.useDebugValue=function(){};yn.useDeferredValue=function(n,e){return Gn.H.useDeferredValue(n,e)};yn.useEffect=function(n,e){return Gn.H.useEffect(n,e)};yn.useEffectEvent=function(n){return Gn.H.useEffectEvent(n)};yn.useId=function(){return Gn.H.useId()};yn.useImperativeHandle=function(n,e,t){return Gn.H.useImperativeHandle(n,e,t)};yn.useInsertionEffect=function(n,e){return Gn.H.useInsertionEffect(n,e)};yn.useLayoutEffect=function(n,e){return Gn.H.useLayoutEffect(n,e)};yn.useMemo=function(n,e){return Gn.H.useMemo(n,e)};yn.useOptimistic=function(n,e){return Gn.H.useOptimistic(n,e)};yn.useReducer=function(n,e,t){return Gn.H.useReducer(n,e,t)};yn.useRef=function(n){return Gn.H.useRef(n)};yn.useState=function(n){return Gn.H.useState(n)};yn.useSyncExternalStore=function(n,e,t){return Gn.H.useSyncExternalStore(n,e,t)};yn.useTransition=function(){return Gn.H.useTransition()};yn.version="19.3.1";Wm.exports=yn;var bn=Wm.exports,ov={exports:{}},Qo={},sv={exports:{}},cv={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(J,vn){var mn=J.length;J.push(vn);n:for(;0<mn;){var wn=mn-1>>>1,Zn=J[wn];if(0<l(Zn,vn))J[wn]=vn,J[mn]=Zn,mn=wn;else break n}}function t(J){return J.length===0?null:J[0]}function a(J){if(J.length===0)return null;var vn=J[0],mn=J.pop();if(mn!==vn){J[0]=mn;n:for(var wn=0,Zn=J.length,ta=Zn>>>1;wn<ta;){var pn=2*(wn+1)-1,Mn=J[pn],Oe=pn+1,re=J[Oe];if(0>l(Mn,mn))Oe<Zn&&0>l(re,Mn)?(J[wn]=re,J[Oe]=mn,wn=Oe):(J[wn]=Mn,J[pn]=mn,wn=pn);else if(Oe<Zn&&0>l(re,mn))J[wn]=re,J[Oe]=mn,wn=Oe;else break n}}return vn}function l(J,vn){var mn=J.sortIndex-vn.sortIndex;return mn!==0?mn:J.id-vn.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;n.unstable_now=function(){return u.now()}}else{var s=Date,h=s.now();n.unstable_now=function(){return s.now()-h}}var m=[],g=[],_=1,O=null,b=3,T=!1,B=!1,L=!1,$=!1,w=typeof setTimeout=="function"?setTimeout:null,E=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function N(J){for(var vn=t(g);vn!==null;){if(vn.callback===null)a(g);else if(vn.startTime<=J)a(g),vn.sortIndex=vn.expirationTime,e(m,vn);else break;vn=t(g)}}function X(J){if(L=!1,N(J),!B)if(t(m)!==null)B=!0,cn||(cn=!0,Me());else{var vn=t(g);vn!==null&&ea(X,vn.startTime-J)}}var cn=!1,F=-1,nn=5,Cn=-1;function on(){return $?!0:!(n.unstable_now()-Cn<nn)}function he(){if($=!1,cn){var J=n.unstable_now();Cn=J;var vn=!0;try{n:{B=!1,L&&(L=!1,E(F),F=-1),T=!0;var mn=b;try{e:{for(N(J),O=t(m);O!==null&&!(O.expirationTime>J&&on());){var wn=O.callback;if(typeof wn=="function"){O.callback=null,b=O.priorityLevel;var Zn=wn(O.expirationTime<=J);if(J=n.unstable_now(),typeof Zn=="function"){O.callback=Zn,N(J),vn=!0;break e}O===t(m)&&a(m),N(J)}else a(m);O=t(m)}if(O!==null)vn=!0;else{var ta=t(g);ta!==null&&ea(X,ta.startTime-J),vn=!1}}break n}finally{O=null,b=mn,T=!1}vn=void 0}}finally{vn?Me():cn=!1}}}var Me;if(typeof C=="function")Me=function(){C(he)};else if(typeof MessageChannel<"u"){var gt=new MessageChannel,La=gt.port2;gt.port1.onmessage=he,Me=function(){La.postMessage(null)}}else Me=function(){w(he,0)};function ea(J,vn){F=w(function(){J(n.unstable_now())},vn)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(J){J.callback=null},n.unstable_forceFrameRate=function(J){0>J||125<J?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):nn=0<J?Math.floor(1e3/J):5},n.unstable_getCurrentPriorityLevel=function(){return b},n.unstable_next=function(J){switch(b){case 1:case 2:case 3:var vn=3;break;default:vn=b}var mn=b;b=vn;try{return J()}finally{b=mn}},n.unstable_requestPaint=function(){$=!0},n.unstable_runWithPriority=function(J,vn){switch(J){case 1:case 2:case 3:case 4:case 5:break;default:J=3}var mn=b;b=J;try{return vn()}finally{b=mn}},n.unstable_scheduleCallback=function(J,vn,mn){var wn=n.unstable_now();switch(typeof mn=="object"&&mn!==null?(mn=mn.delay,mn=typeof mn=="number"&&0<mn?wn+mn:wn):mn=wn,J){case 1:var Zn=-1;break;case 2:Zn=250;break;case 5:Zn=1073741823;break;case 4:Zn=1e4;break;default:Zn=5e3}return Zn=mn+Zn,J={id:_++,callback:vn,priorityLevel:J,startTime:mn,expirationTime:Zn,sortIndex:-1},mn>wn?(J.sortIndex=mn,e(g,J),t(m)===null&&J===t(g)&&(L?(E(F),F=-1):L=!0,ea(X,mn-wn))):(J.sortIndex=Zn,e(m,J),B||T||(B=!0,cn||(cn=!0,Me()))),J},n.unstable_shouldYield=on,n.unstable_wrapCallback=function(J){var vn=b;return function(){var mn=b;b=vn;try{return J.apply(this,arguments)}finally{b=mn}}}})(cv);sv.exports=cv;var C2=sv.exports,fv={exports:{}},_e={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z2=bn;function hv(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ca(){}var De={d:{f:ca,r:function(){throw Error(hv(522))},D:ca,C:ca,L:ca,m:ca,X:ca,S:ca,M:ca},p:0,findDOMNode:null},x2=Symbol.for("react.portal"),A2=Symbol.for("react.recoverable"),td=Symbol.for("react.optimistic_key");function D2(n,e,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:x2,key:a==null?null:a===td?td:""+a,children:n,containerInfo:e,implementation:t}}var lr=z2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Go(n,e){if(n==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}_e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=De;_e.browser=function(n){return{$$typeof:A2,_reason:n}};_e.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(hv(299));return D2(n,e,null,t)};_e.flushSync=function(n){var e=lr.T,t=De.p;try{if(lr.T=null,De.p=2,n)return n()}finally{lr.T=e,De.p=t,De.d.f()}};_e.preconnect=function(n,e){typeof n=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,De.d.C(n,e))};_e.prefetchDNS=function(n){typeof n=="string"&&De.d.D(n)};_e.preinit=function(n,e){if(typeof n=="string"&&e&&typeof e.as=="string"){var t=e.as,a=Go(t,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,u=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;t==="style"?De.d.S(n,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:u}):t==="script"&&De.d.X(n,{crossOrigin:a,integrity:l,fetchPriority:u,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};_e.preinitModule=function(n,e){if(typeof n=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var t=Go(e.as,e.crossOrigin);De.d.M(n,{crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&De.d.M(n)};_e.preload=function(n,e){if(typeof n=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var t=e.as,a=Go(t,e.crossOrigin);De.d.L(n,t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};_e.preloadModule=function(n,e){if(typeof n=="string")if(e){var t=Go(e.as,e.crossOrigin);De.d.m(n,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else De.d.m(n)};_e.requestFormReset=function(n){De.d.r(n)};_e.unstable_batchedUpdates=function(n,e){return n(e)};_e.useFormState=function(n,e,t){return lr.H.useFormState(n,e,t)};_e.useFormStatus=function(){return lr.H.useHostTransitionStatus()};_e.version="19.3.1";function dv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dv)}catch(n){console.error(n)}}dv(),fv.exports=_e;var R2=fv.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ue=C2,mv=bn,M2=R2;function q(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function vv(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Hr(n){for(var e=n,t=e;t&&!t.alternate;)e=t,e.flags&4098&&(n=e.return),t=e.return;for(;e.return;)e=e.return;return e.tag===3?n:null}function yv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function pv(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function ad(n){if(Hr(n)!==n)throw Error(q(188))}function N2(n){var e=n.alternate;if(!e){if(e=Hr(n),e===null)throw Error(q(188));return e!==n?null:n}for(var t=n,a=e;;){var l=t.return;if(l===null)break;var u=l.alternate;if(u===null){if(a=l.return,a!==null){t=a;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===t)return ad(l),n;if(u===a)return ad(l),e;u=u.sibling}throw Error(q(188))}if(t.return!==a.return)t=l,a=u;else{for(var s=!1,h=l.child;h;){if(h===t){s=!0,t=l,a=u;break}if(h===a){s=!0,a=l,t=u;break}h=h.sibling}if(!s){for(h=u.child;h;){if(h===t){s=!0,t=u,a=l;break}if(h===a){s=!0,a=u,t=l;break}h=h.sibling}if(!s)throw Error(q(189))}}if(t.alternate!==a)throw Error(q(190))}if(t.tag!==3)throw Error(q(188));return t.stateNode.current===t?n:e}function gv(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=gv(n),e!==null)return e;n=n.sibling}return null}function qe(n,e,t,a,l,u){for(;n!==null;){if((n.tag===5||n.tag===27||n.tag===6)&&t(n,a,l,u)||(n.tag!==22||n.memoizedState===null)&&(e||n.tag!==5&&n.tag!==27)&&qe(n.child,e,t,a,l,u))return!0;n=n.sibling}return!1}function Tl(n){for(n=n.return;n!==null;){if(n.tag===3||n.tag===5||n.tag===27)return n;n=n.return}return null}function ld(n){var e=!1;for(n=n.return;n!==null&&(n.tag===4&&(e=!0),!(n.tag===3||n.tag===5||n.tag===27));)n=n.return;return e}function bv(n){var e=[null,null],t=Tl(n);return t===null||Ev(e,n,t.child,{foundSelf:!1}),e}function Ev(n,e,t,a){for(;t!==null;){if(t===e)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return n[1]=t,!0;n[0]=t}else if((t.tag!==22||t.memoizedState===null)&&Ev(n,e,t.child,a))return!0;t=t.sibling}return!1}function le(n){switch(n.tag){case 5:case 27:case 6:return n.stateNode;case 3:return n.stateNode.containerInfo;default:throw Error(q(559))}}var Ql=null,jc=null;function B2(n,e,t){return n===t?!0:n===e?(Ql=n,!0):!1}function U2(n,e,t){return n===t?(jc=n,!1):n===e?(jc!==null&&(Ql=n),!0):!1}function ud(n){if(n===null)return null;do n=n===null?null:n.return;while(n&&n.tag!==5&&n.tag!==27&&n.tag!==3);return n||null}function qc(n,e,t){for(var a=0,l=n;l;l=t(l))a++;l=0;for(var u=e;u;u=t(u))l++;for(;0<a-l;)n=t(n),a--;for(;0<l-a;)e=t(e),l--;for(;a--;){if(n===e||e!==null&&n===e.alternate)return n;n=t(n),e=t(e)}return null}var Yn=Object.assign,H2=Symbol.for("react.element"),_i=Symbol.for("react.transitional.element"),Wu=Symbol.for("react.portal"),Gl=Symbol.for("react.fragment"),Sv=Symbol.for("react.strict_mode"),Yc=Symbol.for("react.profiler"),Tv=Symbol.for("react.consumer"),zt=Symbol.for("react.context"),t0=Symbol.for("react.forward_ref"),Lc=Symbol.for("react.suspense"),Kc=Symbol.for("react.suspense_list"),a0=Symbol.for("react.memo"),ma=Symbol.for("react.lazy"),Qc=Symbol.for("react.activity"),j2=Symbol.for("react.legacy_hidden"),q2=Symbol.for("react.memo_cache_sentinel"),Gc=Symbol.for("react.view_transition"),Y2=Symbol.for("react.recoverable"),rd=Symbol.iterator;function Xu(n){return n===null||typeof n!="object"?null:(n=rd&&n[rd]||n["@@iterator"],typeof n=="function"?n:null)}var L2=Symbol.for("react.client.reference");function Vc(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===L2?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Gl:return"Fragment";case Yc:return"Profiler";case Sv:return"StrictMode";case Lc:return"Suspense";case Kc:return"SuspenseList";case Qc:return"Activity";case Gc:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case Wu:return"Portal";case zt:return n.displayName||"Context";case Tv:return(n._context.displayName||"Context")+".Consumer";case t0:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case a0:return e=n.displayName||null,e!==null?e:Vc(n.type)||"Memo";case ma:e=n._payload,n=n._init;try{return Vc(n(e))}catch{}}return null}var nr=Array.isArray,hn=mv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Dn=M2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ul={pending:!1,data:null,method:null,action:null},Zc=[],Vl=-1;function Bt(n){return{current:n}}function pe(n){0>Vl||(n.current=Zc[Vl],Zc[Vl]=null,Vl--)}function Vn(n,e){Vl++,Zc[Vl]=n.current,n.current=e}var Rt=Bt(null),br=Bt(null),wa=Bt(null),co=Bt(null);function fo(n,e){switch(Vn(wa,e),Vn(br,n),Vn(Rt,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?bm(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=bm(e),n=V1(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}pe(Rt),Vn(Rt,n)}function cu(){pe(Rt),pe(br),pe(wa)}function Xc(n){var e=n.memoizedState;e!==null&&(Eu._currentValue=e.memoizedState,Vn(co,n)),e=Rt.current;var t=V1(e,n.type);e!==t&&(Vn(br,n),Vn(Rt,t))}function ho(n){br.current===n&&(pe(Rt),pe(br)),co.current===n&&(pe(co),Eu._currentValue=ul)}var Ws,id;function ha(n){if(Ws===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Ws=e&&e[1]||"",id=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ws+n+id}var nc=!1;function ec(n,e){if(!n||nc)return"";nc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var O=function(){throw Error()};if(Object.defineProperty(O.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(O,[])}catch(B){var b=B}Reflect.construct(n,[],O)}else{try{O.call()}catch(B){b=B}O=!1;try{var T=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),O=!0,new n}finally{O&&(T!==void 0?Object.defineProperty(n.prototype,"props",T):delete n.prototype.props)}}}else{try{throw Error()}catch(B){b=B}(O=n())&&typeof O.catch=="function"&&O.catch(function(){})}}catch(B){if(B&&b&&typeof B.stack=="string")return[B.stack,b.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=a.DetermineComponentFrameRoot(),s=u[0],h=u[1];if(s&&h){var m=s.split(`
`),g=h.split(`
`);for(l=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;l<g.length&&!g[l].includes("DetermineComponentFrameRoot");)l++;if(a===m.length||l===g.length)for(a=m.length-1,l=g.length-1;1<=a&&0<=l&&m[a]!==g[l];)l--;for(;1<=a&&0<=l;a--,l--)if(m[a]!==g[l]){if(a!==1||l!==1)do if(a--,l--,0>l||m[a]!==g[l]){var _=`
`+m[a].replace(" at new "," at ");return n.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",n.displayName)),_}while(1<=a&&0<=l);break}}}finally{nc=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?ha(t):""}function K2(n,e){switch(n.tag){case 26:case 27:case 5:return ha(n.type);case 16:return ha("Lazy");case 13:return n.child!==e&&e!==null?ha("Suspense Fallback"):ha("Suspense");case 19:return ha("SuspenseList");case 0:case 15:return ec(n.type,!1);case 11:return ec(n.type.render,!1);case 1:return ec(n.type,!0);case 31:return ha("Activity");case 30:return ha("ViewTransition");default:return""}}function od(n){try{var e="",t=null;do e+=K2(n,t),t=n,n=n.return;while(n);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var $c=Object.prototype.hasOwnProperty,l0=ue.unstable_scheduleCallback,tc=ue.unstable_cancelCallback,Q2=ue.unstable_shouldYield,G2=ue.unstable_requestPaint,$e=ue.unstable_now,V2=ue.unstable_getCurrentPriorityLevel,wv=ue.unstable_ImmediatePriority,_v=ue.unstable_UserBlockingPriority,mo=ue.unstable_NormalPriority,Z2=ue.unstable_LowPriority,Ov=ue.unstable_IdlePriority,X2=ue.log,$2=ue.unstable_setDisableYieldValue,jr=null,Ie=null;function pa(n){if(typeof X2=="function"&&$2(n),Ie&&typeof Ie.setStrictMode=="function")try{Ie.setStrictMode(jr,n)}catch{}}var ke=Math.clz32?Math.clz32:P2,I2=Math.log,k2=Math.LN2;function P2(n){return n>>>=0,n===0?32:31-(I2(n)/k2|0)|0}var Oi=256,Ci=262144,zi=4194304;function nl(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function Vo(n,e,t){var a=n.pendingLanes;if(a===0)return 0;var l=0,u=n.suspendedLanes,s=n.pingedLanes;n=n.warmLanes;var h=a&134217727;return h!==0?(a=h&~u,a!==0?l=nl(a):(s&=h,s!==0?l=nl(s):t||(t=h&~n,t!==0&&(l=nl(t))))):(h=a&~u,h!==0?l=nl(h):s!==0?l=nl(s):t||(t=a&~n,t!==0&&(l=nl(t)))),l===0?0:e!==0&&e!==l&&!(e&u)&&(u=l&-l,t=e&-e,u>=t||u===32&&(t&4194048)!==0)?e:l}function qr(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function Cv(n,e){e&8&&(e|=e&32);var t=n.entangledLanes;if(t!==0)for(n=n.entanglements,t&=e;0<t;){var a=31-ke(t),l=1<<a;e|=n[a],t&=~l}return e}function J2(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zv(){var n=zi;return zi<<=1,!(zi&62914560)&&(zi=4194304),n}function ac(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Yr(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function F2(n,e,t,a,l,u){var s=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var h=n.entanglements,m=n.expirationTimes,g=n.hiddenUpdates;for(t=s&~t;0<t;){var _=31-ke(t),O=1<<_;h[_]=0,m[_]=-1;var b=g[_];if(b!==null)for(g[_]=null,_=0;_<b.length;_++){var T=b[_];T!==null&&(T.lane&=-536870913)}t&=~O}a!==0&&xv(n,a,0),u!==0&&l===0&&n.tag!==0&&(n.suspendedLanes|=u&~(s&~e))}function xv(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var a=31-ke(e);n.entangledLanes|=e,n.entanglements[a]=n.entanglements[a]|1073741824|t&261930}function Av(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var a=31-ke(t),l=1<<a;l&e|n[a]&e&&(n[a]|=e),t&=~l}}function Dv(n,e){var t=e&-e;return t=t&42?1:u0(t),t&(n.suspendedLanes|e)?0:t}function u0(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function r0(n){return n&=-n,2<n?8<n?n&134217727?32:268435456:8:2}function Rv(){var n=Dn.p;return n!==0?n:(n=window.event,n===void 0?32:fp(n.type))}function sd(n,e){var t=Dn.p;try{return Dn.p=n,e()}finally{Dn.p=t}}var Ft=Math.random().toString(36).slice(2),ve="__reactFiber$"+Ft,Ye="__reactProps$"+Ft,Cu="__reactContainer$"+Ft,cd="__reactEvents$"+Ft,W2="__reactListeners$"+Ft,nb="__reactHandles$"+Ft,fd="__reactResources$"+Ft,Lr="__reactMarker$"+Ft,vo="__reactLoad$"+Ft;function Zo(n){delete n[ve],delete n[Ye],delete n[W2],delete n[nb]}function al(n){var e;if(e=n[ve])return e;for(var t=n.parentNode;t;){if(e=t[Cu]||t[ve]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=zm(n);n!==null;){if(t=n[ve])return t;n=zm(n)}return e}n=t,t=n.parentNode}return null}function zu(n){if(n=n[ve]||n[Cu]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function er(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(q(33))}function nu(n){var e=n[fd];return e||(e=n[fd]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ce(n){n[Lr]=!0}function Mv(n){n[vo]=void 0}var Nv=new Set,Bv={};function wl(n,e){fu(n,e),fu(n+"Capture",e)}function fu(n,e){for(Bv[n]=e,n=0;n<e.length;n++)Nv.add(e[n])}var eb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),hd={},dd={};function tb(n){return $c.call(dd,n)?!0:$c.call(hd,n)?!1:eb.test(n)?dd[n]=!0:(hd[n]=!0,!1)}var xn=!1;function md(){var n=xn;return xn=!1,n}function Vi(n,e,t){if(tb(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,t)}}function xi(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,t)}}function Yt(n,e,t,a){if(a===null)n.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,a)}}function Ge(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Uv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ab(n,e,t){var a=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,u=a.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return l.call(this)},set:function(s){t=""+s,u.call(this,s)}}),Object.defineProperty(n,e,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(s){t=""+s},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ic(n){if(!n._valueTracker){var e=Uv(n)?"checked":"value";n._valueTracker=ab(n,e,""+n[e])}}function Hv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),a="";return n&&(a=Uv(n)?n.checked?"true":"false":n.value),n=a,n!==t?(e.setValue(n),!0):!1}var lb=/[\n"\\]/g;function ut(n){return n.replace(lb,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function kc(n,e,t,a,l,u,s,h){n.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?n.type=s:n.removeAttribute("type"),e!=null?s==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+Ge(e)):n.value!==""+Ge(e)&&(n.value=""+Ge(e)):s!=="submit"&&s!=="reset"||n.removeAttribute("value"),e!=null?s==="number"&&n.value==e?lc(n,Ge(n.value)):lc(n,Ge(e)):t!=null?lc(n,Ge(t)):a!=null&&n.removeAttribute("value"),l==null&&u!=null&&(n.defaultChecked=!!u),l!=null&&(n.checked=l&&typeof l!="function"&&typeof l!="symbol"),h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?n.name=""+Ge(h):n.removeAttribute("name")}function jv(n,e,t,a,l,u,s,h){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(n.type=u),e!=null||t!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){Ic(n);return}t=t!=null?""+Ge(t):"",e=e!=null?""+Ge(e):t,h||e===n.value||(n.value=e),n.defaultValue=e}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,n.checked=h?n.checked:!!a,n.defaultChecked=!!a,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(n.name=s),Ic(n)}function lc(n,e){n.defaultValue!==""+e&&(n.defaultValue=""+e)}function eu(n,e,t,a){if(n=n.options,e){e={};for(var l=0;l<t.length;l++)e["$"+t[l]]=!0;for(t=0;t<n.length;t++)l=e.hasOwnProperty("$"+n[t].value),n[t].selected!==l&&(n[t].selected=l),l&&a&&(n[t].defaultSelected=!0)}else{for(t=""+Ge(t),e=null,l=0;l<n.length;l++){if(n[l].value===t){n[l].selected=!0,a&&(n[l].defaultSelected=!0);return}e!==null||n[l].disabled||(e=n[l])}e!==null&&(e.selected=!0)}}function qv(n,e,t){if(e!=null&&(e=""+Ge(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+Ge(t):""}function Yv(n,e,t,a){if(e==null){if(a!=null){if(t!=null)throw Error(q(92));if(nr(a)){if(1<a.length)throw Error(q(93));a=a[0]}t=a}t==null&&(t=""),e=t}t=Ge(e),n.defaultValue=t,a=n.textContent,a===t&&a!==""&&a!==null&&(n.value=a),Ic(n)}function hu(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ub=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function vd(n,e,t){var a=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":a?n.setProperty(e,t):typeof t!="number"||t===0||ub.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function Lv(n,e,t){if(e!=null&&typeof e!="object")throw Error(q(62));if(n=n.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?n.setProperty(a,""):a==="float"?n.cssFloat="":n[a]="",xn=!0);for(var l in e)a=e[l],e.hasOwnProperty(l)&&t[l]!==a&&(vd(n,l,a),xn=!0)}else for(var u in e)e.hasOwnProperty(u)&&vd(n,u,e[u])}function i0(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ib=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zi(n){return ib.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function xt(){}var Pc=null;function o0(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Zl=null,tu=null;function yd(n){var e=zu(n);if(e&&(n=e.stateNode)){var t=n[Ye]||null;n:switch(n=e.stateNode,e.type){case"input":if(kc(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+ut(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var a=t[e];if(a!==n&&a.form===n.form){var l=a[Ye]||null;if(!l)throw Error(q(90));kc(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<t.length;e++)a=t[e],a.form===n.form&&Hv(a)}break n;case"textarea":qv(n,t.value,t.defaultValue);break n;case"select":e=t.value,e!=null&&eu(n,!!t.multiple,e,!1)}}}var uc=!1;function Kv(n,e,t){if(uc)return n(e,t);uc=!0;try{var a=n(e);return a}finally{if(uc=!1,(Zl!==null||tu!==null)&&(us(),Zl&&(e=Zl,n=tu,tu=Zl=null,yd(e),n)))for(e=0;e<n.length;e++)yd(n[e])}}function Er(n,e){var t=n.stateNode;if(t===null)return null;var a=t[Ye]||null;if(a===null)return null;t=a[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(n=n.type,a=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!a;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(q(231,e,typeof t));return t}var Xt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jc=!1;if(Xt)try{var $u={};Object.defineProperty($u,"passive",{get:function(){Jc=!0}}),window.addEventListener("test",$u,$u),window.removeEventListener("test",$u,$u)}catch{Jc=!1}var ga=null,s0=null,Xi=null;function Qv(){if(Xi)return Xi;var n,e=s0,t=e.length,a,l="value"in ga?ga.value:ga.textContent,u=l.length;for(n=0;n<t&&e[n]===l[n];n++);var s=t-n;for(a=1;a<=s&&e[t-a]===l[u-a];a++);return Xi=l.slice(n,1<a?1-a:void 0)}function $i(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ai(){return!0}function pd(){return!1}function Re(n){function e(t,a,l,u,s){this._reactName=t,this._targetInst=l,this.type=a,this.nativeEvent=u,this.target=s,this.currentTarget=null;for(var h in n)n.hasOwnProperty(h)&&(t=n[h],this[h]=t?t(u):u[h]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ai:pd,this.isPropagationStopped=pd,this}return Yn(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ai)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ai)},persist:function(){},isPersistent:Ai}),e}var qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xo=Re(qa),Kr=Yn({},qa,{view:0,detail:0}),ob=Re(Kr),rc,ic,Iu,$o=Yn({},Kr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:c0,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Iu&&(Iu&&n.type==="mousemove"?(rc=n.screenX-Iu.screenX,ic=n.screenY-Iu.screenY):ic=rc=0,Iu=n),rc)},movementY:function(n){return"movementY"in n?n.movementY:ic}}),gd=Re($o),sb=Yn({},$o,{dataTransfer:0}),cb=Re(sb),fb=Yn({},Kr,{relatedTarget:0}),oc=Re(fb),hb=Yn({},qa,{animationName:0,elapsedTime:0,pseudoElement:0}),db=Re(hb),mb=Yn({},qa,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),vb=Re(mb),yb=Yn({},qa,{data:0}),bd=Re(yb),pb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Eb(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=bb[n])?!!e[n]:!1}function c0(){return Eb}var Sb=Yn({},Kr,{key:function(n){if(n.key){var e=pb[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=$i(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?gb[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:c0,charCode:function(n){return n.type==="keypress"?$i(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?$i(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Tb=Re(Sb),wb=Yn({},$o,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ed=Re(wb),_b=Yn({},qa,{submitter:0}),Ob=Re(_b),Cb=Yn({},Kr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:c0}),zb=Re(Cb),xb=Yn({},qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ab=Re(xb),Db=Yn({},$o,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Rb=Re(Db),Mb=Yn({},qa,{newState:0,oldState:0,source:0}),Nb=Re(Mb),Bb=[9,13,27,32],f0=Xt&&"CompositionEvent"in window,ur=null;Xt&&"documentMode"in document&&(ur=document.documentMode);var Ub=Xt&&"TextEvent"in window&&!ur,Gv=Xt&&(!f0||ur&&8<ur&&11>=ur),Sd=" ",Td=!1;function Vv(n,e){switch(n){case"keyup":return Bb.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Xl=!1;function Hb(n,e){switch(n){case"compositionend":return Zv(e);case"keypress":return e.which!==32?null:(Td=!0,Sd);case"textInput":return n=e.data,n===Sd&&Td?null:n;default:return null}}function jb(n,e){if(Xl)return n==="compositionend"||!f0&&Vv(n,e)?(n=Qv(),Xi=s0=ga=null,Xl=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Gv&&e.locale!=="ko"?null:e.data;default:return null}}var qb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wd(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!qb[n.type]:e==="textarea"}function Xv(n,e,t,a){Zl?tu?tu.push(a):tu=[a]:Zl=a,e=jo(e,"onChange"),0<e.length&&(t=new Xo("onChange","change",null,t,a),n.push({event:t,listeners:e}))}var rr=null,Sr=null;function Yb(n){K1(n,0)}function Io(n){var e=er(n);if(Hv(e))return n}function _d(n,e){if(n==="change")return e}var $v=!1;if(Xt){var sc;if(Xt){var cc="oninput"in document;if(!cc){var Od=document.createElement("div");Od.setAttribute("oninput","return;"),cc=typeof Od.oninput=="function"}sc=cc}else sc=!1;$v=sc&&(!document.documentMode||9<document.documentMode)}function Cd(){rr&&(rr.detachEvent("onpropertychange",Iv),Sr=rr=null)}function Iv(n){if(n.propertyName==="value"&&Io(Sr)){var e=[];Xv(e,Sr,n,o0(n)),Kv(Yb,e)}}function Lb(n,e,t){n==="focusin"?(Cd(),rr=e,Sr=t,rr.attachEvent("onpropertychange",Iv)):n==="focusout"&&Cd()}function Kb(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Io(Sr)}function Qb(n,e){if(n==="click")return Io(e)}function Gb(n,e){if(n==="input"||n==="change")return Io(e)}function Vb(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Je=typeof Object.is=="function"?Object.is:Vb;function Tr(n,e){if(Je(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),a=Object.keys(e);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var l=t[a];if(!$c.call(e,l)||!Je(n[l],e[l]))return!1}return!0}function Fc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function zd(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function xd(n,e){var t=zd(n);n=0;for(var a;t;){if(t.nodeType===3){if(a=n+t.textContent.length,n<=e&&a>=e)return{node:t,offset:e-n};n=a}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=zd(t)}}function kv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?kv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Pv(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=Fc(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Fc(n.document)}return e}function h0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var Zb=Xt&&"documentMode"in document&&11>=document.documentMode,$l=null,Wc=null,ir=null,nf=!1;function Ad(n,e,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;nf||$l==null||$l!==Fc(a)||(a=$l,"selectionStart"in a&&h0(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ir&&Tr(ir,a)||(ir=a,a=jo(Wc,"onSelect"),0<a.length&&(e=new Xo("onSelect","select",null,e,t),n.push({event:e,listeners:a}),e.target=$l)))}function Fa(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Il={animationend:Fa("Animation","AnimationEnd"),animationiteration:Fa("Animation","AnimationIteration"),animationstart:Fa("Animation","AnimationStart"),transitionrun:Fa("Transition","TransitionRun"),transitionstart:Fa("Transition","TransitionStart"),transitioncancel:Fa("Transition","TransitionCancel"),transitionend:Fa("Transition","TransitionEnd")},fc={},Jv={};Xt&&(Jv=document.createElement("div").style,"AnimationEvent"in window||(delete Il.animationend.animation,delete Il.animationiteration.animation,delete Il.animationstart.animation),"TransitionEvent"in window||delete Il.transitionend.transition);function _l(n){if(fc[n])return fc[n];if(!Il[n])return n;var e=Il[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Jv)return fc[n]=e[t];return n}var Fv=_l("animationend"),Wv=_l("animationiteration"),ny=_l("animationstart"),Xb=_l("transitionrun"),$b=_l("transitionstart"),Ib=_l("transitioncancel"),ey=_l("transitionend"),ty=new Map,ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ef.push("scrollEnd");function pt(n,e){ty.set(n,e),wl(e,[n])}var kb=0;function $t(n,e){if(n.name!=null&&n.name!=="auto")return n.name;if(e.autoName!==null)return e.autoName;n=yt.identifierPrefix;var t=kb++;return n="_"+n+"t_"+t.toString(32)+"_",e.autoName=n}function Dd(n){if(n==null||typeof n=="string")return n;var e=null,t=su;if(t!==null)for(var a=0;a<t.length;a++){var l=n[t[a]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??n.default}function Wt(n,e){return n=Dd(n),e=Dd(e),e==null?n==="auto"?null:n:e==="auto"?null:e}var yo=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},tt=[],kl=0,d0=0;function ko(){for(var n=kl,e=d0=kl=0;e<n;){var t=tt[e];tt[e++]=null;var a=tt[e];tt[e++]=null;var l=tt[e];tt[e++]=null;var u=tt[e];if(tt[e++]=null,a!==null&&l!==null){var s=a.pending;s===null?l.next=l:(l.next=s.next,s.next=l),a.pending=l}u!==0&&ay(t,l,u)}}function Po(n,e,t,a){tt[kl++]=n,tt[kl++]=e,tt[kl++]=t,tt[kl++]=a,d0|=a,n.lanes|=a,n=n.alternate,n!==null&&(n.lanes|=a)}function m0(n,e,t,a){return Po(n,e,t,a),po(n)}function Ol(n,e){return Po(n,null,null,e),po(n)}function ay(n,e,t){n.lanes|=t;var a=n.alternate;a!==null&&(a.lanes|=t);for(var l=!1,u=n.return;u!==null;)u.childLanes|=t,a=u.alternate,a!==null&&(a.childLanes|=t),u.tag===22&&(n=u.stateNode,n===null||n._visibility&1||(l=!0)),n=u,u=u.return;return n.tag===3?(u=n.stateNode,l&&e!==null&&(l=31-ke(t),n=u.hiddenUpdates,a=n[l],a===null?n[l]=[e]:a.push(e),e.lane=t|536870912),u):null}function po(n){if(50<pr)throw pr=0,ao=null,Error(q(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var Pl={};function Pb(n,e,t,a){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function He(n,e,t,a){return new Pb(n,e,t,a)}function v0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Vt(n,e){var t=n.alternate;return t===null?(t=He(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&1206910976,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function ly(n,e){n.flags&=1206910978;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function Ii(n,e,t,a,l,u){var s=0;if(a=n,typeof a=="function")v0(a)&&(s=1);else if(typeof a=="string")s=_E(n,t,Rt.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(a){case Qc:return n=He(31,t,e,l),n.elementType=Qc,n.lanes=u,n;case Gl:return rl(t.children,l,u,e);case Sv:s=8,l|=24;break;case Yc:return n=He(12,t,e,l|2),n.elementType=Yc,n.lanes=u,n;case Lc:return n=He(13,t,e,l),n.elementType=Lc,n.lanes=u,n;case Kc:return n=He(19,t,e,l),n.elementType=Kc,n.lanes=u,n;case j2:case Gc:return n=l|32,n=He(30,t,e,n),n.elementType=Gc,n.lanes=u,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case zt:s=10;break n;case Tv:s=9;break n;case t0:s=11;break n;case a0:s=14;break n;case ma:s=16,a=null;break n}s=29,t=Error(q(130,n===null?"null":typeof n,"")),a=null}return e=He(s,t,e,l),e.elementType=n,e.type=a,e.lanes=u,e}function rl(n,e,t,a){return n=He(7,n,a,e),n.lanes=t,n}function hc(n,e,t){return n=He(6,n,null,e),n.lanes=t,n}function uy(n){var e=He(18,null,null,0);return e.stateNode=n,e}function dc(n,e,t){return e=He(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var Rd=new WeakMap;function rt(n,e){if(typeof n=="object"&&n!==null){var t=Rd.get(n);return t!==void 0?t:(e={value:n,source:e,stack:od(e)},Rd.set(n,e),e)}return{value:n,source:e,stack:od(e)}}var Jl=[],Fl=0,go=null,wr=0,at=[],lt=0,Na=null,At=1,Dt="";function Qt(n,e){Jl[Fl++]=wr,Jl[Fl++]=go,go=n,wr=e}function ry(n,e,t){at[lt++]=At,at[lt++]=Dt,at[lt++]=Na,Na=n;var a=At;n=Dt;var l=32-ke(a)-1;a&=~(1<<l),t+=1;var u=32-ke(e)+l;if(30<u){var s=l-l%5;u=(a&(1<<s)-1).toString(32),a>>=s,l-=s,At=1<<32-ke(e)+l|t<<l|a,Dt=u+n}else At=1<<u|t<<l|a,Dt=n}function Jo(n){n.return!==null&&(Qt(n,1),ry(n,1,0))}function y0(n){for(;n===go;)go=Jl[--Fl],Jl[Fl]=null,wr=Jl[--Fl],Jl[Fl]=null;for(;n===Na;)Na=at[--lt],at[lt]=null,Dt=at[--lt],at[lt]=null,At=at[--lt],at[lt]=null}function iy(n,e){at[lt++]=At,at[lt++]=Dt,at[lt++]=Na,At=e.id,Dt=e.overflow,Na=n}var fe=null,Qn=null,En=!1,_a=null,it=!1,tf=Error(q(519));function Ba(n){var e=Error(q(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _r(rt(e,n)),tf}function Md(n){var e=n.stateNode,t=n.type,a=n.memoizedProps;switch(e[ve]=n,e[Ye]=a,t){case"dialog":Sn("cancel",e),Sn("close",e);break;case"iframe":case"object":case"embed":Sn("load",e);break;case"video":case"audio":for(t=0;t<xr.length;t++)Sn(xr[t],e);break;case"source":Sn("error",e);break;case"img":case"image":case"link":Sn("error",e),Sn("load",e);break;case"details":Sn("toggle",e);break;case"input":Sn("invalid",e),jv(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Sn("invalid",e);break;case"textarea":Sn("invalid",e),Yv(e,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||a.suppressHydrationWarning===!0||G1(e.textContent,t)?(a.popover!=null&&(Sn("beforetoggle",e),Sn("toggle",e)),a.onScroll!=null&&Sn("scroll",e),a.onScrollEnd!=null&&Sn("scrollend",e),a.onClick!=null&&(e.onclick=xt),e=!0):e=!1,e||Ba(n,!0)}function bo(n){for(fe=n.return;fe;)switch(fe.tag){case 5:case 31:case 13:it=!1;return;case 27:case 3:it=!0;return;default:fe=fe.return}}function Ul(n){if(n!==fe)return!1;if(!En)return bo(n),En=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||Kf(n.type,n.memoizedProps)),t=!t),t&&Qn&&Ba(n),bo(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(q(317));Qn=Cm(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(q(317));Qn=Cm(n)}else e===27?(e=Qn,Ya(n.type)?(n=Zf,Zf=null,Qn=n):Qn=e):Qn=fe?ot(n.stateNode.nextSibling):null;return!0}function hl(){Qn=fe=null,En=!1}function mc(){var n=_a;return n!==null&&(Be===null?Be=n:Be.push.apply(Be,n),_a=null),n}function _r(n){_a===null?_a=[n]:_a.push(n)}var af=Bt(null),Cl=null,Gt=null;function ba(n,e,t){Vn(af,e._currentValue),e._currentValue=t}function Zt(n){n._currentValue=af.current,pe(af)}function ki(n,e,t){for(;n!==null;){var a=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),n===t)break;n=n.return}}function lf(n,e,t,a){var l=n.child;for(l!==null&&(l.return=n);l!==null;){var u=l.dependencies;if(u!==null){var s=l.child;u=u.firstContext;n:for(;u!==null;){var h=u;u=l;for(var m=0;m<e.length;m++)if(h.context===e[m]){u.lanes|=t,h=u.alternate,h!==null&&(h.lanes|=t),ki(u.return,t,n),a||(s=null);break n}u=h.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(q(341));s.lanes|=t,u=s.alternate,u!==null&&(u.lanes|=t),ki(s,t,n),s=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=t,s=l.alternate,s!==null&&(s.lanes|=t),ki(l.return,t,n),s=l.child,s=s!==null?s.sibling:null):s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===n){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function dl(n,e,t,a){n=null;for(var l=e,u=!1;l!==null;){if(!u){if(l.flags&524288)u=!0;else if(l.flags&262144)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(q(387));if(s=s.memoizedProps,s!==null){var h=l.type;Je(l.pendingProps.value,s.value)||(n!==null?n.push(h):n=[h])}}else if(l===co.current){if(s=l.alternate,s===null)throw Error(q(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(n!==null?n.push(Eu):n=[Eu])}l=l.return}return n!==null&&lf(e,n,t,a),e.flags|=262144,n!==null}function Eo(n){for(n=n.firstContext;n!==null;){if(!Je(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function ml(n){Cl=n,Gt=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function ye(n){return oy(Cl,n)}function Di(n,e){return Cl===null&&ml(n),oy(n,e)}function oy(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},Gt===null){if(n===null)throw Error(q(308));Gt=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else Gt=Gt.next=e;return t}var Jb=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,a){n.push(a)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},Fb=ue.unstable_scheduleCallback,Wb=ue.unstable_NormalPriority,ne={$$typeof:zt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function p0(){return{controller:new Jb,data:new Map,refCount:0}}function Qr(n){n.refCount--,n.refCount===0&&Fb(Wb,function(){n.controller.abort()})}function Nd(n,e){if(n.pendingLanes&4194048){var t=n.transitionTypes;for(t===null&&(t=n.transitionTypes=[]),n=0;n<e.length;n++){var a=e[n];t.indexOf(a)===-1&&t.push(a)}}}var tr=null;function n3(n){var e=n.transitionTypes;return n.transitionTypes=null,e}var or=null,uf=0,vl=0,au=null;function e3(n,e){if(or===null){var t=or=[];uf=0,vl=Z0(),au={status:"pending",value:void 0,then:function(a){t.push(a)}}}return uf++,e.then(Bd,Bd),e}function Bd(){if(--uf===0&&(tr=null,or!==null)){au!==null&&(au.status="fulfilled");var n=or;or=null,vl=0,au=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function t3(n,e){var t=[],a={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return n.then(function(){a.status="fulfilled",a.value=e;for(var l=0;l<t.length;l++)(0,t[l])(e)},function(l){for(a.status="rejected",a.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),a}var Ud=hn.S;hn.S=function(n,e){if(C1=$e(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&e3(n,e),tr!==null)for(var t=pu;t!==null;)Nd(t,tr),t=t.next;if(t=n.types,t!==null){for(var a=pu;a!==null;)Nd(a,t),a=a.next;if(vl!==0){a=tr,a===null&&(a=tr=[]);for(var l=0;l<t.length;l++){var u=t[l];a.indexOf(u)===-1&&a.push(u)}}}Ud!==null&&Ud(n,e)};var il=Bt(null);function g0(){var n=il.current;return n!==null?n:qn.pooledCache}function Pi(n,e){e===null?Vn(il,il.current):Vn(il,e.pool)}function sy(){var n=g0();return n===null?null:{parent:ne._currentValue,pool:n}}var xu=Error(q(460)),b0=Error(q(474)),Fo=Error(q(542)),So={then:function(){}};function Hd(n){return n=n.status,n==="fulfilled"||n==="rejected"}function cy(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(xt,xt),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,qd(n),n===void 0&&!("reason"in e)?Error(q(600)):n;default:if(typeof e.status=="string")e.then(xt,xt);else{if(n=qn,n!==null&&100<n.shellSuspendCounter)throw Error(q(482));n=e,n.status="pending",n.then(function(a){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=a}},function(a){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,qd(n),n}throw ol=e,xu}}function el(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(ol=t,xu):t}}var ol=null;function jd(){if(ol===null)throw Error(q(459));var n=ol;return ol=null,n}function qd(n){if(n===xu||n===Fo)throw Error(q(483))}var lu=null,Or=0;function Ri(n){var e=Or;return Or+=1,lu===null&&(lu=[]),cy(lu,n,e)}function fa(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function Mi(n,e){throw e.$$typeof===H2?Error(q(525)):(n=Object.prototype.toString.call(e),Error(q(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function fy(n){function e(w,E){if(n){var C=w.deletions;C===null?(w.deletions=[E],w.flags|=16):C.push(E)}}function t(w,E){if(!n)return null;for(;E!==null;)e(w,E),E=E.sibling;return null}function a(w){for(var E=new Map;w!==null;)w.key===null?E.set(w.index,w):E.set(w.key,w),w=w.sibling;return E}function l(w,E){return w=Vt(w,E),w.index=0,w.sibling=null,w}function u(w,E,C){return w.index=C,n?(C=w.alternate,C!==null?(C=C.index,C<E?(w.flags|=2,E):C):(w.flags|=134217730,E)):(w.flags|=1048576,E)}function s(w){return n&&w.alternate===null&&(w.flags|=134217730),w}function h(w,E,C,N){return E===null||E.tag!==6?(E=hc(C,w.mode,N),E.return=w,E):(E=l(E,C),E.return=w,E)}function m(w,E,C,N){var X=C.type;return X===Gl?(w=_(w,E,C.props.children,N,C.key),fa(w,C),w):E!==null&&(E.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===ma&&el(X)===E.type)?(E=l(E,C.props),fa(E,C),E.return=w,E):(E=Ii(C.type,C.key,C.props,null,w.mode,N),fa(E,C),E.return=w,E)}function g(w,E,C,N){return E===null||E.tag!==4||E.stateNode.containerInfo!==C.containerInfo||E.stateNode.implementation!==C.implementation?(E=dc(C,w.mode,N),E.return=w,E):(E=l(E,C.children||[]),E.return=w,E)}function _(w,E,C,N,X){return E===null||E.tag!==7?(E=rl(C,w.mode,N,X),E.return=w,E):(E=l(E,C),E.return=w,E)}function O(w,E,C){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return E=hc(""+E,w.mode,C),E.return=w,E;if(typeof E=="object"&&E!==null){switch(E.$$typeof){case _i:return C=Ii(E.type,E.key,E.props,null,w.mode,C),fa(C,E),C.return=w,C;case Wu:return E=dc(E,w.mode,C),E.return=w,E;case ma:return E=el(E),O(w,E,C)}if(nr(E)||Xu(E))return E=rl(E,w.mode,C,null),E.return=w,E;if(typeof E.then=="function")return O(w,Ri(E),C);if(E.$$typeof===zt)return O(w,Di(w,E),C);Mi(w,E)}return null}function b(w,E,C,N){var X=E!==null?E.key:null;if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return X!==null?null:h(w,E,""+C,N);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case _i:return C.key===X?m(w,E,C,N):null;case Wu:return C.key===X?g(w,E,C,N):null;case ma:return C=el(C),b(w,E,C,N)}if(nr(C)||Xu(C))return X!==null?null:_(w,E,C,N,null);if(typeof C.then=="function")return b(w,E,Ri(C),N);if(C.$$typeof===zt)return b(w,E,Di(w,C),N);Mi(w,C)}return null}function T(w,E,C,N,X){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return w=w.get(C)||null,h(E,w,""+N,X);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case _i:return w=w.get(N.key===null?C:N.key)||null,m(E,w,N,X);case Wu:return w=w.get(N.key===null?C:N.key)||null,g(E,w,N,X);case ma:return N=el(N),T(w,E,C,N,X)}if(nr(N)||Xu(N))return w=w.get(C)||null,_(E,w,N,X,null);if(typeof N.then=="function")return T(w,E,C,Ri(N),X);if(N.$$typeof===zt)return T(w,E,C,Di(E,N),X);Mi(E,N)}return null}function B(w,E,C,N){for(var X=null,cn=null,F=E,nn=E=0,Cn=null;F!==null&&nn<C.length;nn++){F.index>nn?(Cn=F,F=null):Cn=F.sibling;var on=b(w,F,C[nn],N);if(on===null){F===null&&(F=Cn);break}n&&F&&on.alternate===null&&e(w,F),E=u(on,E,nn),cn===null?X=on:cn.sibling=on,cn=on,F=Cn}if(nn===C.length)return t(w,F),En&&Qt(w,nn),X;if(F===null){for(;nn<C.length;nn++)F=O(w,C[nn],N),F!==null&&(E=u(F,E,nn),cn===null?X=F:cn.sibling=F,cn=F);return En&&Qt(w,nn),X}for(F=a(F);nn<C.length;nn++)Cn=T(F,w,nn,C[nn],N),Cn!==null&&(n&&(on=Cn.alternate,on!==null&&F.delete(on.key===null?nn:on.key)),E=u(Cn,E,nn),cn===null?X=Cn:cn.sibling=Cn,cn=Cn);return n&&F.forEach(function(he){return e(w,he)}),En&&Qt(w,nn),X}function L(w,E,C,N){if(C==null)throw Error(q(151));for(var X=null,cn=null,F=E,nn=E=0,Cn=null,on=C.next();F!==null&&!on.done;nn++,on=C.next()){F.index>nn?(Cn=F,F=null):Cn=F.sibling;var he=b(w,F,on.value,N);if(he===null){F===null&&(F=Cn);break}n&&F&&he.alternate===null&&e(w,F),E=u(he,E,nn),cn===null?X=he:cn.sibling=he,cn=he,F=Cn}if(on.done)return t(w,F),En&&Qt(w,nn),X;if(F===null){for(;!on.done;nn++,on=C.next())on=O(w,on.value,N),on!==null&&(E=u(on,E,nn),cn===null?X=on:cn.sibling=on,cn=on);return En&&Qt(w,nn),X}for(F=a(F);!on.done;nn++,on=C.next())on=T(F,w,nn,on.value,N),on!==null&&(n&&(Cn=on.alternate,Cn!==null&&F.delete(Cn.key===null?nn:Cn.key)),E=u(on,E,nn),cn===null?X=on:cn.sibling=on,cn=on);return n&&F.forEach(function(Me){return e(w,Me)}),En&&Qt(w,nn),X}function $(w,E,C,N){if(typeof C=="object"&&C!==null&&C.type===Gl&&C.key===null&&C.props.ref===void 0&&(C=C.props.children),typeof C=="object"&&C!==null){switch(C.$$typeof){case _i:n:{for(var X=C.key;E!==null;){if(E.key===X){if(X=C.type,X===Gl){if(E.tag===7){t(w,E.sibling),N=l(E,C.props.children),fa(N,C),N.return=w,w=N;break n}}else if(E.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===ma&&el(X)===E.type){t(w,E.sibling),N=l(E,C.props),fa(N,C),N.return=w,w=N;break n}t(w,E);break}else e(w,E);E=E.sibling}C.type===Gl?(N=rl(C.props.children,w.mode,N,C.key),fa(N,C),N.return=w,w=N):(N=Ii(C.type,C.key,C.props,null,w.mode,N),fa(N,C),N.return=w,w=N)}return s(w);case Wu:n:{for(X=C.key;E!==null;){if(E.key===X)if(E.tag===4&&E.stateNode.containerInfo===C.containerInfo&&E.stateNode.implementation===C.implementation){t(w,E.sibling),N=l(E,C.children||[]),N.return=w,w=N;break n}else{t(w,E);break}else e(w,E);E=E.sibling}N=dc(C,w.mode,N),N.return=w,w=N}return s(w);case ma:return C=el(C),$(w,E,C,N)}if(nr(C))return B(w,E,C,N);if(Xu(C)){if(X=Xu(C),typeof X!="function")throw Error(q(150));return C=X.call(C),L(w,E,C,N)}if(typeof C.then=="function")return $(w,E,Ri(C),N);if(C.$$typeof===zt)return $(w,E,Di(w,C),N);Mi(w,C)}return typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint"?(C=""+C,E!==null&&E.tag===6?(t(w,E.sibling),N=l(E,C),N.return=w,w=N):(t(w,E),N=hc(C,w.mode,N),N.return=w,w=N),s(w)):t(w,E)}return function(w,E,C,N){try{Or=0;var X=$(w,E,C,N);return lu=null,X}catch(F){if(F===xu||F===Fo)throw F;var cn=He(29,F,null,w.mode);return cn.lanes=N,cn.return=w,cn}finally{}}}var yl=fy(!0),hy=fy(!1),va=!1;function E0(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rf(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Oa(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function Ca(n,e,t){var a=n.updateQueue;if(a===null)return null;if(a=a.shared,An&2){var l=a.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),a.pending=e,e=po(n),ay(n,null,t),e}return Po(n,a,e,t),po(n)}function sr(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,Av(n,t)}}function vc(n,e){var t=n.updateQueue,a=n.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var l=null,u=null;if(t=t.firstBaseUpdate,t!==null){do{var s={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};u===null?l=u=s:u=u.next=s,t=t.next}while(t!==null);u===null?l=u=e:u=u.next=e}else l=u=e;t={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:a.shared,callbacks:a.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var of=!1;function cr(){if(of){var n=au;if(n!==null)throw n}}function fr(n,e,t,a){of=!1;var l=n.updateQueue;va=!1;var u=l.firstBaseUpdate,s=l.lastBaseUpdate,h=l.shared.pending;if(h!==null){l.shared.pending=null;var m=h,g=m.next;m.next=null,s===null?u=g:s.next=g,s=m;var _=n.alternate;_!==null&&(_=_.updateQueue,h=_.lastBaseUpdate,h!==s&&(h===null?_.firstBaseUpdate=g:h.next=g,_.lastBaseUpdate=m))}if(u!==null){var O=l.baseState;s=0,_=g=m=null,h=u;do{var b=h.lane&-536870913,T=b!==h.lane;if(T?(On&b)===b:(a&b)===b){b!==0&&b===vl&&(of=!0),_!==null&&(_=_.next={lane:0,tag:h.tag,payload:h.payload,callback:null,next:null});n:{var B=n,L=h;b=e;var $=t;switch(L.tag){case 1:if(B=L.payload,typeof B=="function"){O=B.call($,O,b);break n}O=B;break n;case 3:B.flags=B.flags&-65537|128;case 0:if(B=L.payload,b=typeof B=="function"?B.call($,O,b):B,b==null)break n;O=Yn({},O,b);break n;case 2:va=!0}}b=h.callback,b!==null&&(n.flags|=64,T&&(n.flags|=8192),T=l.callbacks,T===null?l.callbacks=[b]:T.push(b))}else T={lane:b,tag:h.tag,payload:h.payload,callback:h.callback,next:null},_===null?(g=_=T,m=O):_=_.next=T,s|=b;if(h=h.next,h===null){if(h=l.shared.pending,h===null)break;T=h,h=T.next,T.next=null,l.lastBaseUpdate=T,l.shared.pending=null}}while(!0);_===null&&(m=O),l.baseState=m,l.firstBaseUpdate=g,l.lastBaseUpdate=_,u===null&&(l.shared.lanes=0),ja|=s,n.lanes=s,n.memoizedState=O}}function dy(n,e){if(typeof n!="function")throw Error(q(191,n));n.call(e)}function my(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)dy(t[n],e)}var Ua=Bt(null),To=Bt(0);function Yd(n,e){n=Jt,Vn(To,n),Vn(Ua,e),Jt=n|e.baseLanes}function sf(){Vn(To,Jt),Vn(Ua,Ua.current)}function S0(){Jt=To.current,pe(Ua),pe(To)}var Ee=Bt(null),we=null;function za(n){var e=n.alternate;Vn(ge,ge.current&1),Vn(Ee,n),we===null&&(e===null||Ua.current!==null||e.memoizedState!==null)&&(we=n)}function cf(n){Vn(ge,ge.current),Vn(Ee,n),we===null&&(we=n)}function vy(n){n.tag===22?(Vn(ge,ge.current),Vn(Ee,n),we===null&&(we=n)):xa()}function xa(){Vn(ge,ge.current),Vn(Ee,Ee.current)}function Ve(n){pe(Ee),we===n&&(we=null),pe(ge)}var ge=Bt(0);function Cr(n,e){Vn(Ee,Ee.current),Vn(ge,e)}function T0(n){pe(ge),pe(Ee),we===n&&(we=null)}function wo(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Vf(t)||k0(t)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var It=0,gn=null,jn=null,Wn=null,_o=!1,uu=!1,pl=!1,Oo=0,zr=0,ru=null,a3=0;function kn(){throw Error(q(321))}function w0(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Je(n[t],e[t]))return!1;return!0}function _0(n,e,t,a,l,u){return It=u,gn=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,hn.H=n===null||n.memoizedState===null?Xy:$y,pl=!1,u=t(a,l),pl=!1,uu&&(u=py(e,t,a,l)),yy(n),u}function yy(n){hn.H=Co;var e=jn!==null&&jn.next!==null;if(It=0,Wn=jn=gn=null,_o=!1,zr=0,ru=null,e)throw Error(q(300));n===null||ee||(n=n.dependencies,n!==null&&Eo(n)&&(ee=!0))}function py(n,e,t,a){gn=n;var l=0;do{if(uu&&(ru=null),zr=0,uu=!1,25<=l)throw Error(q(301));if(l+=1,Wn=jn=null,n.updateQueue!=null){var u=n.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}hn.H=f3,u=e(t,a)}while(uu);return u}function l3(){var n=hn.H,e=n.useState()[0];return e=typeof e.then=="function"?Gr(e):e,n=n.useState()[0],(jn!==null?jn.memoizedState:null)!==n&&(gn.flags|=1024),e}function O0(){var n=Oo!==0;return Oo=0,n}function C0(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function z0(n){if(_o){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}_o=!1}It=0,Wn=jn=gn=null,uu=!1,zr=Oo=0,ru=null}function Ae(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wn===null?gn.memoizedState=Wn=n:Wn=Wn.next=n,Wn}function Fn(){if(jn===null){var n=gn.alternate;n=n!==null?n.memoizedState:null}else n=jn.next;var e=Wn===null?gn.memoizedState:Wn.next;if(e!==null)Wn=e,jn=n;else{if(n===null)throw gn.alternate===null?Error(q(467)):Error(q(310));jn=n,n={memoizedState:jn.memoizedState,baseState:jn.baseState,baseQueue:jn.baseQueue,queue:jn.queue,next:null},Wn===null?gn.memoizedState=Wn=n:Wn=Wn.next=n}return Wn}function Wo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Gr(n){var e=zr;return zr+=1,ru===null&&(ru=[]),n=cy(ru,n,e),e=gn,(Wn===null?e.memoizedState:Wn.next)===null&&(e=e.alternate,hn.H=e===null||e.memoizedState===null?Xy:$y),n}function ns(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return Gr(n);if(n.$$typeof===Y2)return;if(n.$$typeof===zt)return ye(n)}throw Error(q(438,String(n)))}function x0(n){var e=null,t=gn.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var a=gn.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=Wo(),gn.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),a=0;a<n;a++)t[a]=q2;return e.index++,t}function kt(n,e){return typeof e=="function"?e(n):e}function Ji(n){var e=Fn();return A0(e,jn,n)}function A0(n,e,t){var a=n.queue;if(a===null)throw Error(q(311));a.lastRenderedReducer=t;var l=n.baseQueue,u=a.pending;if(u!==null){if(l!==null){var s=l.next;l.next=u.next,u.next=s}e.baseQueue=l=u,a.pending=null}if(u=n.baseState,l===null)n.memoizedState=u;else{e=l.next;var h=s=null,m=null,g=e,_=!1;do{var O=g.lane&-536870913;if(O!==g.lane?(On&O)===O:(It&O)===O){var b=g.revertLane;if(b===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),O===vl&&(_=!0);else if((It&b)===b){g=g.next,b===vl&&(_=!0);continue}else O={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(h=m=O,s=u):m=m.next=O,gn.lanes|=b,ja|=b;O=g.action,pl&&t(u,O),u=g.hasEagerState?g.eagerState:t(u,O)}else b={lane:O,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(h=m=b,s=u):m=m.next=b,gn.lanes|=O,ja|=O;g=g.next}while(g!==null&&g!==e);if(m===null?s=u:m.next=h,!Je(u,n.memoizedState)&&(ee=!0,_&&(t=au,t!==null)))throw t;n.memoizedState=u,n.baseState=s,n.baseQueue=m,a.lastRenderedState=u}return l===null&&(a.lanes=0),[n.memoizedState,a.dispatch]}function yc(n){var e=Fn(),t=e.queue;if(t===null)throw Error(q(311));t.lastRenderedReducer=n;var a=t.dispatch,l=t.pending,u=e.memoizedState;if(l!==null){t.pending=null;var s=l=l.next;do u=n(u,s.action),s=s.next;while(s!==l);Je(u,e.memoizedState)||(ee=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),t.lastRenderedState=u}return[u,a]}function gy(n,e,t){var a=gn,l=Fn(),u=En;if(u){if(t===void 0)throw Error(q(407));t=t()}else t=e();var s=!Je((jn||l).memoizedState,t);if(s&&(l.memoizedState=t,ee=!0),l=l.queue,D0(Sy.bind(null,a,l,n),[n]),n=l.getSnapshot!==e||s||Wn!==null&&(Wn.memoizedState.tag&1)!==0,du(n?9:8,{destroy:void 0},Ey.bind(null,a,l,t,e),null),n){if(a.flags|=2048,qn===null)throw Error(q(349));u||It&127||by(a,e,t)}return t}function by(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=gn.updateQueue,e===null?(e=Wo(),gn.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Ey(n,e,t,a){e.value=t,e.getSnapshot=a,Ty(e)&&wy(n)}function Sy(n,e,t){return t(function(){Ty(e)&&wy(n)})}function Ty(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Je(n,t)}catch{return!0}}function wy(n){var e=Ol(n,2);e!==null&&je(e,n,2)}function ff(n){var e=Ae();if(typeof n=="function"){var t=n;if(n=t(),pl){pa(!0);try{t()}finally{pa(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:kt,lastRenderedState:n},e}function _y(n,e,t,a){return n.baseState=t,A0(n,jn,typeof a=="function"?a:kt)}function u3(n,e,t,a,l){if(ts(n))throw Error(q(485));if(n=e.action,n!==null){var u={payload:l,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){u.listeners.push(s)}};hn.T!==null?t(!0):u.isTransition=!1,a(u),t=e.pending,t===null?(u.next=e.pending=u,Oy(e,u)):(u.next=t.next,e.pending=t.next=u)}}function Oy(n,e){var t=e.action,a=e.payload,l=n.state;if(e.isTransition){var u=hn.T,s={};s.types=u!==null?u.types:null,hn.T=s;try{var h=t(l,a),m=hn.S;m!==null&&m(s,h),Ld(n,e,h)}catch(g){hf(n,e,g)}finally{u!==null&&s.types!==null&&(u.types=s.types),hn.T=u}}else try{u=t(l,a),Ld(n,e,u)}catch(g){hf(n,e,g)}}function Ld(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Kd(n,e,a)},function(a){return hf(n,e,a)}):Kd(n,e,t)}function Kd(n,e,t){e.status="fulfilled",e.value=t,Cy(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,Oy(n,t)))}function hf(n,e,t){var a=n.pending;if(n.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=t,Cy(e),e=e.next;while(e!==a)}n.action=null}function Cy(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function zy(n,e){return e}function Qd(n,e){if(En){var t=qn.formState;if(t!==null){n:{var a=gn;if(En){if(Qn){e:{for(var l=Qn,u=it;l.nodeType!==8;){if(!u){l=null;break e}if(l=ot(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Qn=ot(l.nextSibling),a=l.data==="F!";break n}}Ba(a)}a=!1}a&&(e=t[0])}}return t=Ae(),t.memoizedState=t.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zy,lastRenderedState:e},t.queue=a,t=Gy.bind(null,gn,a),a.dispatch=t,a=ff(!1),u=B0.bind(null,gn,!1,a.queue),a=Ae(),l={state:e,dispatch:null,action:n,pending:null},a.queue=l,t=u3.bind(null,gn,l,u,t),l.dispatch=t,a.memoizedState=n,[e,t,!1]}function Gd(n){var e=Fn();return xy(e,jn,n)}function xy(n,e,t){if(e=A0(n,e,zy)[0],n=Ji(kt)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=Gr(e)}catch(s){throw s===xu?Fo:s}else a=e;e=Fn();var l=e.queue,u=l.dispatch;return t!==e.memoizedState&&(gn.flags|=2048,du(9,{destroy:void 0},r3.bind(null,l,t),null)),[a,u,n]}function r3(n,e){n.action=e}function Vd(n){var e=Fn(),t=jn;if(t!==null)return xy(e,t,n);Fn(),e=e.memoizedState,t=Fn();var a=t.queue.dispatch;return t.memoizedState=n,[e,a,!1]}function du(n,e,t,a){return n={tag:n,create:t,deps:a,inst:e,next:null},e=gn.updateQueue,e===null&&(e=Wo(),gn.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(a=t.next,t.next=n,n.next=a,e.lastEffect=n),n}function Ay(){return Fn().memoizedState}function Fi(n,e,t,a){var l=Ae();gn.flags|=n,l.memoizedState=du(1|e,{destroy:void 0},t,a===void 0?null:a)}function es(n,e,t,a){var l=Fn();a=a===void 0?null:a;var u=l.memoizedState.inst;jn!==null&&a!==null&&w0(a,jn.memoizedState.deps)?l.memoizedState=du(e,u,t,a):(gn.flags|=n,l.memoizedState=du(1|e,u,t,a))}function Zd(n,e){Fi(8390656,8,n,e)}function D0(n,e){es(2048,8,n,e)}function i3(n){gn.flags|=4;var e=gn.updateQueue;if(e===null)e=Wo(),gn.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function Dy(n){var e=Fn().memoizedState;return i3({ref:e,nextImpl:n}),function(){if(An&2)throw Error(q(440));return e.impl.apply(void 0,arguments)}}function Ry(n,e){return es(4,2,n,e)}function My(n,e){return es(4,4,n,e)}function Ny(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function By(n,e,t){t=t!=null?t.concat([n]):null,es(4,4,Ny.bind(null,e,n),t)}function R0(){}function Uy(n,e){var t=Fn();e=e===void 0?null:e;var a=t.memoizedState;return e!==null&&w0(e,a[1])?a[0]:(t.memoizedState=[n,e],n)}function Hy(n,e){var t=Fn();e=e===void 0?null:e;var a=t.memoizedState;if(e!==null&&w0(e,a[1]))return a[0];if(a=n(),pl){pa(!0);try{n()}finally{pa(!1)}}return t.memoizedState=[a,e],a}function M0(n,e,t){return t===void 0||It&1073741824&&!(On&261930)?n.memoizedState=e:(n.memoizedState=t,n=x1(),gn.lanes|=n,ja|=n,t)}function jy(n,e,t,a){return Je(t,e)?t:Ua.current!==null?(n=M0(n,t,a),Je(n,e)||(ee=!0),n):!(It&106)||It&1073741824&&!(On&261930)?(ee=!0,n.memoizedState=t):(n=x1(),gn.lanes|=n,ja|=n,e)}function qy(n,e,t,a,l){var u=Dn.p;Dn.p=u!==0&&8>u?u:8;var s=hn.T,h={};h.types=s!==null?s.types:null,hn.T=h,B0(n,!1,e,t);try{var m=l(),g=hn.S;if(g!==null&&g(h,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var _=t3(m,a);hr(n,e,_,Pe(n))}else hr(n,e,a,Pe(n))}catch(O){hr(n,e,{then:function(){},status:"rejected",reason:O},Pe())}finally{Dn.p=u,s!==null&&h.types!==null&&(s.types=h.types),hn.T=s}}function o3(){}function df(n,e,t,a){if(n.tag!==5)throw Error(q(476));var l=Yy(n).queue;qy(n,l,e,ul,t===null?o3:function(){return Ly(n),t(a)})}function Yy(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:ul,baseState:ul,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:kt,lastRenderedState:ul},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:kt,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function Ly(n){var e=Yy(n);e.next===null&&(e=n.alternate.memoizedState),hr(n,e.next.queue,{},Pe())}function N0(){return ye(Eu)}function Ky(){return Fn().memoizedState}function Qy(){return Fn().memoizedState}function s3(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=Pe();n=Oa(t);var a=Ca(e,n,t);a!==null&&(je(a,e,t),sr(a,e,t)),e={cache:p0()},n.payload=e;return}e=e.return}}function c3(n,e,t){var a=Pe();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},ts(n)?Vy(e,t):(t=m0(n,e,t,a),t!==null&&(je(t,n,a),Zy(t,e,a)))}function Gy(n,e,t){var a=Pe();hr(n,e,t,a)}function hr(n,e,t,a){var l={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(ts(n))Vy(e,l);else{var u=n.alternate;if(n.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var s=e.lastRenderedState,h=u(s,t);if(l.hasEagerState=!0,l.eagerState=h,Je(h,s))return Po(n,e,l,0),qn===null&&ko(),!1}catch{}finally{}if(t=m0(n,e,l,a),t!==null)return je(t,n,a),Zy(t,e,a),!0}return!1}function B0(n,e,t,a){if(a={lane:2,revertLane:Z0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ts(n)){if(e)throw Error(q(479))}else e=m0(n,t,a,2),e!==null&&je(e,n,2)}function ts(n){var e=n.alternate;return n===gn||e!==null&&e===gn}function Vy(n,e){uu=_o=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Zy(n,e,t){if(t&4194048){var a=e.lanes;a&=n.pendingLanes,t|=a,e.lanes=t,Av(n,t)}}var Co={readContext:ye,use:ns,useCallback:kn,useContext:kn,useEffect:kn,useImperativeHandle:kn,useLayoutEffect:kn,useInsertionEffect:kn,useMemo:kn,useReducer:kn,useRef:kn,useState:kn,useDebugValue:kn,useDeferredValue:kn,useTransition:kn,useSyncExternalStore:kn,useId:kn,useHostTransitionStatus:kn,useFormState:kn,useActionState:kn,useOptimistic:kn,useMemoCache:kn,useCacheRefresh:kn,useEffectEvent:kn},Xy={readContext:ye,use:ns,useCallback:function(n,e){return Ae().memoizedState=[n,e===void 0?null:e],n},useContext:ye,useEffect:Zd,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,Fi(4194308,4,Ny.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Fi(4194308,4,n,e)},useInsertionEffect:function(n,e){Fi(4,2,n,e)},useMemo:function(n,e){var t=Ae();e=e===void 0?null:e;var a=n();if(pl){pa(!0);try{n()}finally{pa(!1)}}return t.memoizedState=[a,e],a},useReducer:function(n,e,t){var a=Ae();if(t!==void 0){var l=t(e);if(pl){pa(!0);try{t(e)}finally{pa(!1)}}}else l=e;return a.memoizedState=a.baseState=l,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:l},a.queue=n,n=n.dispatch=c3.bind(null,gn,n),[a.memoizedState,n]},useRef:function(n){var e=Ae();return n={current:n},e.memoizedState=n},useState:function(n){n=ff(n);var e=n.queue,t=Gy.bind(null,gn,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:R0,useDeferredValue:function(n,e){var t=Ae();return M0(t,n,e)},useTransition:function(){var n=ff(!1);return n=qy.bind(null,gn,n.queue,!0,!1),Ae().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var a=gn,l=Ae();if(En){if(t===void 0)throw Error(q(407));t=t()}else{if(t=e(),qn===null)throw Error(q(349));On&127||by(a,e,t)}l.memoizedState=t;var u={value:t,getSnapshot:e};return l.queue=u,Zd(Sy.bind(null,a,u,n),[n]),a.flags|=2048,du(9,{destroy:void 0},Ey.bind(null,a,u,t,e),null),t},useId:function(){var n=Ae(),e=qn.identifierPrefix;if(En){var t=Dt,a=At;t=(a&~(1<<32-ke(a)-1)).toString(32)+t,e="_"+e+"R_"+t,t=Oo++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=a3++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:N0,useFormState:Qd,useActionState:Qd,useOptimistic:function(n){var e=Ae();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=B0.bind(null,gn,!0,t),t.dispatch=e,[n,e]},useMemoCache:x0,useCacheRefresh:function(){return Ae().memoizedState=s3.bind(null,gn)},useEffectEvent:function(n){var e=Ae(),t={impl:n};return e.memoizedState=t,function(){if(An&2)throw Error(q(440));return t.impl.apply(void 0,arguments)}}},$y={readContext:ye,use:ns,useCallback:Uy,useContext:ye,useEffect:D0,useImperativeHandle:By,useInsertionEffect:Ry,useLayoutEffect:My,useMemo:Hy,useReducer:Ji,useRef:Ay,useState:function(){return Ji(kt)},useDebugValue:R0,useDeferredValue:function(n,e){var t=Fn();return jy(t,jn.memoizedState,n,e)},useTransition:function(){var n=Ji(kt)[0],e=Fn().memoizedState;return[typeof n=="boolean"?n:Gr(n),e]},useSyncExternalStore:gy,useId:Ky,useHostTransitionStatus:N0,useFormState:Gd,useActionState:Gd,useOptimistic:function(n,e){var t=Fn();return _y(t,jn,n,e)},useMemoCache:x0,useCacheRefresh:Qy,useEffectEvent:Dy},f3={readContext:ye,use:ns,useCallback:Uy,useContext:ye,useEffect:D0,useImperativeHandle:By,useInsertionEffect:Ry,useLayoutEffect:My,useMemo:Hy,useReducer:yc,useRef:Ay,useState:function(){return yc(kt)},useDebugValue:R0,useDeferredValue:function(n,e){var t=Fn();return jn===null?M0(t,n,e):jy(t,jn.memoizedState,n,e)},useTransition:function(){var n=yc(kt)[0],e=Fn().memoizedState;return[typeof n=="boolean"?n:Gr(n),e]},useSyncExternalStore:gy,useId:Ky,useHostTransitionStatus:N0,useFormState:Vd,useActionState:Vd,useOptimistic:function(n,e){var t=Fn();return jn!==null?_y(t,jn,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:x0,useCacheRefresh:Qy,useEffectEvent:Dy};function pc(n,e,t,a){e=n.memoizedState,t=t(a,e),t=t==null?e:Yn({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var mf={enqueueSetState:function(n,e,t){n=n._reactInternals;var a=Pe(),l=Oa(a);l.payload=e,t!=null&&(l.callback=t),e=Ca(n,l,a),e!==null&&(je(e,n,a),sr(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var a=Pe(),l=Oa(a);l.tag=1,l.payload=e,t!=null&&(l.callback=t),e=Ca(n,l,a),e!==null&&(je(e,n,a),sr(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Pe(),a=Oa(t);a.tag=2,e!=null&&(a.callback=e),e=Ca(n,a,t),e!==null&&(je(e,n,t),sr(e,n,t))}};function Xd(n,e,t,a,l,u,s){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(a,u,s):e.prototype&&e.prototype.isPureReactComponent?!Tr(t,a)||!Tr(l,u):!0}function $d(n,e,t,a){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,a),e.state!==n&&mf.enqueueReplaceState(e,e.state,null)}function gl(n,e){var t=e;if("ref"in e){t={};for(var a in e)a!=="ref"&&(t[a]=e[a])}if(n=n.defaultProps){t===e&&(t=Yn({},t));for(var l in n)t[l]===void 0&&(t[l]=n[l])}return t}function Iy(n){yo(n)}function ky(n){console.error(n)}function Py(n){yo(n)}function zo(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Id(n,e,t){try{var a=n.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function vf(n,e,t){return t=Oa(t),t.tag=3,t.payload={element:null},t.callback=function(){zo(n,e)},t}function Jy(n){return n=Oa(n),n.tag=3,n}function Fy(n,e,t,a){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var u=a.value;n.payload=function(){return l(u)},n.callback=function(){Id(e,t,a)}}var s=t.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Id(e,t,a),typeof l!="function"&&(Aa===null?Aa=new Set([this]):Aa.add(this));var h=a.stack;this.componentDidCatch(a.value,{componentStack:h!==null?h:""})})}function h3(n,e,t,a,l){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=t.alternate,e!==null&&dl(e,t,l,!0),t=Ee.current,t!==null){switch(t.tag){case 31:case 13:case 19:return we===null?Uo():t.alternate===null&&Pn===0&&(Pn=3),t.flags&=-257,t.flags|=65536,t.lanes=l,a===So?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([a]):e.add(a),_c(n,a,l)),!1;case 22:return t.flags|=65536,a===So?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([a]):t.add(a)),_c(n,a,l)),!1}throw Error(q(435,t.tag))}return _c(n,a,l),Uo(),!1}if(En)return e=Ee.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=l,a!==tf&&(n=Error(q(422),{cause:a}),_r(rt(n,t)))):(a!==tf&&(e=Error(q(423),{cause:a}),_r(rt(e,t))),n=n.current.alternate,n.flags|=65536,l&=-l,n.lanes|=l,a=rt(a,t),l=vf(n.stateNode,a,l),vc(n,l),Pn!==4&&(Pn=2)),!1;var u=Error(q(520),{cause:a});if(u=rt(u,t),yr===null?yr=[u]:yr.push(u),Pn!==4&&(Pn=2),e===null)return!0;a=rt(a,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=l&-l,t.lanes|=n,n=vf(t.stateNode,a,n),vc(t,n),!1;case 1:if(e=t.type,u=t.stateNode,!(t.flags&128)&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Aa===null||!Aa.has(u))))return t.flags|=65536,l&=-l,t.lanes|=l,l=Jy(l),Fy(l,n,t,a),vc(t,l),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var U0=Error(q(461)),ee=!1;function ae(n,e,t,a){e.child=n===null?hy(e,null,t,a):yl(e,n.child,t,a)}function kd(n,e,t,a,l){t=t.render;var u=e.ref;if("ref"in a){var s={};for(var h in a)h!=="ref"&&(s[h]=a[h])}else s=a;return ml(e),a=_0(n,e,t,s,u,l),h=O0(),n!==null&&!ee?(C0(n,e,l),Pt(n,e,l)):(En&&h&&Jo(e),e.flags|=1,ae(n,e,a,l),e.child)}function Pd(n,e,t,a,l){if(n===null){var u=t.type;return typeof u=="function"&&!v0(u)&&u.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=u,Wy(n,e,u,a,l)):(n=Ii(t.type,null,a,e,e.mode,l),n.ref=e.ref,n.return=e,e.child=n)}if(u=n.child,!j0(n,l)){var s=u.memoizedProps;if(t=t.compare,t=t!==null?t:Tr,t(s,a)&&n.ref===e.ref)return Pt(n,e,l)}return e.flags|=1,n=Vt(u,a),n.ref=e.ref,n.return=e,e.child=n}function Wy(n,e,t,a,l){if(n!==null){var u=n.memoizedProps;if(Tr(u,a)&&n.ref===e.ref)if(ee=!1,e.pendingProps=a=u,j0(n,l))n.flags&131072&&(ee=!0);else return e.lanes=n.lanes,Pt(n,e,l)}return yf(n,e,t,a,l)}function n1(n,e,t,a){var l=a.children,u=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(e.flags&128){if(u=u!==null?u.baseLanes|t:t,n!==null){for(a=e.child=n.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~u}else a=0,e.child=null;return Jd(n,e,u,t,a)}if(t&536870912)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&Pi(e,u!==null?u.cachePool:null),u!==null?Yd(e,u):sf(),vy(e);else return a=e.lanes=536870912,Jd(n,e,u!==null?u.baseLanes|t:t,t,a)}else u!==null?(Pi(e,u.cachePool),Yd(e,u),xa(),e.memoizedState=null):(n!==null&&Pi(e,null),sf(),xa());return ae(n,e,l,t),e.child}function dr(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Jd(n,e,t,a,l){var u=g0();return u=u===null?null:{parent:ne._currentValue,pool:u},e.memoizedState={baseLanes:t,cachePool:u},n!==null&&Pi(e,null),sf(),vy(e),n!==null&&dl(n,e,a,!0),e.childLanes=l,null}function Wi(n,e){return e=as({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function Fd(n,e,t){return yl(e,n.child,null,t),n=Wi(e,e.pendingProps),n.flags|=2,Ve(e),e.memoizedState=null,n}function d3(n,e,t){var a=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(En){if(a.mode==="hidden")return n=Wi(e,a),e.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},dr(null,n);if(cf(e),(n=Qn)?(n=W1(n,it),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:Na!==null?{id:At,overflow:Dt}:null,retryLane:536870912,hydrationErrors:null},t=uy(n),t.return=e,e.child=t,fe=e,Qn=null)):n=null,n===null)throw Ba(e);return e.lanes=536870912,null}return Wi(e,a)}var u=n.memoizedState;if(u!==null){var s=u.dehydrated;if(cf(e),l)if(e.flags&256)e.flags&=-257,e=Fd(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(q(558));else if(ee||dl(n,e,t,!1),l=(t&n.childLanes)!==0,ee||l){if(Ua.current===null){if(a=qn,a!==null&&(s=Dv(a,t),s!==0&&s!==u.retryLane))throw u.retryLane=s,Ol(n,s),je(a,n,s),U0;Uo()}e=Fd(n,e,t)}else n=u.treeContext,Qn=ot(s.nextSibling),fe=e,En=!0,_a=null,it=!1,n!==null&&iy(e,n),e=Wi(e,a),e.flags|=134221824;return e}return n=Vt(n.child,{mode:a.mode,children:a.children}),n.ref=e.ref,e.child=n,n.return=e,n}function Yl(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(q(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function yf(n,e,t,a,l){return ml(e),t=_0(n,e,t,a,void 0,l),a=O0(),n!==null&&!ee?(C0(n,e,l),Pt(n,e,l)):(En&&a&&Jo(e),e.flags|=1,ae(n,e,t,l),e.child)}function Wd(n,e,t,a,l,u){return ml(e),e.updateQueue=null,t=py(e,a,t,l),yy(n),a=O0(),n!==null&&!ee?(C0(n,e,u),Pt(n,e,u)):(En&&a&&Jo(e),e.flags|=1,ae(n,e,t,u),e.child)}function nm(n,e,t,a,l){if(ml(e),e.stateNode===null){var u=Pl,s=t.contextType;typeof s=="object"&&s!==null&&(u=ye(s)),u=new t(a,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=mf,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=a,u.state=e.memoizedState,u.refs={},E0(e),s=t.contextType,u.context=typeof s=="object"&&s!==null?ye(s):Pl,u.state=e.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(pc(e,t,s,a),u.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(s=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),s!==u.state&&mf.enqueueReplaceState(u,u.state,null),fr(e,a,u,l),cr(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(n===null){u=e.stateNode;var h=e.memoizedProps,m=gl(t,h);u.props=m;var g=u.context,_=t.contextType;s=Pl,typeof _=="object"&&_!==null&&(s=ye(_));var O=t.getDerivedStateFromProps;_=typeof O=="function"||typeof u.getSnapshotBeforeUpdate=="function",h=e.pendingProps!==h,_||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(h||g!==s)&&$d(e,u,a,s),va=!1;var b=e.memoizedState;u.state=b,fr(e,a,u,l),cr(),g=e.memoizedState,h||b!==g||va?(typeof O=="function"&&(pc(e,t,O,a),g=e.memoizedState),(m=va||Xd(e,t,m,a,b,g,s))?(_||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=g),u.props=a,u.state=g,u.context=s,a=m):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{u=e.stateNode,rf(n,e),s=e.memoizedProps,_=gl(t,s),u.props=_,O=e.pendingProps,b=u.context,g=t.contextType,m=Pl,typeof g=="object"&&g!==null&&(m=ye(g)),h=t.getDerivedStateFromProps,(g=typeof h=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(s!==O||b!==m)&&$d(e,u,a,m),va=!1,b=e.memoizedState,u.state=b,fr(e,a,u,l),cr();var T=e.memoizedState;s!==O||b!==T||va||n!==null&&n.dependencies!==null&&Eo(n.dependencies)?(typeof h=="function"&&(pc(e,t,h,a),T=e.memoizedState),(_=va||Xd(e,t,_,a,b,T,m)||n!==null&&n.dependencies!==null&&Eo(n.dependencies))?(g||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(a,T,m),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(a,T,m)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||s===n.memoizedProps&&b===n.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||s===n.memoizedProps&&b===n.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=T),u.props=a,u.state=T,u.context=m,a=_):(typeof u.componentDidUpdate!="function"||s===n.memoizedProps&&b===n.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||s===n.memoizedProps&&b===n.memoizedState||(e.flags|=1024),a=!1)}return u=a,Yl(n,e),a=(e.flags&128)!==0,u||a?(u=e.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,n!==null&&a?(e.child=yl(e,n.child,null,l),e.child=yl(e,null,t,l)):ae(n,e,t,l),e.memoizedState=u.state,n=e.child):n=Pt(n,e,l),n}function em(n,e,t,a){return hl(),e.flags|=256,ae(n,e,t,a),e.child}var pf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function gf(n){return{baseLanes:n,cachePool:sy()}}function bf(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=Xe),n}function e1(n,e,t){var a=e.pendingProps,l=!1,u=(e.flags&128)!==0,s;if((s=u)||(s=n!==null&&n.memoizedState===null?!1:(ge.current&2)!==0),s&&(l=!0,e.flags&=-129),s=(e.flags&32)!==0,e.flags&=-33,n===null){if(En){if(l?za(e):xa(),(n=Qn)?(n=W1(n,it),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:Na!==null?{id:At,overflow:Dt}:null,retryLane:536870912,hydrationErrors:null},t=uy(n),t.return=e,e.child=t,fe=e,Qn=null)):n=null,n===null)throw Ba(e);return k0(n)?e.lanes=32:e.lanes=536870912,null}return u=a.children,a=a.fallback,l?(xa(),l=e.mode,u=as({mode:"hidden",children:u},l),a=rl(a,l,t,null),u.return=e,a.return=e,u.sibling=a,e.child=u,a=e.child,a.memoizedState=gf(t),a.childLanes=bf(n,s,t),e.memoizedState=pf,dr(null,a)):(za(e),H0(e,u))}var h=n.memoizedState;if(h!==null){var m=h.dehydrated;if(m!==null)return m3(n,e,u,s,a,m,h,t)}return l?(xa(),l=a.fallback,u=e.mode,h=n.child,m=h.sibling,a=Vt(h,{mode:"hidden",children:a.children}),a.subtreeFlags=h.subtreeFlags&1206910976,m!==null?l=Vt(m,l):(l=rl(l,u,t,null),l.flags|=2),l.return=e,a.return=e,a.sibling=l,e.child=a,dr(null,a),a=e.child,l=n.child.memoizedState,l===null?l=gf(t):(u=l.cachePool,u!==null?(h=ne._currentValue,u=u.parent!==h?{parent:h,pool:h}:u):u=sy(),l={baseLanes:l.baseLanes|t,cachePool:u}),a.memoizedState=l,a.childLanes=bf(n,s,t),e.memoizedState=pf,dr(n.child,a)):(za(e),t=n.child,n=t.sibling,t=Vt(t,{mode:"visible",children:a.children}),t.return=e,t.sibling=null,n!==null&&(s=e.deletions,s===null?(e.deletions=[n],e.flags|=16):s.push(n)),e.child=t,e.memoizedState=null,t)}function H0(n,e){return e=as({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function as(n,e){return n=He(22,n,null,e),n.lanes=0,n}function Ni(n,e,t){return yl(e,n.child,null,t),n=H0(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function m3(n,e,t,a,l,u,s,h){if(t)return e.flags&256?(za(e),e.flags&=-257,Ni(n,e,h)):e.memoizedState!==null?(xa(),e.child=n.child,e.flags|=128,null):(xa(),u=l.fallback,s=e.mode,l=as({mode:"visible",children:l.children},s),u=rl(u,s,h,null),u.flags|=2,l.return=e,u.return=e,l.sibling=u,e.child=l,yl(e,n.child,null,h),l=e.child,l.memoizedState=gf(h),l.childLanes=bf(n,a,h),e.memoizedState=pf,dr(null,l));if(za(e),k0(u)){if(a=u.nextSibling&&u.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(l=Error(q(419)),l.stack="",l.digest=a,_r({value:l,source:null,stack:null})),Ni(n,e,h)}if(ee||dl(n,e,h,!1),a=(h&n.childLanes)!==0,ee||a){if(Ua.current!==null)return Ni(n,e,h);if(a=qn,a!==null&&(l=Dv(a,h),l!==0&&l!==s.retryLane))throw s.retryLane=l,Ol(n,l),je(a,n,l),U0;return Vf(u)||Uo(),Ni(n,e,h)}return Vf(u)?(e.flags|=192,e.child=n.child,null):(n=s.treeContext,Qn=ot(u.nextSibling),fe=e,En=!0,_a=null,it=!1,n!==null&&iy(e,n),e=H0(e,l.children),e.flags|=134221824,e)}function tm(n,e,t){n.lanes|=e;var a=n.alternate;a!==null&&(a.lanes|=e),ki(n.return,e,t)}function am(n){for(var e=null;n!==null;){var t=n.alternate;t!==null&&wo(t)===null&&(e=n),n=n.sibling}return e}function Bi(n,e,t,a,l,u){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:l,treeForkCount:u}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=t,s.tailMode=l,s.treeForkCount=u)}function gc(n){var e=n.child;for(n.child=null;e!==null;){var t=e.sibling;e.sibling=n.child,n.child=e,e=t}}function Ef(n,e,t){var a=e.pendingProps,l=a.revealOrder,u=a.tail;a=a.children;var s=ge.current;if(e.flags&128)return Cr(e,s),null;var h=(s&2)!==0;if(h?(s=s&1|2,e.flags|=128):s&=1,Cr(e,s),l==="backwards"&&n!==null?(gc(n),ae(n,e,a,t),gc(n)):ae(n,e,a,t),a=En?wr:0,!h&&n!==null&&n.flags&128)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&tm(n,t,e);else if(n.tag===19)tm(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(l){case"backwards":t=am(e.child),t===null?(l=e.child,e.child=null):(l=t.sibling,t.sibling=null,gc(e)),Bi(e,!0,l,null,u,a);break;case"unstable_legacy-backwards":for(t=null,l=e.child,e.child=null;l!==null;){if(n=l.alternate,n!==null&&wo(n)===null){e.child=l;break}n=l.sibling,l.sibling=t,t=l,l=n}Bi(e,!0,t,null,u,a);break;case"together":Bi(e,!1,null,null,void 0,a);break;case"independent":e.memoizedState=null;break;default:t=am(e.child),t===null?(l=e.child,e.child=null):(l=t.sibling,t.sibling=null),Bi(e,!1,l,t,u,a)}return e.child}function lm(n,e,t){var a=e.pendingProps;return ba(e,e.type,a.value),ae(n,e,a.children,t),e.child}function Pt(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ja|=e.lanes,!(t&e.childLanes))if(n!==null){if(dl(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(q(153));if(e.child!==null){for(n=e.child,t=Vt(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Vt(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function j0(n,e){return n.lanes&e?!0:(n=n.dependencies,!!(n!==null&&Eo(n)))}function v3(n,e,t){switch(e.tag){case 3:fo(e,e.stateNode.containerInfo),ba(e,ne,n.memoizedState.cache),hl();break;case 27:case 5:Xc(e);break;case 4:fo(e,e.stateNode.containerInfo);break;case 10:ba(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,cf(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return za(e),e.flags|=128,null;a=dl(n,e,t,!1);var l=e.child.childLanes;return a||t&l?e1(n,e,t):(za(e),n=Pt(n,e,t),n!==null?n.sibling:null)}za(e);break;case 19:if(e.flags&128)return Ef(n,e,t);if(l=(n.flags&128)!==0,a=(t&e.childLanes)!==0,a||(dl(n,e,t,!1),a=(t&e.childLanes)!==0),l){if(a)return Ef(n,e,t);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Cr(e,ge.current),a)break;return null;case 22:return e.lanes=0,n1(n,e,t,e.pendingProps);case 24:ba(e,ne,n.memoizedState.cache)}return Pt(n,e,t)}function t1(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)ee=!0;else{if(!j0(n,t)&&!(e.flags&128))return ee=!1,v3(n,e,t);ee=!!(n.flags&131072)}else ee=!1,En&&e.flags&1048576&&ry(e,wr,e.index);switch(e.lanes=0,e.tag){case 16:n:{var a=e.pendingProps;if(n=el(e.elementType),e.type=n,typeof n=="function")v0(n)?(a=gl(n,a),e.tag=1,e=nm(null,e,n,a,t)):(e.tag=0,e=yf(null,e,n,a,t));else{if(n!=null){var l=n.$$typeof;if(l===t0){e.tag=11,e=kd(null,e,n,a,t);break n}else if(l===a0){e.tag=14,e=Pd(null,e,n,a,t);break n}else if(l===zt){e.tag=10,e.type=n,e=lm(null,e,t);break n}}throw e=Vc(n)||n,Error(q(306,e,""))}}return e;case 0:return yf(n,e,e.type,e.pendingProps,t);case 1:return a=e.type,l=gl(a,e.pendingProps),nm(n,e,a,l,t);case 3:n:{if(fo(e,e.stateNode.containerInfo),n===null)throw Error(q(387));a=e.pendingProps;var u=e.memoizedState;l=u.element,rf(n,e),fr(e,a,null,t);var s=e.memoizedState;if(a=s.cache,ba(e,ne,a),a!==u.cache&&lf(e,[ne],t,!0),cr(),a=s.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:s.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=em(n,e,a,t);break n}else if(a!==l){l=rt(Error(q(424)),e),_r(l),e=em(n,e,a,t);break n}else{switch(n=e.stateNode.containerInfo,n.nodeType){case 9:n=n.body;break;default:n=n.nodeName==="HTML"?n.ownerDocument.body:n}for(Qn=ot(n.firstChild),fe=e,En=!0,_a=null,it=!0,t=hy(e,null,a,t),e.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(hl(),a===l){e=Pt(n,e,t);break n}ae(n,e,a,t)}e=e.child}return e;case 26:return Yl(n,e),n===null?(t=Am(e.type,null,e.pendingProps,null))?e.memoizedState=t:En||(e.stateNode=Z1(e.type,e.pendingProps,wa.current,e)):e.memoizedState=Am(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return Xc(e),n===null&&En&&(a=e.stateNode=np(e.type,e.pendingProps,wa.current),fe=e,it=!0,l=Qn,Ya(e.type)?(Zf=l,Qn=ot(a.firstChild)):Qn=l),ae(n,e,e.pendingProps.children,t),Yl(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&En&&((l=a=Qn)&&(a=sE(a,e.type,e.pendingProps,it),a!==null?(e.stateNode=a,fe=e,Qn=ot(a.firstChild),it=!1,l=!0):l=!1),l||Ba(e)),Xc(e),l=e.type,u=e.pendingProps,s=n!==null?n.memoizedProps:null,a=u.children,Kf(l,u)?a=null:s!==null&&Kf(l,s)&&(e.flags|=32),e.memoizedState!==null&&(l=_0(n,e,l3,null,null,t),Eu._currentValue=l),Yl(n,e),ae(n,e,a,t),e.child;case 6:return n===null&&En&&((n=t=Qn)&&(t=cE(t,e.pendingProps,it),t!==null?(e.stateNode=t,fe=e,Qn=null,n=!0):n=!1),n||Ba(e)),null;case 13:return e1(n,e,t);case 4:return fo(e,e.stateNode.containerInfo),a=e.pendingProps,n===null?e.child=yl(e,null,a,t):ae(n,e,a,t),e.child;case 11:return kd(n,e,e.type,e.pendingProps,t);case 7:return a=e.pendingProps,Yl(n,e),ae(n,e,a,t),e.child;case 8:return ae(n,e,e.pendingProps.children,t),e.child;case 12:return ae(n,e,e.pendingProps.children,t),e.child;case 10:return lm(n,e,t);case 9:return l=e.type._context,a=e.pendingProps.children,ml(e),l=ye(l),a=a(l),e.flags|=1,ae(n,e,a,t),e.child;case 14:return Pd(n,e,e.type,e.pendingProps,t);case 15:return Wy(n,e,e.type,e.pendingProps,t);case 19:return Ef(n,e,t);case 31:return d3(n,e,t);case 22:return n1(n,e,t,e.pendingProps);case 24:return ml(e),a=ye(ne),n===null?(l=g0(),l===null&&(l=qn,u=p0(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=t),l=u),e.memoizedState={parent:a,cache:l},E0(e),ba(e,ne,l)):(n.lanes&t&&(rf(n,e),fr(e,null,null,t),cr()),l=n.memoizedState,u=e.memoizedState,l.parent!==a?(l={parent:a,cache:a},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),ba(e,ne,a)):(a=u.cache,ba(e,ne,a),a!==l.cache&&lf(e,[ne],t,!0))),ae(n,e,e.pendingProps.children,t),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=e.pendingProps,a.name!=null&&a.name!=="auto"?e.flags|=n===null?18882560:18874368:En&&Jo(e),n!==null&&n.memoizedProps.name!==a.name?e.flags|=4194816:Yl(n,e),ae(n,e,a.children,t),e.child;case 29:throw e.pendingProps}throw Error(q(156,e.tag))}function Lt(n){n.flags|=4}function bc(n,e,t,a,l){var u;if((u=(n.mode&32)!==0)&&(u=t===null?Mm(e,a):Mm(e,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),u){if(n.flags|=16777216,(l&335544128)===l)if(n.stateNode.complete)n.flags|=8192;else if(R1())n.flags|=8192;else throw ol=So,b0}else n.flags&=-16777217}function um(n,e){if(e.type!=="stylesheet"||e.state.loading&4)n.flags&=-16777217;else if(n.flags|=16777216,!lp(e))if(R1())n.flags|=8192;else throw ol=So,b0}function Ui(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?zv():536870912,n.lanes|=e,mu|=e)}function ku(n,e){if(!En)switch(n.tailMode){case"visible":break;case"collapsed":for(var t=n.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:a.sibling=null;break;default:for(e=n.tail,t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null}}function Kn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,a=0;if(e)for(var l=n.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=n,l=l.sibling;else for(l=n.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=n,l=l.sibling;return n.subtreeFlags|=a,n.childLanes=t,e}function y3(n,e,t){var a=e.pendingProps;switch(y0(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kn(e),null;case 1:return Kn(e),null;case 3:return t=e.stateNode,a=null,n!==null&&(a=n.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Zt(ne),cu(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(Ul(e)?Lt(e):n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,mc())),Kn(e),null;case 26:var l=e.type,u=e.memoizedState;return n===null?(Lt(e),u!==null?(Kn(e),um(e,u)):(Kn(e),bc(e,l,null,a,t))):u?u!==n.memoizedState?(Lt(e),Kn(e),um(e,u)):(Kn(e),e.flags&=-16777217):(n=n.memoizedProps,n!==a&&Lt(e),Kn(e),bc(e,l,n,a,t)),null;case 27:if(ho(e),t=wa.current,l=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&Lt(e);else{if(!a){if(e.stateNode===null)throw Error(q(166));return Kn(e),e.subtreeFlags&=-33554433,null}n=Rt.current,Ul(e)?Md(e):(n=np(l,a,t),e.stateNode=n,Lt(e))}return Kn(e),e.subtreeFlags&=-33554433,null;case 5:if(ho(e),l=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==a&&Lt(e);else{if(!a){if(e.stateNode===null)throw Error(q(166));return Kn(e),e.subtreeFlags&=-33554433,null}if(u=Rt.current,Ul(e))Md(e);else{var s=Dr(wa.current);switch(u){case 1:u=s.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=s.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=s.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof a.is=="string"?s.createElement("select",{is:a.is}):s.createElement("select"),a.multiple?u.multiple=!0:a.size&&(u.size=a.size);break;default:u=typeof a.is=="string"?s.createElement(l,{is:a.is}):s.createElement(l)}}u[ve]=e,u[Ye]=a;n:for(s=e.child;s!==null;){if(s.tag===5||s.tag===6)u.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===e)break n;for(;s.sibling===null;){if(s.return===null||s.return===e)break n;s=s.return}s.sibling.return=s.return,s=s.sibling}e.stateNode=u;n:switch(be(u,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break n;case"img":a=!0;break n;default:a=!1}a&&Lt(e)}}return Kn(e),e.subtreeFlags&=-33554433,bc(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==a&&Lt(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(q(166));if(n=wa.current,Ul(e)){if(n=e.stateNode,t=e.memoizedProps,a=null,l=fe,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}n[ve]=e,n=!!(n.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||G1(n.nodeValue,t)),n||Ba(e,!0)}else n=Dr(n).createTextNode(a),n[ve]=e,e.stateNode=n}return Kn(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(a=Ul(e),t!==null){if(n===null){if(!a)throw Error(q(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(q(557));n[ve]=e}else hl(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Kn(e),n=!1}else t=mc(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(Ve(e),e):(Ve(e),null);if(e.flags&128)throw Error(q(558))}return Kn(e),null;case 13:if(a=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(l=Ul(e),a!==null&&a.dehydrated!==null){if(n===null){if(!l)throw Error(q(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(q(317));l[ve]=e}else hl(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Kn(e),l=!1}else l=mc(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Ve(e),e):(Ve(e),null)}return Ve(e),e.flags&128?(e.lanes=t,e):(t=a!==null,n=n!==null&&n.memoizedState!==null,t&&(a=e.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),u=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(u=a.memoizedState.cachePool.pool),u!==l&&(a.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),Ui(e,e.updateQueue),Kn(e),null);case 4:return cu(),n===null&&X0(e.stateNode.containerInfo),e.flags|=67108864,Kn(e),null;case 10:return Zt(e.type),Kn(e),null;case 19:if(T0(e),a=e.memoizedState,a===null)return Kn(e),null;if(l=(e.flags&128)!==0,u=a.rendering,u===null)if(l)ku(a,!1);else{if(Pn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(u=wo(n),u!==null){for(e.flags|=128,ku(a,!1),n=u.updateQueue,e.updateQueue=n,Ui(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)ly(t,n),t=t.sibling;return Cr(e,ge.current&1|2),En&&Qt(e,a.treeForkCount),e.child}n=n.sibling}a.tail!==null&&$e()>No&&(e.flags|=128,l=!0,ku(a,!1),e.lanes=4194304)}else{if(!l)if(n=wo(u),n!==null){if(e.flags|=128,l=!0,n=n.updateQueue,e.updateQueue=n,Ui(e,n),ku(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!u.alternate&&!En)return Kn(e),null}else 2*$e()-a.renderingStartTime>No&&t!==536870912&&(e.flags|=128,l=!0,ku(a,!1),e.lanes=4194304);a.isBackwards?(u.sibling=e.child,e.child=u):(n=a.last,n!==null?n.sibling=u:e.child=u,a.last=u)}if(a.tail!==null){n=a.tail;n:{for(t=n;t!==null;){if(t.alternate!==null){t=!1;break n}t=t.sibling}t=!0}return a.rendering=n,a.tail=n.sibling,a.renderingStartTime=$e(),n.sibling=null,u=ge.current,u=l?u&1|2:u&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||En?Cr(e,u):(t=u,Vn(Ee,e),Vn(ge,t),we===null&&(we=e)),En&&Qt(e,a.treeForkCount),n}return Kn(e),null;case 22:case 23:return Ve(e),S0(),a=e.memoizedState!==null,n!==null?n.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?t&536870912&&!(e.flags&128)&&(Kn(e),e.subtreeFlags&6&&(e.flags|=8192)):Kn(e),t=e.updateQueue,t!==null&&Ui(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(e.flags|=2048),n!==null&&pe(il),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),Zt(ne),Kn(e),null;case 25:return null;case 30:return e.flags|=33554432,Kn(e),null}throw Error(q(156,e.tag))}function p3(n,e){switch(y0(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Zt(ne),cu(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return ho(e),null;case 31:if(e.memoizedState!==null){if(Ve(e),e.alternate===null)throw Error(q(340));hl()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(Ve(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(q(340));hl()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return T0(e),n=e.flags,n&65536?(e.flags=n&-65537|128,n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null),e.flags|=4,e):null;case 4:return cu(),null;case 10:return Zt(e.type),null;case 22:case 23:return Ve(e),S0(),n!==null&&pe(il),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return Zt(ne),null;case 25:return null;default:return null}}function a1(n,e){switch(y0(e),e.tag){case 3:Zt(ne),cu();break;case 26:case 27:case 5:ho(e);break;case 4:cu();break;case 31:e.memoizedState!==null&&Ve(e);break;case 13:Ve(e);break;case 19:T0(e);break;case 10:Zt(e.type);break;case 22:case 23:Ve(e),S0(),n!==null&&pe(il);break;case 24:Zt(ne)}}function Vr(n,e){try{var t=e.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var l=a.next;t=l;do{if((t.tag&n)===n){a=void 0;var u=t.create,s=t.inst;a=u(),s.destroy=a}t=t.next}while(t!==l)}}catch(h){Un(e,e.return,h)}}function Ha(n,e,t){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var u=l.next;a=u;do{if((a.tag&n)===n){var s=a.inst,h=s.destroy;if(h!==void 0){s.destroy=void 0,l=e;var m=t,g=h;try{g()}catch(_){Un(l,m,_)}}}a=a.next}while(a!==u)}}catch(_){Un(e,e.return,_)}}function l1(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{my(e,t)}catch(a){Un(n,n.return,a)}}}function u1(n,e,t){t.props=gl(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(a){Un(n,e,a)}}function _t(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var a=n.stateNode;break;case 30:var l=n.stateNode,u=$t(n.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=I1(u)),a=l.ref;break;case 7:if(n.stateNode===null){var s=new Fe(n);qe(n.child,!1,iE,s,void 0,void 0),n.stateNode=s}a=n.stateNode;break;default:a=n.stateNode}typeof t=="function"?n.refCleanup=t(a):t.current=a}}catch(h){Un(n,e,h)}}function me(n,e){var t=n.ref,a=n.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(l){Un(n,e,l)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){Un(n,e,l)}else t.current=null}function xo(n,e){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&e!==null)for(var t=0;t<e.length;t++)F1(n.stateNode,e[t])}function rm(n){for(var e=n.return;e!==null&&(Y0(e)&&F1(n.stateNode,e.stateNode),!q0(e));)e=e.return}function mr(n){for(var e=n.return;e!==null&&(Y0(e)&&oE(n.stateNode,e.stateNode),!q0(e));)e=e.return}function q0(n){return n.tag===5||n.tag===3||n.tag===27}function Y0(n){return n&&n.tag===7&&n.stateNode!==null}function Sf(n){var e=n.type,t=n.memoizedProps,a=n.stateNode;try{n:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break n;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(l){Un(n,n.return,l)}}function Ec(n,e,t){try{var a=n.stateNode;G3(a,n.type,t,e),a[Ye]=e}catch(l){Un(n,n.return,l)}}function r1(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&Ya(n.type)||n.tag===4}function Sc(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||r1(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&Ya(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Tf(n,e,t,a){var l=n.tag;if(l===5||l===6)l=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(l,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(l),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=xt)),xo(n,a),xn=!0;else if(l!==4&&(l===27&&(xo(n,a),a=null,Ya(n.type)&&(t=n.stateNode,e=null)),n=n.child,n!==null))for(Tf(n,e,t,a),n=n.sibling;n!==null;)Tf(n,e,t,a),n=n.sibling}function Ao(n,e,t,a){var l=n.tag;if(l===5||l===6)l=n.stateNode,e?t.insertBefore(l,e):t.appendChild(l),xo(n,a),xn=!0;else if(l!==4&&(l===27&&(xo(n,a),a=null,Ya(n.type)&&(t=n.stateNode)),n=n.child,n!==null))for(Ao(n,e,t,a),n=n.sibling;n!==null;)Ao(n,e,t,a),n=n.sibling}function i1(n){var e=n.stateNode,t=n.memoizedProps;try{for(var a=n.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);be(e,a,t),e[ve]=n,e[Ye]=t}catch(u){Un(n,n.return,u)}}var Do=!1,Ze=null;function im(n){(n.tag===30||n.subtreeFlags&33554432)&&(Do=!0)}var Ct=null;function om(){var n=Ct;return Ct=null,n}var Ue=0;function Au(n,e,t,a,l){return Ue=0,o1(n.child,e,t,a,l)}function o1(n,e,t,a,l){for(var u=!1;n!==null;){if(n.tag===5){var s=n.stateNode;if(a!==null){var h=Qf(s);a.push(h),h.view&&(u=!0)}else u||Qf(s).view&&(u=!0);Do=!0,X1(s,Ue===0?e:e+"_"+Ue,t),Ue++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&l||o1(n.child,e,t,a,l)&&(u=!0));n=n.sibling}return u}function Nt(n,e){for(;n!==null;)n.tag===5?$1(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&e||Nt(n.child,e)),n=n.sibling}function no(n){if(n.subtreeFlags&18874368)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(no(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var e=n.memoizedProps;if(e.name==null||e.name==="auto")throw Error(q(544));var t=e.name;e=Wt(e.default,e.share),e!=="none"&&(Au(n,t,e,null,!1)||Nt(n.child,!1))}n=n.sibling}}function wf(n,e){if(n.tag===30){var t=n.stateNode,a=n.memoizedProps,l=$t(a,t),u=Wt(a.default,t.paired?a.share:a.enter);u!=="none"?Au(n,l,u,null,!1)?(no(n),t.paired||e||vu(n,a.onEnter)):Nt(n.child,!1):no(n)}else if(n.subtreeFlags&33554432)for(n=n.child;n!==null;)wf(n,e),n=n.sibling;else no(n)}function _f(n){if(Ze!==null&&Ze.size!==0){var e=Ze;if(n.subtreeFlags&18874368)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&n.flags&18874368){var t=n.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var l=e.get(a);if(l!==void 0){var u=Wt(t.default,t.share);if(u!=="none"&&(Au(n,a,u,null,!1)?(u=n.stateNode,l.paired=u,u.paired=l,vu(n,t.onShare)):Nt(n.child,!1)),e.delete(a),e.size===0)break}}}_f(n)}n=n.sibling}}}function Of(n){if(n.tag===30){var e=n.memoizedProps,t=$t(e,n.stateNode),a=Ze!==null?Ze.get(t):void 0,l=Wt(e.default,a!==void 0?e.share:e.exit);l!=="none"&&(Au(n,t,l,null,!1)?a!==void 0?(l=n.stateNode,a.paired=l,l.paired=a,Ze.delete(t),vu(n,e.onShare)):vu(n,e.onExit):Nt(n.child,!1)),Ze!==null&&_f(n)}else if(n.subtreeFlags&33554432)for(n=n.child;n!==null;)Of(n),n=n.sibling;else Ze!==null&&_f(n)}function s1(n){for(n=n.child;n!==null;){if(n.tag===30){var e=n.memoizedProps,t=$t(e,n.stateNode);e=Wt(e.default,e.update),n.flags&=-5,e!=="none"&&Au(n,t,e,n.memoizedState=[],!1)}else n.subtreeFlags&33554432&&s1(n);n=n.sibling}}function Cf(n){if(n.subtreeFlags&18874368)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&n.flags&18874368){var e=n.stateNode;e.paired!==null&&(e.paired=null,Nt(n.child,!1))}Cf(n)}n=n.sibling}}function eo(n){if(n.tag===30)n.stateNode.paired=null,Nt(n.child,!1),Cf(n);else if(n.subtreeFlags&33554432)for(n=n.child;n!==null;)eo(n),n=n.sibling;else Cf(n)}function c1(n){for(n=n.child;n!==null;)n.tag===30?Nt(n.child,!1):n.subtreeFlags&33554432&&c1(n),n=n.sibling}function L0(n,e,t,a,l,u,s){for(var h=!1;e!==null;){if(e.tag===5){var m=e.stateNode;if(u!==null&&Ue<u.length){var g=u[Ue],_=Qf(m);(g.view||_.view)&&(h=!0);var O;if(O=(n.flags&4)===0)if(_.clip)O=!0;else{O=g.rect;var b=_.rect;O=O.y!==b.y||O.x!==b.x||O.height!==b.height||O.width!==b.width}O&&(n.flags|=4),_.abs?_=!g.abs:(g=g.rect,_=_.rect,_=g.height!==_.height||g.width!==_.width),_&&(n.flags|=32)}else n.flags|=32;n.flags&4&&X1(m,Ue===0?t:t+"_"+Ue,l),h&&n.flags&4||(Ct===null&&(Ct=[]),Ct.push(m,Ue===0?a:a+"_"+Ue,e.memoizedProps)),Ue++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s?n.flags|=e.flags&32:L0(n,e.child,t,a,l,u,s)&&(h=!0));e=e.sibling}return h}function f1(n,e){for(n=n.child;n!==null;){if(n.tag===30){var t=n.memoizedProps,a=n.stateNode,l=$t(t,a),u=Wt(t.default,t.update),s;s=n.memoizedState,n.memoizedState=null,a=n;var h=n.child;Ue=0,l=L0(a,h,l,l,u,s,!1),n.flags&4&&l&&vu(n,t.onUpdate)}else n.subtreeFlags&33554432&&f1(n);n=n.sibling}}var oe=!1,Rn=!1,St=!1,Tc=!1,sm=typeof WeakSet=="function"?WeakSet:Set,se=null,Tt=!1,ar=!1,Ro=!1,zf=!1;function g3(n,e,t){if(n=n.containerInfo,Yf=Su,n=Pv(n),h0(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else n:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var u=l.anchorOffset,s=l.focusNode;l=l.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break n}var h=0,m=-1,g=-1,_=0,O=0,b=n,T=null;e:for(;;){for(var B;b!==a||u!==0&&b.nodeType!==3||(m=h+u),b!==s||l!==0&&b.nodeType!==3||(g=h+l),b.nodeType===3&&(h+=b.nodeValue.length),(B=b.firstChild)!==null;)T=b,b=B;for(;;){if(b===n)break e;if(T===a&&++_===u&&(m=h),T===s&&++O===l&&(g=h),(B=b.nextSibling)!==null)break;b=T,T=b.parentNode}b=B}a=m===-1||g===-1?null:{start:m,end:g}}else a=null}a=a||{start:0,end:0}}else a=null;for(Lf={focusedElem:n,selectionRange:a},Su=!1,t=(t&335544064)===t,se=e,e=t?9270:1024;se!==null;){if(n=se,t&&(a=n.deletions,a!==null))for(u=0;u<a.length;u++)t&&Of(a[u]);if(n.alternate===null&&n.flags&2)t&&im(n),Hi(t);else{if(n.tag===22){if(a=n.alternate,n.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Of(a),Hi(t);continue}else if(a!==null&&a.memoizedState!==null){t&&im(n),Hi(t);continue}}a=n.child,n.subtreeFlags&e&&a!==null?(a.return=n,se=a):(t&&s1(n),Hi(t))}}Ze=null}function Hi(n){for(;se!==null;){var e=se,t=n,a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if(l&1024&&a!==null){t=void 0,l=a.memoizedProps,a=a.memoizedState;var u=e.stateNode;try{var s=gl(e.type,l);t=u.getSnapshotBeforeUpdate(s,a),u.__reactInternalSnapshotBeforeUpdate=t}catch(h){Un(e,e.return,h)}}break;case 3:if(l&1024){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)Gf(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Gf(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=$t(a.memoizedProps,a.stateNode),l=e.memoizedProps,l=Wt(l.default,l.update),l!=="none"&&Au(a,t,l,a.memoizedState=[],!0));break;default:if(l&1024)throw Error(q(163))}if(a=e.sibling,a!==null){a.return=e.return,se=a;break}se=e.return}}function h1(n,e,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:wt(n,t),a&4&&Vr(5,t);break;case 1:if(wt(n,t),a&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(s){Un(t,t.return,s)}else{var l=gl(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(l,e,n.__reactInternalSnapshotBeforeUpdate)}catch(s){Un(t,t.return,s)}}a&64&&l1(t),a&512&&_t(t,t.return);break;case 3:if(wt(n,t),a&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{my(n,e)}catch(s){Un(t,t.return,s)}}break;case 27:e===null&&a&4&&i1(t);case 26:case 5:wt(n,t),e===null&&a&4&&Sf(t),a&512&&_t(t,t.return);break;case 12:wt(n,t);break;case 31:wt(n,t),a&4&&y1(n,t);break;case 13:wt(n,t),a&4&&p1(n,t),a&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=D3.bind(null,t),fE(n,t))));break;case 22:if(a=t.memoizedState!==null||oe,!a){var u=e!==null&&e.memoizedState!==null||Rn;e=oe,l=Rn,oe=a,(Rn=u)&&!l?(a=2,t.subtreeFlags&8772&&(a|=1),dt(n,t,a)):wt(n,t),oe=e,Rn=l}break;case 30:wt(n,t),a&512&&_t(t,t.return);break;case 7:a&512&&_t(t,t.return);default:wt(n,t)}}function xf(n,e){for(n=n.child;n!==null;)d1(n,e),n=n.sibling}function d1(n,e){switch(n.tag){case 5:case 26:try{var t=n.stateNode;if(e){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=n.stateNode,u=n.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(m){Un(n,n.return,m)}Af(n,e);break;case 6:try{n.stateNode.nodeValue=e?"":n.memoizedProps,xn=!0}catch(m){Un(n,n.return,m)}break;case 18:try{var h=n.stateNode;e?wm(h,!0):wm(n.stateNode,!1)}catch(m){Un(n,n.return,m)}break;case 22:case 23:n.memoizedState===null&&xf(n,e);break;default:xf(n,e)}}function Af(n,e){if(n.subtreeFlags&67108864)for(n=n.child;n!==null;){n:{var t=n,a=e;switch(t.tag){case 4:d1(t,a);break n;case 22:t.memoizedState===null&&Af(t,a);break n;default:Af(t,a)}}n=n.sibling}}function m1(n){var e=n.alternate;e!==null&&(n.alternate=null,m1(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&Zo(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var $n=null,Ne=!1;function ht(n,e,t){for(t=t.child;t!==null;)v1(n,e,t),t=t.sibling}function v1(n,e,t){if(Ie&&typeof Ie.onCommitFiberUnmount=="function")try{Ie.onCommitFiberUnmount(jr,t)}catch{}switch(t.tag){case 26:Rn||me(t,e),ht(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Rn&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Rn||me(t,e),mr(t);var a=$n,l=Ne;Ya(t.type)&&($n=t.stateNode,Ne=!1),ht(n,e,t),ep(t.stateNode,t.type,t.memoizedProps),$n=a,Ne=l;break;case 5:Rn||me(t,e),mr(t);case 6:if(t.tag===6&&mr(t),a=$n,l=Ne,$n=null,ht(n,e,t),$n=a,Ne=l,$n!==null)if(Ne)try{($n.nodeType===9?$n.body:$n.nodeName==="HTML"?$n.ownerDocument.body:$n).removeChild(t.stateNode),xn=!0}catch(u){Un(t,e,u)}else try{$n.removeChild(t.stateNode),xn=!0}catch(u){Un(t,e,u)}break;case 18:$n!==null&&(Ne?(n=$n,Tm(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),Tu(n)):Tm($n,t.stateNode));break;case 4:a=$n,l=Ne,$n=t.stateNode.containerInfo,Ne=!0,ht(n,e,t),$n=a,Ne=l;break;case 0:case 11:case 14:case 15:Ha(2,t,e),Rn||Ha(4,t,e),ht(n,e,t);break;case 1:Rn||(me(t,e),a=t.stateNode,typeof a.componentWillUnmount=="function"&&u1(t,e,a)),ht(n,e,t);break;case 21:ht(n,e,t);break;case 22:Rn=(a=Rn)||t.memoizedState!==null,ht(n,e,t),Rn=a;break;case 30:me(t,e),ht(n,e,t);break;case 7:Rn||me(t,e),ht(n,e,t);break;default:ht(n,e,t)}}function y1(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{Tu(n)}catch(t){Un(e,e.return,t)}}}function p1(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{Tu(n)}catch(t){Un(e,e.return,t)}}function b3(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new sm),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new sm),e;default:throw Error(q(435,n.tag))}}function ji(n,e){var t=b3(n);e.forEach(function(a){if(!t.has(a)){t.add(a);var l=R3.bind(null,n,a);a.then(l,l)}})}function ze(n,e,t){var a=e.deletions;if(a!==null)for(var l=0;l<a.length;l++){var u=a[l],s=n,h=e,m=h;n:for(;m!==null;){switch(m.tag){case 27:if(Ya(m.type)){$n=m.stateNode,Ne=!1;break n}break;case 5:$n=m.stateNode,Ne=!1;break n;case 3:case 4:$n=m.stateNode.containerInfo,Ne=!0;break n}m=m.return}if($n===null)throw Error(q(160));v1(s,h,u),$n=null,Ne=!1,s=u.alternate,s!==null&&(s.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)g1(e,n,t),e=e.sibling}var mt=null;function g1(n,e,t){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=n.updateQueue,a=a!==null?a.events:null,a!==null))for(var u=0;u<a.length;u++){var s=a[u];s.ref.impl=s.nextImpl}ze(e,n,t),xe(n),l&4&&(Ha(3,n,n.return),Vr(3,n),Ha(5,n,n.return));break;case 1:ze(e,n,t),xe(n),l&512&&(Rn||a===null||me(a,a.return)),l&64&&oe&&(n=n.updateQueue,n!==null&&(e=n.callbacks,e!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?e:t.concat(e))));break;case 26:if(u=mt,ze(e,n,t),xe(n),l&512&&(Rn||a===null||me(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,t=n.memoizedState,a===null)if(t===null)if(n.stateNode===null)if(oe)n.stateNode=Z1(n.type,n.memoizedProps,e.containerInfo,n);else{n:{e=n.type,t=n.memoizedProps,l=u.ownerDocument||u;e:switch(e){case"title":a=l.getElementsByTagName("title")[0],(!a||a[Lr]||a[ve]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(e),l.head.insertBefore(a,l.querySelector("head > title"))),be(a,e,t),a[ve]=n,ce(a),e=a;break n;case"link":if(u=Rm("link","href",l).get(e+(t.href||""))){for(s=0;s<u.length;s++)if(a=u[s],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){u.splice(s,1);break e}}a=l.createElement(e),be(a,e,t),l.head.appendChild(a);break;case"meta":if(u=Rm("meta","content",l).get(e+(t.content||""))){for(s=0;s<u.length;s++)if(a=u[s],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){u.splice(s,1);break e}}a=l.createElement(e),be(a,e,t),l.head.appendChild(a);break;default:throw Error(q(468,e))}a[ve]=n,ce(a),e=a}n.stateNode=e}else oe||Xf(u,n.type,n.stateNode);else n.stateNode=Dm(u,t,n.memoizedProps);else l!==t?(l===null?(e=a.stateNode,e===null||Rn||e.parentNode.removeChild(e)):l.count--,t===null?oe||Xf(u,n.type,n.stateNode):Dm(u,t,n.memoizedProps)):t===null&&n.stateNode!==null&&Ec(n,n.memoizedProps,a.memoizedProps);break;case 27:ze(e,n,t),xe(n),l&512&&(Rn||a===null||me(a,a.return)),a!==null&&l&4&&Ec(n,n.memoizedProps,a.memoizedProps);break;case 5:if(u=St,St=!1,ze(e,n,t),St=u,xe(n),l&512&&(Rn||a===null||me(a,a.return)),n.flags&32){e=n.stateNode;try{hu(e,""),xn=!0}catch(_){Un(n,n.return,_)}}l&4&&n.stateNode!=null&&(e=n.memoizedProps,Ec(n,e,a!==null?a.memoizedProps:e)),l&1024&&(Tc=!0);break;case 6:if(ze(e,n,t),xe(n),l&4){if(n.stateNode===null)throw Error(q(162));e=n.memoizedProps,t=n.stateNode;try{t.nodeValue=e,xn=!0}catch(_){Un(n,n.return,_)}}break;case 3:if(xn=!1,uo=null,u=mt,mt=Rr(e.containerInfo),ze(e,n,t),mt=u,xe(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Tu(e.containerInfo)}catch(_){Un(n,n.return,_)}Tc&&(Tc=!1,b1(n)),xn=!1;break;case 4:l=St,St=oe,a=md(),u=mt,mt=Rr(n.stateNode.containerInfo),ze(e,n,t),xe(n),mt=u,xn&&ar&&(Ro=!0),xn=a,St=l;break;case 12:ze(e,n,t),xe(n);break;case 31:ze(e,n,t),xe(n),l&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,ji(n,e)));break;case 13:ze(e,n,t),xe(n),n.child.flags&8192&&n.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ls=$e()),l&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,ji(n,e)));break;case 22:u=n.memoizedState!==null,s=a!==null&&a.memoizedState!==null;var h=oe,m=Rn,g=St;oe=h||u,St=g||u,Rn=m||s,ze(e,n,t),Rn=m,St=g,oe=h,xe(n),l&8192&&(e=n.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,!u||a===null||s||oe||Rn||(e=s||Rn,t=oe,a=Rn,oe=u||oe,Rn=e,da(n,2),oe=t,Rn=a),!u&&St||xf(n,u)),l&4&&(e=n.updateQueue,e!==null&&(t=e.retryQueue,t!==null&&(e.retryQueue=null,ji(n,t))));break;case 19:ze(e,n,t),xe(n),l&4&&(e=n.updateQueue,e!==null&&(n.updateQueue=null,ji(n,e)));break;case 30:l&512&&(Rn||a===null||me(a,a.return)),l=md(),u=ar,s=(t&335544064)===t,h=n.memoizedProps,ar=s&&Wt(h.default,h.update)!=="none",ze(e,n,t),xe(n),s&&a!==null&&xn&&(n.flags|=4),ar=u,xn=l;break;case 21:break;case 7:l&512&&(Rn||a===null||me(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=n);default:ze(e,n,t),xe(n)}}function xe(n){var e=n.flags;if(e&2){try{for(var t,a=n.return;a!==null;){if(r1(a)){t=a;break}a=a.return}a=null;for(var l=n.return;l!==null;){if(Y0(l)){var u=l.stateNode;a===null?a=[u]:a.push(u)}if(q0(l))break;l=l.return}var s=a;if(t==null)throw Error(q(160));switch(t.tag){case 27:var h=t.stateNode,m=Sc(n);Ao(n,m,h,s);break;case 5:var g=t.stateNode;t.flags&32&&(hu(g,""),t.flags&=-33);var _=Sc(n);Ao(n,_,g,s);break;case 3:case 4:var O=t.stateNode.containerInfo,b=Sc(n);Tf(n,b,O,s);break;default:throw Error(q(161))}}catch(T){Un(n,n.return,T)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function b1(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;b1(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Su=!0,e.reset(),Su=!1),n=n.sibling}}function Hl(n,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)E1(e,n),e=e.sibling;else f1(e)}function E1(n,e){var t=n.alternate;if(t===null)wf(n,!1);else switch(n.tag){case 3:if(zf=Tt=!1,om(),Hl(e,n),!Tt&&!Ro){if(n=Ct,n!==null)for(var a=0;a<n.length;a+=3){t=n[a];var l=n[a+1];$1(t,n[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}n=e.containerInfo,n=n.nodeType===9?n.documentElement:n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName===""&&(n.style.viewTransitionName="none",n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),n.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),zf=!0}Ct=null;break;case 5:Hl(e,n);break;case 4:a=Tt,Tt=!1,Hl(e,n),Tt&&(Ro=!0),Tt=a;break;case 22:n.memoizedState===null&&(t.memoizedState!==null?wf(n,!1):Hl(e,n));break;case 30:a=Tt,l=om(),Tt=!1,Hl(e,n),Tt&&(n.flags|=4);var u=n.memoizedProps,s=n.stateNode;e=$t(u,s),s=$t(t.memoizedProps,s);var h=Wt(u.default,u.update);h==="none"?e=!1:(u=t.memoizedState,t.memoizedState=null,t=n.child,Ue=0,e=L0(n,t,e,s,h,u,!0),Ue!==(u===null?0:u.length)&&(n.flags|=32)),n.flags&4&&e?(vu(n,n.memoizedProps.onUpdate),Ct=l):l!==null&&(l.push.apply(l,Ct),Ct=l),Tt=n.flags&32?!0:a;break;default:Hl(e,n)}}function wt(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)h1(n,e.alternate,e),e=e.sibling}function da(n,e){for(n=n.child;n!==null;){var t=n,a=e;switch(t.tag){case 0:case 11:case 14:case 15:Ha(4,t,t.return),da(t,a);break;case 1:me(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&u1(t,t.return,l),da(t,a);break;case 27:a&2&&ep(t.stateNode,t.type,t.memoizedProps);case 5:me(t,t.return),t.tag!==5&&t.tag!==27||mr(t),da(t,a);break;case 6:mr(t);break;case 26:me(t,t.return),l=t.stateNode,t.memoizedState!==null||l===null||Rn||l.parentNode.removeChild(l),da(t,a);break;case 22:t.memoizedState===null&&da(t,a);break;case 30:me(t,t.return),da(t,a);break;case 7:me(t,t.return);default:da(t,a)}n=n.sibling}}function dt(n,e,t){for(t=e.subtreeFlags&8772?t:t&-2,e=e.child;e!==null;){var a=e.alternate,l=n,u=e,s=u.flags,h=(t&1)!==0;switch(u.tag){case 0:case 11:case 15:dt(l,u,t),Vr(4,u);break;case 1:if(dt(l,u,t),a=u,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(_){Un(a,a.return,_)}if(a=u,l=a.updateQueue,l!==null){var m=a.stateNode;try{var g=l.shared.hiddenCallbacks;if(g!==null)for(l.shared.hiddenCallbacks=null,l=0;l<g.length;l++)dy(g[l],m)}catch(_){Un(a,a.return,_)}}h&&s&64&&l1(u),_t(u,u.return);break;case 27:t&2&&i1(u);case 5:u.tag!==5&&u.tag!==27||rm(u),dt(l,u,t),h&&a===null&&s&4&&Sf(u),_t(u,u.return);break;case 6:rm(u);break;case 26:m=u.stateNode,u.memoizedState!==null||m===null||oe||Xf(Rr(m.ownerDocument),u.type,m),dt(l,u,t),h&&a===null&&s&4&&Sf(u),_t(u,u.return);break;case 12:dt(l,u,t);break;case 31:dt(l,u,t),h&&s&4&&y1(l,u);break;case 13:dt(l,u,t),h&&s&4&&p1(l,u);break;case 22:u.memoizedState===null&&dt(l,u,t),_t(u,u.return);break;case 30:dt(l,u,t),_t(u,u.return);break;case 7:_t(u,u.return);default:dt(l,u,t)}e=e.sibling}}function K0(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&Qr(t))}function Q0(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Qr(n))}function et(n,e,t,a){var l=(t&335544064)===t;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)S1(n,e,t,a),e=e.sibling;else l&&c1(e)}function S1(n,e,t,a){var l=(t&335544064)===t;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&eo(e);var u=e.flags;switch(e.tag){case 0:case 11:case 15:et(n,e,t,a),u&2048&&Vr(9,e);break;case 1:et(n,e,t,a);break;case 3:et(n,e,t,a),l&&zf&&(n=n.containerInfo,n=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,n.style.viewTransitionName==="root"&&(n.style.viewTransitionName=""),n=n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName==="none"&&(n.style.viewTransitionName="")),u&2048&&(u=null,e.alternate!==null&&(u=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==u&&(e.refCount++,u!=null&&Qr(u)));break;case 12:if(u&2048){et(n,e,t,a),u=e.stateNode;try{var s=e.memoizedProps,h=s.id,m=s.onPostCommit;typeof m=="function"&&m(h,e.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(g){Un(e,e.return,g)}}else et(n,e,t,a);break;case 31:et(n,e,t,a);break;case 13:et(n,e,t,a);break;case 23:break;case 22:s=e.stateNode,h=e.alternate,e.memoizedState!==null?(l&&h!==null&&h.memoizedState===null&&eo(h),s._visibility&2?et(n,e,t,a):vr(n,e)):(l&&h!==null&&h.memoizedState!==null&&eo(e),s._visibility&2?et(n,e,t,a):(s._visibility|=2,Ll(n,e,t,a,(e.subtreeFlags&10256)!==0||!1))),u&2048&&K0(h,e);break;case 24:et(n,e,t,a),u&2048&&Q0(e.alternate,e);break;case 30:l&&(u=e.alternate,u!==null&&(Nt(u.child,!0),Nt(e.child,!0))),et(n,e,t,a);break;default:et(n,e,t,a)}}function Ll(n,e,t,a,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=n,s=e,h=t,m=a,g=s.flags;switch(s.tag){case 0:case 11:case 15:Ll(u,s,h,m,l),Vr(8,s);break;case 23:break;case 22:var _=s.stateNode;s.memoizedState!==null?_._visibility&2?Ll(u,s,h,m,l):vr(u,s):(_._visibility|=2,Ll(u,s,h,m,l)),l&&g&2048&&K0(s.alternate,s);break;case 24:Ll(u,s,h,m,l),l&&g&2048&&Q0(s.alternate,s);break;default:Ll(u,s,h,m,l)}e=e.sibling}}function vr(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,a=e,l=a.flags;switch(a.tag){case 22:vr(t,a),l&2048&&K0(a.alternate,a);break;case 24:vr(t,a),l&2048&&Q0(a.alternate,a);break;default:vr(t,a)}e=e.sibling}}var tl=8192;function Wa(n,e,t){if(n.subtreeFlags&tl)for(n=n.child;n!==null;)T1(n,e,t),n=n.sibling}function T1(n,e,t){switch(n.tag){case 26:Wa(n,e,t),n.flags&tl&&(n.memoizedState!==null?OE(t,mt,n.memoizedState,n.memoizedProps):(n=n.stateNode,(e&335544128)===e&&Nm(t,n)));break;case 5:Wa(n,e,t),n.flags&tl&&(n=n.stateNode,(e&335544128)===e&&Nm(t,n));break;case 3:case 4:var a=mt;mt=Rr(n.stateNode.containerInfo),Wa(n,e,t),mt=a;break;case 22:n.memoizedState===null&&(a=n.alternate,a!==null&&a.memoizedState!==null?(a=tl,tl=16777216,Wa(n,e,t),tl=a):Wa(n,e,t));break;case 30:if(n.flags&tl&&(a=n.memoizedProps.name,a!=null&&a!=="auto")){var l=n.stateNode;l.paired=null,Ze===null&&(Ze=new Map),Ze.set(a,l)}Wa(n,e,t);break;default:Wa(n,e,t)}}function w1(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function Pu(n){var e=n.deletions;if(n.flags&16){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];se=a,O1(a,n)}w1(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)_1(n),n=n.sibling}function _1(n){switch(n.tag){case 0:case 11:case 15:Pu(n),n.flags&2048&&Ha(9,n,n.return);break;case 3:Pu(n);break;case 12:Pu(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,to(n)):Pu(n);break;default:Pu(n)}}function to(n){var e=n.deletions;if(n.flags&16){if(e!==null)for(var t=0;t<e.length;t++){var a=e[t];se=a,O1(a,n)}w1(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:Ha(8,e,e.return),to(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,to(e));break;default:to(e)}n=n.sibling}}function O1(n,e){for(;se!==null;){var t=se;switch(t.tag){case 0:case 11:case 15:Ha(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Qr(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,se=a;else n:for(t=n;se!==null;){a=se;var l=a.sibling,u=a.return;if(m1(a),a===t){se=null;break n}if(l!==null){l.return=u,se=l;break n}se=u}}}var E3={getCacheForType:function(n){var e=ye(ne),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return ye(ne).controller.signal}},S3=typeof WeakMap=="function"?WeakMap:Map,An=0,qn=null,Tn=null,On=0,Nn=0,Qe=null,Ea=!1,Du=!1,G0=!1,Jt=0,Pn=0,ja=0,sl=0,Mo=0,Xe=0,mu=0,yr=null,Be=null,Df=!1,ls=0,C1=0,No=1/0,Bo=null,Aa=null,In=0,yt=null,bl=null,Mt=0,Rf=0,Mf=null,z1=null,iu=null,ou=null,su=null,pr=0,ao=null;function Pe(){return An&2&&On!==0?On&-On:hn.T!==null?Z0():Rv()}function x1(){if(Xe===0)if(!(On&536870912)||En){var n=Ci;Ci<<=1,!(Ci&3932160)&&(Ci=262144),Xe=n}else Xe=536870912;return n=Ee.current,n!==null&&(n.flags|=32),Xe}function vu(n,e){if(e!=null){var t=n.stateNode,a=t.ref;a===null&&(a=t.ref=I1($t(n.memoizedProps,t))),ou===null&&(ou=[]),ou.push(e.bind(null,a))}}function je(n,e,t){(n===qn&&(Nn===2||Nn===9)||n.cancelPendingCommit!==null)&&(yu(n,0),Sa(n,On,Xe,!1)),Yr(n,t),(!(An&2)||n!==qn)&&(n===qn&&(!(An&2)&&(sl|=t),Pn===4&&Sa(n,On,Xe,!1)),Ut(n))}function A1(n,e,t){if(An&6)throw Error(q(327));var a=!t&&(e&127)===0&&(e&n.expiredLanes)===0||qr(n,e),l=a?_3(n,e):wc(n,e,!0),u=a;do{if(l===0){Du&&!a&&Sa(n,e,0,!1);break}else{if(t=n.current.alternate,u&&!T3(t)){l=wc(n,e,!1),u=!1;continue}if(l===2){if(u=e,n.errorRecoveryDisabledLanes&u)var s=0;else s=n.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){e=s;n:{var h=n;l=yr;var m=h.current.memoizedState.isDehydrated;if(m&&(yu(h,s).flags|=256),s=wc(h,s,!1),s!==2&&s!==6){if(G0&&!m){h.errorRecoveryDisabledLanes|=u,sl|=u,l=4;break n}u=Be,Be=l,u!==null&&(Be===null?Be=u:Be.push.apply(Be,u))}l=s}if(u=!1,l!==2)continue}}if(l===1){yu(n,0),Sa(n,e,0,!0);break}n:{switch(a=n,u=l,u){case 0:case 1:throw Error(q(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Sa(a,e,Xe,!Ea);break n;case 2:Be=null;break;case 3:case 5:break;default:throw Error(q(329))}if((e&62914560)===e&&(l=ls+300-$e(),10<l)){if(Sa(a,e,Xe,!Ea),Vo(a,0,!0)!==0)break n;Mt=e,a.timeoutHandle=$0(cm.bind(null,a,t,Be,Bo,Df,e,Xe,sl,mu,Ea,u,"Throttled",-0,0),l);break n}cm(a,t,Be,Bo,Df,e,Xe,sl,mu,Ea,u,null,-0,0)}}break}while(!0);Ut(n)}function cm(n,e,t,a,l,u,s,h,m,g,_,O,b,T){n.timeoutHandle=-1;var B=e.subtreeFlags,L=(u&335544064)===u;if(O=null,(L||B&8192||(B&16785408)===16785408)&&(O={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xt},Ze=null,T1(e,u,O),L&&(B=O,L=n.containerInfo,L=(L.nodeType===9?L:L.ownerDocument).__reactViewTransition,L!=null&&(B.count++,B.waitingForViewTransition=!0,B=Mr.bind(B),L.finished.then(B,B))),B=(u&62914560)===u?ls-$e():(u&4194048)===u?C1-$e():0,B=CE(O,B),B!==null)){Mt=u,n.cancelPendingCommit=B(hm.bind(null,n,e,u,t,a,l,s,h,m,g,_,O,null,b,T)),Sa(n,u,s,!g);return}hm(n,e,u,t,a,l,s,h,m,g,_,O)}function T3(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var l=t[a],u=l.getSnapshot;l=l.value;try{if(!Je(u(),l))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Sa(n,e,t,a){e=Cv(n,e),e&=~Mo,e&=~sl,n.suspendedLanes|=e,n.pingedLanes&=~e,a&&(n.warmLanes|=e),a=n.expirationTimes;for(var l=e;0<l;){var u=31-ke(l),s=1<<u;a[u]=-1,l&=~s}t!==0&&xv(n,t,e)}function us(){return An&6?!0:(Zr(0),!1)}function V0(){if(Tn!==null){if(Nn===0)var n=Tn.return;else n=Tn,Gt=Cl=null,z0(n),lu=null,Or=0,n=Tn;for(;n!==null;)a1(n.alternate,n),n=n.return;Tn=null}}function yu(n,e){var t=n.timeoutHandle;return t!==-1&&(n.timeoutHandle=-1,X3(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),Mt=0,V0(),qn=n,Tn=t=Vt(n.current,null),On=e,Nn=0,Qe=null,Ea=!1,Du=qr(n,e),G0=!1,mu=Xe=Mo=sl=ja=Pn=0,Be=yr=null,Df=!1,Jt=Cv(n,e),ko(),t}function D1(n,e){gn=null,hn.H=Co,e===xu||e===Fo?(e=jd(),Nn=3):e===b0?(e=jd(),Nn=4):Nn=e===U0?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Qe=e,Tn===null&&(Pn=1,zo(n,rt(e,n.current)))}function R1(){var n=Ee.current;return n===null?!0:(On&4194048)===On?we===null:(On&62914560)===On||On&536870912?n===we:!1}function M1(){var n=hn.H;return hn.H=Co,n===null?Co:n}function N1(){var n=hn.A;return hn.A=E3,n}function Uo(){Pn=4,Ea||(On&4194048)!==On&&Ee.current!==null||(Du=!0),!(ja&134217727)&&!(sl&134217727)||qn===null||Sa(qn,On,Xe,!1)}function wc(n,e,t){var a=An;An|=2;var l=M1(),u=N1();(qn!==n||On!==e)&&(Bo=null,yu(n,e)),e=!1;var s=Pn;n:do try{if(Nn!==0&&Tn!==null){var h=Tn,m=Qe;switch(Nn){case 8:V0(),s=6;break n;case 3:case 2:case 9:case 6:Ee.current===null&&(e=!0);var g=Nn;if(Nn=0,Qe=null,Wl(n,h,m,g),t&&Du){s=0;break n}break;default:g=Nn,Nn=0,Qe=null,Wl(n,h,m,g)}}w3(),s=Pn;break}catch(_){D1(n,_)}while(!0);return e&&n.shellSuspendCounter++,Gt=Cl=null,An=a,hn.H=l,hn.A=u,Tn===null&&(qn=null,On=0,ko()),s}function w3(){for(;Tn!==null;)B1(Tn)}function _3(n,e){var t=An;An|=2;var a=M1(),l=N1();qn!==n||On!==e?(Bo=null,No=$e()+500,yu(n,e)):Du=qr(n,e);n:do try{if(Nn!==0&&Tn!==null){e=Tn;var u=Qe;e:switch(Nn){case 1:Nn=0,Qe=null,Wl(n,e,u,1);break;case 2:case 9:if(Hd(u)){Nn=0,Qe=null,fm(e);break}e=function(){Nn!==2&&Nn!==9||qn!==n||(Nn=7),Ut(n)},u.then(e,e);break n;case 3:Nn=7;break n;case 4:Nn=5;break n;case 7:Hd(u)?(Nn=0,Qe=null,fm(e)):(Nn=0,Qe=null,Wl(n,e,u,7));break;case 5:var s=null;switch(Tn.tag){case 26:s=Tn.memoizedState;case 5:case 27:var h=Tn;if(s?lp(s):h.stateNode.complete){Nn=0,Qe=null;var m=h.sibling;if(m!==null)Tn=m;else{var g=h.return;g!==null?(Tn=g,rs(g)):Tn=null}break e}}Nn=0,Qe=null,Wl(n,e,u,5);break;case 6:Nn=0,Qe=null,Wl(n,e,u,6);break;case 8:V0(),Pn=6;break n;default:throw Error(q(462))}}O3();break}catch(_){D1(n,_)}while(!0);return Gt=Cl=null,hn.H=a,hn.A=l,An=t,Tn!==null?0:(qn=null,On=0,ko(),Pn)}function O3(){for(;Tn!==null&&!Q2();)B1(Tn)}function B1(n){var e=t1(n.alternate,n,Jt);n.memoizedProps=n.pendingProps,e===null?rs(n):Tn=e}function fm(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=Wd(t,e,e.pendingProps,e.type,void 0,On);break;case 11:e=Wd(t,e,e.pendingProps,e.type.render,e.ref,On);break;case 5:z0(e);var a=e;a===fe&&(En?(bo(a),a.tag===5&&a.stateNode!=null&&(Qn=a.stateNode)):(bo(a),En=!0));default:a1(t,e),e=Tn=ly(e,Jt),e=t1(t,e,Jt)}n.memoizedProps=n.pendingProps,e===null?rs(n):Tn=e}function Wl(n,e,t,a){Gt=Cl=null,z0(e),lu=null,Or=0;var l=e.return;try{if(h3(n,l,e,t,On)){Pn=1,zo(n,rt(t,n.current)),Tn=null;return}}catch(u){if(l!==null)throw Tn=l,u;Pn=1,zo(n,rt(t,n.current)),Tn=null;return}e.flags&32768?(En||a===1?n=!0:Du||On&536870912?n=!1:(Ea=n=!0,(a===2||a===9||a===3||a===6)&&(a=Ee.current,a!==null&&a.tag===13&&(a.flags|=16384))),U1(e,n)):rs(e)}function rs(n){var e=n;do{if(e.flags&32768){U1(e,Ea);return}n=e.return;var t=y3(e.alternate,e,Jt);if(t!==null){Tn=t;return}if(e=e.sibling,e!==null){Tn=e;return}Tn=e=n}while(e!==null);Pn===0&&(Pn=5)}function U1(n,e){do{var t=p3(n.alternate,n);if(t!==null){t.flags&=32767,Tn=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){Tn=n;return}Tn=n=t}while(n!==null);Pn=6,Tn=null}function hm(n,e,t,a,l,u,s,h,m,g,_,O){n.cancelPendingCommit=null;do is();while(In!==0);if(An&6)throw Error(q(327));if(e!==null){if(e===n.current)throw Error(q(177));n===qn&&(Tn=qn=null,On=0),bl=e,yt=n,Mt=t,Mf=l,z1=a,C3(n,e,t,s,h,m,O)}}function C3(n,e,t,a,l,u,s){var h=e.lanes|e.childLanes;if(Rf=h,h|=d0,F2(n,t,h,a,l,u),ou=null,(t&335544064)===t?(su=n3(n),a=10262):(su=null,a=10256),e.subtreeFlags&a||e.flags&a?(n.callbackNode=null,n.callbackPriority=0,M3(mo,function(){return Hf(),null})):(n.callbackNode=null,n.callbackPriority=0),Do=!1,a=(e.flags&13878)!==0,e.subtreeFlags&13878||a){a=hn.T,hn.T=null,l=Dn.p,Dn.p=2,u=An,An|=4;try{g3(n,e,t)}finally{An=u,Dn.p=l,hn.T=a}}In=1,Do?iu=F3(s,n.containerInfo,su,Nf,Bf,x3,Uf,Hf,z3):(Nf(),Bf(),Uf())}function z3(n){if(In!==0){var e=yt.onRecoverableError;e(n,{componentStack:null})}}function x3(){In===3&&(In=0,E1(bl,yt),In=4)}function Nf(){if(In===1){In=0;var n=yt,e=bl,t=Mt,a=(e.flags&13878)!==0;if(e.subtreeFlags&13878||a){a=hn.T,hn.T=null;var l=Dn.p;Dn.p=2;var u=An;An|=4;try{ar=Ro=!1,g1(e,n,t),t=Lf;var s=Pv(n.containerInfo),h=t.focusedElem,m=t.selectionRange;if(s!==h&&h&&h.ownerDocument&&kv(h.ownerDocument.documentElement,h)){if(m!==null&&h0(h)){var g=m.start,_=m.end;if(_===void 0&&(_=g),"selectionStart"in h)h.selectionStart=g,h.selectionEnd=Math.min(_,h.value.length);else{var O=h.ownerDocument||document,b=O&&O.defaultView||window;if(b.getSelection){var T=b.getSelection(),B=h.textContent.length,L=Math.min(m.start,B),$=m.end===void 0?L:Math.min(m.end,B);!T.extend&&L>$&&(s=$,$=L,L=s);var w=xd(h,L),E=xd(h,$);if(w&&E&&(T.rangeCount!==1||T.anchorNode!==w.node||T.anchorOffset!==w.offset||T.focusNode!==E.node||T.focusOffset!==E.offset)){var C=O.createRange();C.setStart(w.node,w.offset),T.removeAllRanges(),L>$?(T.addRange(C),T.extend(E.node,E.offset)):(C.setEnd(E.node,E.offset),T.addRange(C))}}}}for(O=[],T=h;T=T.parentNode;)T.nodeType===1&&O.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof h.focus=="function"&&h.focus(),h=0;h<O.length;h++){var N=O[h];N.element.scrollLeft=N.left,N.element.scrollTop=N.top}}Su=!!Yf,Lf=Yf=null}finally{An=u,Dn.p=l,hn.T=a}}n.current=e,In=2}}function Bf(){if(In===2){In=0;var n=yt,e=bl,t=(e.flags&8772)!==0;if(e.subtreeFlags&8772||t){t=hn.T,hn.T=null;var a=Dn.p;Dn.p=2;var l=An;An|=4;try{h1(n,e.alternate,e)}finally{An=l,Dn.p=a,hn.T=t}}In=3}}function Uf(){if(In===4||In===3){In=0;var n=iu;iu=null,G2();var e=yt,t=bl,a=Mt,l=z1,u=(a&335544064)===a?10262:10256;if(t.subtreeFlags&u||t.flags&u?In=5:(In=0,bl=yt=null,H1(e,e.pendingLanes)),u=e.pendingLanes,u===0&&(Aa=null),r0(a),t=t.stateNode,Ie&&typeof Ie.onCommitFiberRoot=="function")try{Ie.onCommitFiberRoot(jr,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=hn.T,u=Dn.p,Dn.p=2,hn.T=null;try{for(var s=e.onRecoverableError,h=0;h<l.length;h++){var m=l[h];s(m.value,{componentStack:m.stack})}}finally{hn.T=t,Dn.p=u}}if(l=ou,s=su,su=null,l!==null&&(ou=null,s===null&&(s=[]),n!==null))for(m=0;m<l.length;m++)t=(0,l[m])(s),t!==void 0&&n.finished.finally(t);Mt&3&&is(),Ut(e),u=e.pendingLanes,a&261930&&u&42?e===ao?pr++:(pr=0,ao=e):(pr=0,ao=null),Zr(0)}}function H1(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,Qr(e)))}function is(){return iu!==null&&(iu.skipTransition(),iu=null),Nf(),Bf(),Uf(),Hf()}function Hf(){if(In!==5)return!1;var n=yt,e=Rf;Rf=0;var t=r0(Mt),a=hn.T,l=Dn.p;try{Dn.p=32>t?32:t,hn.T=null,t=Mf,Mf=null;var u=yt,s=Mt;if(In=0,bl=yt=null,Mt=0,An&6)throw Error(q(331));var h=An;if(An|=4,_1(u.current),S1(u,u.current,s,t),An=h,Zr(0,!1),Ie&&typeof Ie.onPostCommitFiberRoot=="function")try{Ie.onPostCommitFiberRoot(jr,u)}catch{}return!0}finally{Dn.p=l,hn.T=a,H1(n,e)}}function dm(n,e,t){e=rt(t,e),e=vf(n.stateNode,e,2),n=Ca(n,e,2),n!==null&&(Yr(n,2),Ut(n))}function Un(n,e,t){if(n.tag===3)dm(n,n,t);else for(;e!==null;){if(e.tag===3){dm(e,n,t);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Aa===null||!Aa.has(a))){n=rt(t,n),t=Jy(2),a=Ca(e,t,2),a!==null&&(Fy(t,a,e,n),Yr(a,2),Ut(a));break}}e=e.return}}function _c(n,e,t){var a=n.pingCache;if(a===null){a=n.pingCache=new S3;var l=new Set;a.set(e,l)}else l=a.get(e),l===void 0&&(l=new Set,a.set(e,l));l.has(t)||(G0=!0,l.add(t),n=A3.bind(null,n,e,t),e.then(n,n))}function A3(n,e,t){var a=n.pingCache;a!==null&&a.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,qn===n&&(On&t)===t&&(Pn===4||Pn===3&&(On&62914560)===On&&300>$e()-ls?An&2?Mo|=t:yu(n,0):Mo|=t,mu===On&&(mu=0)),Ut(n)}function j1(n,e){e===0&&(e=zv()),n=Ol(n,e),n!==null&&(Yr(n,e),Ut(n))}function D3(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),j1(n,t)}function R3(n,e){var t=0;switch(n.tag){case 31:case 13:var a=n.stateNode,l=n.memoizedState;l!==null&&(t=l.retryLane);break;case 19:a=n.stateNode;break;case 22:a=n.stateNode._retryCache;break;default:throw Error(q(314))}a!==null&&a.delete(e),j1(n,t)}function M3(n,e){return l0(n,e)}var pu=null,Kl=null,jf=!1,Ho=!1,Oc=!1,Ta=0;function Ut(n){n!==Kl&&n.next===null&&(Kl===null?pu=Kl=n:Kl=Kl.next=n),Ho=!0,jf||(jf=!0,B3())}function Zr(n,e){if(!Oc&&Ho){Oc=!0;do for(var t=!1,a=pu;a!==null;){if(n!==0){var l=a.pendingLanes;if(l===0)var u=0;else{var s=a.suspendedLanes,h=a.pingedLanes;u=(1<<31-ke(42|n)+1)-1,u&=l&~(s&~h),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(t=!0,mm(a,u))}else u=On,u=Vo(a,a===qn?u:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(u&3)||qr(a,u)||(t=!0,mm(a,u));a=a.next}while(t);Oc=!1}}function N3(){q1()}function q1(){Ho=jf=!1;var n=0;Ta!==0&&Z3()&&(n=Ta);for(var e=$e(),t=null,a=pu;a!==null;){var l=a.next,u=Y1(a,e);u===0?(a.next=null,t===null?pu=l:t.next=l,l===null&&(Kl=t)):(t=a,(n!==0||u&3)&&(Ho=!0)),a=l}In!==0&&In!==5||Zr(n),Ta!==0&&(Ta=0)}function Y1(n,e){for(var t=n.suspendedLanes,a=n.pingedLanes,l=n.expirationTimes,u=n.pendingLanes&-62914561;0<u;){var s=31-ke(u),h=1<<s,m=l[s];m===-1?(!(h&t)||h&a)&&(l[s]=J2(h,e)):m<=e&&(n.expiredLanes|=h),u&=~h}if(e=qn,t=On,t=Vo(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a=n.callbackNode,t===0||n===e&&(Nn===2||Nn===9)||n.cancelPendingCommit!==null)return a!==null&&a!==null&&tc(a),n.callbackNode=null,n.callbackPriority=0;if(!(t&3)||qr(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(a!==null&&tc(a),r0(t)){case 2:case 8:t=_v;break;case 32:t=mo;break;case 268435456:t=Ov;break;default:t=mo}return a=L1.bind(null,n),t=l0(t,a),n.callbackPriority=e,n.callbackNode=t,e}return a!==null&&a!==null&&tc(a),n.callbackPriority=2,n.callbackNode=null,2}function L1(n,e){if(In!==0&&In!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(is()&&n.callbackNode!==t)return null;var a=On;return a=Vo(n,n===qn?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),a===0?null:(A1(n,a,e),Y1(n,$e()),n.callbackNode!=null&&n.callbackNode===t?L1.bind(null,n):null)}function mm(n,e){if(is())return null;A1(n,e,!0)}function B3(){$3(function(){An&6?l0(wv,N3):q1()})}function Z0(){if(Ta===0){var n=vl;n===0&&(n=Oi,Oi<<=1,!(Oi&261888)&&(Oi=256)),Ta=n}return Ta}function vm(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:Zi(n)}function U3(n,e,t,a,l){if(e==="submit"&&t&&t.stateNode===l){var u=vm((l[Ye]||null).action),s=a.submitter;s&&(e=(e=s[Ye]||null)?vm(e.formAction):s.getAttribute("formAction"),e!==null&&(u=e,s=null));var h=new Xo("action","action",null,a,l);n.push({event:h,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ta!==0){var m=new FormData(l,s);df(t,{pending:!0,data:m,method:l.method,action:u},null,m)}}else typeof u=="function"&&(h.preventDefault(),m=new FormData(l,s),df(t,{pending:!0,data:m,method:l.method,action:u},u,m))},currentTarget:l}]})}}for(var Cc=0;Cc<ef.length;Cc++){var zc=ef[Cc],H3=zc.toLowerCase(),j3=zc[0].toUpperCase()+zc.slice(1);pt(H3,"on"+j3)}pt(Fv,"onAnimationEnd");pt(Wv,"onAnimationIteration");pt(ny,"onAnimationStart");pt("dblclick","onDoubleClick");pt("focusin","onFocus");pt("focusout","onBlur");pt(Xb,"onTransitionRun");pt($b,"onTransitionStart");pt(Ib,"onTransitionCancel");pt(ey,"onTransitionEnd");fu("onMouseEnter",["mouseout","mouseover"]);fu("onMouseLeave",["mouseout","mouseover"]);fu("onPointerEnter",["pointerout","pointerover"]);fu("onPointerLeave",["pointerout","pointerover"]);wl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wl("onBeforeInput",["compositionend","keypress","textInput","paste"]);wl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),q3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xr));function K1(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var a=n[t],l=a.event;a=a.listeners;n:{var u=void 0;if(e)for(var s=a.length-1;0<=s;s--){var h=a[s],m=h.instance,g=h.currentTarget;if(h=h.listener,m!==u&&l.isPropagationStopped())break n;u=h,l.currentTarget=g;try{u(l)}catch(_){yo(_)}l.currentTarget=null,u=m}else for(s=0;s<a.length;s++){if(h=a[s],m=h.instance,g=h.currentTarget,h=h.listener,m!==u&&l.isPropagationStopped())break n;u=h,l.currentTarget=g;try{u(l)}catch(_){yo(_)}l.currentTarget=null,u=m}}}}function Sn(n,e){var t=e[cd];t===void 0&&(t=e[cd]=new Set);var a=n+"__bubble";t.has(a)||(Q1(e,n,2,!1),t.add(a))}function xc(n,e,t){var a=0;e&&(a|=4),Q1(t,n,a,e)}var qi="_reactListening"+Math.random().toString(36).slice(2);function X0(n){if(!n[qi]){n[qi]=!0,Nv.forEach(function(t){t!=="selectionchange"&&(q3.has(t)||xc(t,!1,n),xc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[qi]||(e[qi]=!0,xc("selectionchange",!1,e))}}function Q1(n,e,t,a){switch(fp(e)){case 2:var l=DE;break;case 8:l=RE;break;default:l=W0}t=l.bind(null,e,t,n),l=void 0,!Jc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),a?l!==void 0?n.addEventListener(e,t,{capture:!0,passive:l}):n.addEventListener(e,t,!0):l!==void 0?n.addEventListener(e,t,{passive:l}):n.addEventListener(e,t,!1)}function Ac(n,e,t,a,l){var u=a;if(!(e&1)&&!(e&2)&&a!==null)n:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var h=a.stateNode.containerInfo;if(h===l)break;if(s===4)for(s=a.return;s!==null;){var m=s.tag;if((m===3||m===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;h!==null;){if(s=al(h),s===null)return;if(m=s.tag,m===5||m===6||m===26||m===27){a=u=s;continue n}h=h.parentNode}}a=a.return}Kv(function(){var g=u,_=o0(t),O=[];n:{var b=ty.get(n);if(b!==void 0){var T=Xo,B=n;switch(n){case"keypress":if($i(t)===0)break n;case"keydown":case"keyup":T=Tb;break;case"focusin":B="focus",T=oc;break;case"focusout":B="blur",T=oc;break;case"beforeblur":case"afterblur":T=oc;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=gd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=cb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=zb;break;case Fv:case Wv:case ny:T=db;break;case ey:T=Ab;break;case"scroll":case"scrollend":T=ob;break;case"wheel":T=Rb;break;case"copy":case"cut":case"paste":T=vb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Ed;break;case"submit":T=Ob;break;case"toggle":case"beforetoggle":T=Nb}var L=(e&4)!==0,$=!L&&(n==="scroll"||n==="scrollend"),w=L?b!==null?b+"Capture":null:b;L=[];for(var E=g,C;E!==null;){var N=E;if(C=N.stateNode,N=N.tag,N!==5&&N!==26&&N!==27||C===null||w===null||(N=Er(E,w),N!=null&&L.push(Ar(E,N,C))),$)break;E=E.return}0<L.length&&(b=new T(b,B,null,t,_),O.push({event:b,listeners:L}))}}if(!(e&7)){n:{if(T=n==="mouseover"||n==="pointerover",b=n==="mouseout"||n==="pointerout",T&&t!==Pc&&(B=t.relatedTarget||t.fromElement)&&(al(B)||B[Cu]))break n;(b||T)&&(B=_.window===_?_:(T=_.ownerDocument)?T.defaultView||T.parentWindow:window,b?(T=t.relatedTarget||t.toElement,b=g,T=T?al(T):null,T!==null&&($=Hr(T),L=T.tag,T!==$||L!==5&&L!==27&&L!==6)&&(T=null)):(b=null,T=g),b!==T&&(L=gd,N="onMouseLeave",w="onMouseEnter",E="mouse",(n==="pointerout"||n==="pointerover")&&(L=Ed,N="onPointerLeave",w="onPointerEnter",E="pointer"),$=b==null?B:er(b),C=T==null?B:er(T),B=new L(N,E+"leave",b,t,_),B.target=$,B.relatedTarget=C,N=null,al(_)===g&&(L=new L(w,E+"enter",T,t,_),L.target=C,L.relatedTarget=$,N=L),$=N,L=b&&T?qc(b,T,Y3):null,b!==null&&ym(O,B,b,L,!1),T!==null&&$!==null&&ym(O,$,T,L,!0)))}n:{if(b=g?er(g):window,T=b.nodeName&&b.nodeName.toLowerCase(),T==="select"||T==="input"&&b.type==="file")var X=_d;else if(wd(b))if($v)X=Gb;else{X=Kb;var cn=Lb}else T=b.nodeName,!T||T.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?g&&i0(g.elementType)&&(X=_d):X=Qb;if(X&&(X=X(n,g))){Xv(O,X,t,_);break n}cn&&cn(n,b,g)}switch(cn=g?er(g):window,n){case"focusin":(wd(cn)||cn.contentEditable==="true")&&($l=cn,Wc=g,ir=null);break;case"focusout":ir=Wc=$l=null;break;case"mousedown":nf=!0;break;case"contextmenu":case"mouseup":case"dragend":nf=!1,Ad(O,t,_);break;case"selectionchange":if(Zb)break;case"keydown":case"keyup":Ad(O,t,_)}var F;if(f0)n:{switch(n){case"compositionstart":var nn="onCompositionStart";break n;case"compositionend":nn="onCompositionEnd";break n;case"compositionupdate":nn="onCompositionUpdate";break n}nn=void 0}else Xl?Vv(n,t)&&(nn="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(nn="onCompositionStart");nn&&(Gv&&t.locale!=="ko"&&(Xl||nn!=="onCompositionStart"?nn==="onCompositionEnd"&&Xl&&(F=Qv()):(ga=_,s0="value"in ga?ga.value:ga.textContent,Xl=!0)),cn=jo(g,nn),0<cn.length&&(nn=new bd(nn,n,null,t,_),O.push({event:nn,listeners:cn}),F?nn.data=F:(F=Zv(t),F!==null&&(nn.data=F)))),(F=Ub?Hb(n,t):jb(n,t))&&(nn=jo(g,"onBeforeInput"),0<nn.length&&(cn=new bd("onBeforeInput","beforeinput",null,t,_),O.push({event:cn,listeners:nn}),cn.data=F)),U3(O,n,g,t,_)}K1(O,e)})}function Ar(n,e,t){return{instance:n,listener:e,currentTarget:t}}function jo(n,e){for(var t=e+"Capture",a=[];n!==null;){var l=n,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=Er(n,t),l!=null&&a.unshift(Ar(n,l,u)),l=Er(n,e),l!=null&&a.push(Ar(n,l,u))),n.tag===3)return a;n=n.return}return[]}function Y3(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function ym(n,e,t,a,l){for(var u=e._reactName,s=[];t!==null&&t!==a;){var h=t,m=h.alternate,g=h.stateNode;if(h=h.tag,m!==null&&m===a)break;h!==5&&h!==26&&h!==27||g===null||(m=g,l?(g=Er(t,u),g!=null&&s.unshift(Ar(t,g,m))):l||(g=Er(t,u),g!=null&&s.push(Ar(t,g,m)))),t=t.return}s.length!==0&&n.push({event:e,listeners:s})}var L3=/\r\n?/g,K3=/\u0000|\uFFFD/g;function pm(n){return(typeof n=="string"?n:""+n).replace(L3,`
`).replace(K3,"")}function G1(n,e){return e=pm(e),pm(n)===e}function Bn(n,e,t,a,l,u){switch(t){case"children":if(typeof a=="string")e==="body"||e==="textarea"&&a===""||hu(n,a);else if(typeof a=="number"||typeof a=="bigint")e!=="body"&&hu(n,""+a);else return;break;case"className":xi(n,"class",a);break;case"tabIndex":xi(n,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":xi(n,t,a);break;case"style":Lv(n,a,u);return;case"data":if(e!=="object"){xi(n,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=Zi(a),n.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(t==="formAction"?(e!=="input"&&Bn(n,e,"name",l.name,l,null),Bn(n,e,"formEncType",l.formEncType,l,null),Bn(n,e,"formMethod",l.formMethod,l,null),Bn(n,e,"formTarget",l.formTarget,l,null)):(Bn(n,e,"encType",l.encType,l,null),Bn(n,e,"method",l.method,l,null),Bn(n,e,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){n.removeAttribute(t);break}a=Zi(a),n.setAttribute(t,a);break;case"onClick":a!=null&&(n.onclick=xt);return;case"onScroll":a!=null&&Sn("scroll",n);return;case"onScrollEnd":a!=null&&Sn("scrollend",n);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(q(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(q(60));(u!=null?u.__html:void 0)!==t&&(n.innerHTML=t)}}break;case"multiple":n.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":n.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){n.removeAttribute("xlink:href");break}t=Zi(a),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":a===!0?n.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?n.setAttribute(t,a):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?n.setAttribute(t,a):n.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?n.removeAttribute(t):n.setAttribute(t,a);break;case"popover":Sn("beforetoggle",n),Sn("toggle",n),Vi(n,"popover",a);break;case"xlinkActuate":Yt(n,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Yt(n,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Yt(n,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Yt(n,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Yt(n,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Yt(n,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Yt(n,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Yt(n,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Yt(n,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Vi(n,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=rb.get(t)||t,Vi(n,t,a);else return}xn=!0}function qf(n,e,t,a,l,u){switch(t){case"style":Lv(n,a,u);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(q(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(q(60));(u!=null?u.__html:void 0)!==t&&(n.innerHTML=t)}}break;case"children":if(typeof a=="string")hu(n,a);else if(typeof a=="number"||typeof a=="bigint")hu(n,""+a);else return;break;case"onScroll":a!=null&&Sn("scroll",n);return;case"onScrollEnd":a!=null&&Sn("scrollend",n);return;case"onClick":a!=null&&(n.onclick=xt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Bv.hasOwnProperty(t))n:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),u=t.slice(2,l?t.length-7:void 0),e=n[Ye]||null,e=e!=null?e[t]:null,typeof e=="function"&&n.removeEventListener(u,e,l),typeof a=="function")){typeof e!="function"&&e!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(u,a,l);break n}xn=!0,t in n?n[t]=a:a===!0?n.setAttribute(t,""):Vi(n,t,a)}return}xn=!0}function be(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Sn("error",n),Sn("load",n);var a=!1,l=!1,u;for(u in t)if(t.hasOwnProperty(u)){var s=t[u];if(s!=null)switch(u){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(q(137,e));default:Bn(n,e,u,s,t,null)}}l&&Bn(n,e,"srcSet",t.srcSet,t,null),a&&Bn(n,e,"src",t.src,t,null);return;case"input":Sn("invalid",n);var h=u=s=l=null,m=null,g=null;for(a in t)if(t.hasOwnProperty(a)){var _=t[a];if(_!=null)switch(a){case"name":l=_;break;case"type":s=_;break;case"checked":m=_;break;case"defaultChecked":g=_;break;case"value":u=_;break;case"defaultValue":h=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(q(137,e));break;default:Bn(n,e,a,_,t,null)}}jv(n,u,h,m,g,s,l,!1);return;case"select":Sn("invalid",n),a=s=u=null;for(l in t)if(t.hasOwnProperty(l)&&(h=t[l],h!=null))switch(l){case"value":u=h;break;case"defaultValue":s=h;break;case"multiple":a=h;default:Bn(n,e,l,h,t,null)}e=u,t=s,n.multiple=!!a,e!=null?eu(n,!!a,e,!1):t!=null&&eu(n,!!a,t,!0);return;case"textarea":Sn("invalid",n),u=l=a=null;for(s in t)if(t.hasOwnProperty(s)&&(h=t[s],h!=null))switch(s){case"value":a=h;break;case"defaultValue":l=h;break;case"children":u=h;break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(q(91));break;default:Bn(n,e,s,h,t,null)}Yv(n,a,l,u);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":n.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Bn(n,e,m,a,t,null)}return;case"dialog":Sn("beforetoggle",n),Sn("toggle",n),Sn("cancel",n),Sn("close",n);break;case"iframe":case"object":Sn("load",n);break;case"video":case"audio":for(a=0;a<xr.length;a++)Sn(xr[a],n);break;case"image":Sn("error",n),Sn("load",n);break;case"details":Sn("toggle",n);break;case"embed":case"source":case"link":Sn("error",n),Sn("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in t)if(t.hasOwnProperty(g)&&(a=t[g],a!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(q(137,e));default:Bn(n,e,g,a,t,null)}return;default:if(i0(e)){for(_ in t)t.hasOwnProperty(_)&&(a=t[_],a!==void 0&&qf(n,e,_,a,t,void 0));return}}for(h in t)t.hasOwnProperty(h)&&(a=t[h],a!=null&&Bn(n,e,h,a,t,null))}var Q3={};function G3(n,e,t,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,s=null,h=null,m=null,g=null,_=null;for(T in t){var O=t[T];if(t.hasOwnProperty(T)&&O!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":m=O;default:a.hasOwnProperty(T)||Bn(n,e,T,null,a,O)}}for(var b in a){var T=a[b];if(O=t[b],a.hasOwnProperty(b)&&(T!=null||O!=null))switch(b){case"type":T!==O&&(xn=!0),u=T;break;case"name":T!==O&&(xn=!0),l=T;break;case"checked":T!==O&&(xn=!0),g=T;break;case"defaultChecked":T!==O&&(xn=!0),_=T;break;case"value":T!==O&&(xn=!0),s=T;break;case"defaultValue":T!==O&&(xn=!0),h=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(q(137,e));break;default:T!==O&&Bn(n,e,b,T,a,O)}}kc(n,s,h,m,g,_,u,l);return;case"select":T=s=h=b=null;for(u in t)if(m=t[u],t.hasOwnProperty(u)&&m!=null)switch(u){case"value":break;case"multiple":T=m;default:a.hasOwnProperty(u)||Bn(n,e,u,null,a,m)}for(l in a)if(u=a[l],m=t[l],a.hasOwnProperty(l)&&(u!=null||m!=null))switch(l){case"value":u!==m&&(xn=!0),b=u;break;case"defaultValue":u!==m&&(xn=!0),h=u;break;case"multiple":u!==m&&(xn=!0),s=u;default:u!==m&&Bn(n,e,l,u,a,m)}e=h,t=s,a=T,b!=null?eu(n,!!t,b,!1):!!a!=!!t&&(e!=null?eu(n,!!t,e,!0):eu(n,!!t,t?[]:"",!1));return;case"textarea":T=b=null;for(h in t)if(l=t[h],t.hasOwnProperty(h)&&l!=null&&!a.hasOwnProperty(h))switch(h){case"value":break;case"children":break;default:Bn(n,e,h,null,a,l)}for(s in a)if(l=a[s],u=t[s],a.hasOwnProperty(s)&&(l!=null||u!=null))switch(s){case"value":l!==u&&(xn=!0),b=l;break;case"defaultValue":l!==u&&(xn=!0),T=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(q(91));break;default:l!==u&&Bn(n,e,s,l,a,u)}qv(n,b,T);return;case"option":for(var B in t)if(b=t[B],t.hasOwnProperty(B)&&b!=null&&!a.hasOwnProperty(B))switch(B){case"selected":n.selected=!1;break;default:Bn(n,e,B,null,a,b)}for(m in a)if(b=a[m],T=t[m],a.hasOwnProperty(m)&&b!==T&&(b!=null||T!=null))switch(m){case"selected":b!==T&&(xn=!0),n.selected=b&&typeof b!="function"&&typeof b!="symbol";break;default:Bn(n,e,m,b,a,T)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var L in t)b=t[L],t.hasOwnProperty(L)&&b!=null&&!a.hasOwnProperty(L)&&Bn(n,e,L,null,a,b);for(g in a)if(b=a[g],T=t[g],a.hasOwnProperty(g)&&b!==T&&(b!=null||T!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(q(137,e));break;default:Bn(n,e,g,b,a,T)}return;default:if(i0(e)){for(var $ in t)b=t[$],t.hasOwnProperty($)&&b!==void 0&&!a.hasOwnProperty($)&&qf(n,e,$,void 0,a,b);for(_ in a)b=a[_],T=t[_],!a.hasOwnProperty(_)||b===T||b===void 0&&T===void 0||qf(n,e,_,b,a,T);return}}for(var w in t)b=t[w],t.hasOwnProperty(w)&&b!=null&&!a.hasOwnProperty(w)&&Bn(n,e,w,null,a,b);for(O in a)b=a[O],T=t[O],!a.hasOwnProperty(O)||b===T||b==null&&T==null||Bn(n,e,O,b,a,T)}function gm(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function V3(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var l=t[a],u=l.transferSize,s=l.initiatorType,h=l.duration;if(u&&h&&gm(s)){for(s=0,h=l.responseEnd,a+=1;a<t.length;a++){var m=t[a],g=m.startTime;if(g>h)break;var _=m.transferSize,O=m.initiatorType;_&&gm(O)&&(m=m.responseEnd,s+=_*(m<h?1:(h-g)/(m-g)))}if(--a,e+=8*(u+s)/(l.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var Yf=null,Lf=null;function Dr(n){return n.nodeType===9?n:n.ownerDocument}function bm(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function V1(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function Z1(n,e,t,a){return t=Dr(t).createElement(n),t[ve]=a,t[Ye]=e,be(t,n,e),ce(t),t}function Kf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Dc=null;function Z3(){var n=window.event;return n&&n.type==="popstate"?n===Dc?!1:(Dc=n,!0):(Dc=null,!1)}var $0=typeof setTimeout=="function"?setTimeout:void 0,X3=typeof clearTimeout=="function"?clearTimeout:void 0,Em=typeof Promise=="function"?Promise:void 0,Sm=typeof requestAnimationFrame=="function"?requestAnimationFrame:$0,$3=typeof queueMicrotask=="function"?queueMicrotask:typeof Em<"u"?function(n){return Em.resolve(null).then(n).catch(I3)}:$0;function I3(n){setTimeout(function(){throw n})}function Ya(n){return n==="head"}function Tm(n,e){var t=e,a=0;do{var l=t.nextSibling;if(n.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(a===0){n.removeChild(l),Tu(e);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Mc(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,Mc(t);for(var u=t.firstChild;u;){var s=u.nextSibling,h=u.nodeName;u[Lr]||h==="SCRIPT"||h==="STYLE"||h==="LINK"&&u.rel.toLowerCase()==="stylesheet"||t.removeChild(u),u=s}}else t==="body"&&Mc(n.ownerDocument.body);t=l}while(t);Tu(e)}function wm(n,e){var t=n;n=0;do{var a=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=a}while(t)}function X1(n,e,t){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,n.style.viewTransitionName=e,t!=null&&(n.style.viewTransitionClass=t),t=getComputedStyle(n),t.display==="inline"){if(e=n.getClientRects(),e.length===1)var a=1;else for(var l=a=0;l<e.length;l++){var u=e[l];0<u.width&&0<u.height&&a++}a===1&&(n=n.style,n.display=e.length===1?"inline-block":"block",n.marginTop="-"+t.paddingTop,n.marginBottom="-"+t.paddingBottom)}}function $1(n,e){n=n.style,e=e.style;var t=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;n.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,n.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),n.display==="inline-block"&&(e==null?n.display=n.margin="":(t=e.display,n.display=t==null||typeof t=="boolean"?"":t,t=e.margin,t!=null?n.margin=t:(t=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],n.marginTop=t==null||typeof t=="boolean"?"":t,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],n.marginBottom=e==null||typeof e=="boolean"?"":e)))}function k3(n,e,t){return t=t.ownerDocument.defaultView,{rect:n,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=n.bottom&&0<=n.right&&n.top<=t.innerHeight&&n.left<=t.innerWidth}}function Qf(n){var e=n.getBoundingClientRect(),t=getComputedStyle(n);return k3(e,t,n)}function P3(n){return n.documentElement.clientHeight}function J3(n){this.addEventListener("load",n),this.addEventListener("error",n)}function F3(n,e,t,a,l,u,s,h,m){var g=e.nodeType===9?e:e.ownerDocument;try{var _=g.startViewTransition({update:function(){var b=g.defaultView,T=b.navigation&&b.navigation.transition,B=g.fonts.status;a();var L=[];if(B==="loaded"&&(P3(g),g.fonts.status==="loading"&&L.push(g.fonts.ready)),B=L.length,n!==null)for(var $=n.suspenseyImages,w=0,E=0;E<$.length;E++){var C=$[E];if(!C.complete){var N=C.getBoundingClientRect();if(0<N.bottom&&0<N.right&&N.top<b.innerHeight&&N.left<b.innerWidth){if(w+=up(C),w>ro){L.length=B;break}C=new Promise(J3.bind(C)),L.push(C)}}}if(0<L.length)return b=Promise.race([Promise.all(L),new Promise(function(X){return setTimeout(X,500)})]).then(l,l),(T?Promise.allSettled([T.finished,b]):b).then(u,u);if(l(),T)return T.finished.then(u,u);u()},types:t});g.__reactViewTransition=_;var O=[];return _.ready.then(function(){for(var b=g.documentElement.getAnimations({subtree:!0}),T=0;T<b.length;T++){var B=b[T],L=B.effect,$=L.pseudoElement;if($!=null&&$.startsWith("::view-transition")){O.push(B),B=L.getKeyframes();for(var w=$=void 0,E=!0,C=0;C<B.length;C++){var N=B[C],X=N.width;if($===void 0)$=X;else if($!==X){E=!1;break}if(X=N.height,w===void 0)w=X;else if(w!==X){E=!1;break}delete N.width,delete N.height,N.transform==="none"&&delete N.transform}E&&$!==void 0&&w!==void 0&&(L.setKeyframes(B),E=getComputedStyle(L.target,L.pseudoElement),E.width!==$||E.height!==w)&&(E=B[0],E.width=$,E.height=w,E=B[B.length-1],E.width=$,E.height=w,L.setKeyframes(B))}}s()},function(b){g.__reactViewTransition===_&&(g.__reactViewTransition=null);try{if(typeof b=="object"&&b!==null)switch(b.name){case"InvalidStateError":(b.message==="View transition was skipped because document visibility state is hidden."||b.message==="Skipping view transition because document visibility state has become hidden."||b.message==="Skipping view transition because viewport size changed."||b.message==="Transition was aborted because of invalid state")&&(b=null)}b!==null&&m(b)}finally{a(),l(),s()}}),_.finished.finally(function(){for(var b=0;b<O.length;b++)O[b].cancel();g.__reactViewTransition===_&&(g.__reactViewTransition=null),h()}),_}catch{return a(),l(),s(),null}}function ll(n,e){this._scope=document.documentElement,this._selector="::view-transition-"+n+"("+e+")"}ll.prototype.animate=function(n,e){return e=typeof e=="number"?{duration:e}:Yn({},e),e.pseudoElement=this._selector,this._scope.animate(n,e)};ll.prototype.getAnimations=function(){for(var n=this._scope,e=this._selector,t=n.getAnimations({subtree:!0}),a=[],l=0;l<t.length;l++){var u=t[l].effect;u!==null&&u.target===n&&u.pseudoElement===e&&a.push(t[l])}return a};ll.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function I1(n){return{name:n,group:new ll("group",n),imagePair:new ll("image-pair",n),old:new ll("old",n),new:new ll("new",n)}}function Fe(n){this._fragmentFiber=n,this._observers=this._eventListeners=null}Fe.prototype.addEventListener=function(n,e,t){var a=null,l=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(k1(u,n,e,t)===-1){var s=this,h=e;t!=null&&typeof t!="boolean"&&t.once===!0&&(h=function(m){s.removeEventListener(n,e,t),typeof e=="function"?e.call(this,m):e.handleEvent(m)}),a!==null&&(l=s.removeEventListener.bind(s,n,e,t),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=gu(t),u.push({type:n,listener:e,optionsOrUseCapture:t,attachedListener:h,cleanup:l}),qe(this._fragmentFiber.child,!1,W3,n,h,a)}this._eventListeners=u}};function W3(n,e,t,a){return le(n).addEventListener(e,t,a),!1}Fe.prototype.removeEventListener=function(n,e,t){var a=this._eventListeners;if(a!==null&&(e=k1(a,n,e,t),e!==-1)){var l=a[e];t=l.attachedListener;var u=l.cleanup;l=gu(l.optionsOrUseCapture),qe(this._fragmentFiber.child,!1,nE,n,t,l),a.splice(e,1),u!==null&&u()}};function nE(n,e,t,a){return le(n).removeEventListener(e,t,a),!1}function gu(n){return n!=null&&typeof n!="boolean"&&(n.once===!0||n.signal instanceof AbortSignal)?{capture:n.capture,passive:n.passive}:n}function _m(n){return n==null?"c=0":typeof n=="boolean"?"c="+(n?"1":"0"):"c="+(n.capture?"1":"0")}function k1(n,e,t,a){if(n.length===0)return-1;a=_m(a);for(var l=0;l<n.length;l++){var u=n[l];if(u.type===e&&u.listener===t&&_m(u.optionsOrUseCapture)===a)return l}return-1}Fe.prototype.dispatchEvent=function(n){var e=Tl(this._fragmentFiber);if(e===null)return!0;e=le(e);var t=this._eventListeners;if(t!==null&&0<t.length||!n.bubbles){var a=e.nodeType===9?e.createComment(""):document.createTextNode("");if(t)for(var l=0;l<t.length;l++){var u=t[l];a.addEventListener(u.type,u.attachedListener,gu(u.optionsOrUseCapture))}if(e.appendChild(a),n=a.dispatchEvent(n),t)for(l=0;l<t.length;l++)u=t[l],a.removeEventListener(u.type,u.attachedListener,gu(u.optionsOrUseCapture));return e.removeChild(a),n}return e.dispatchEvent(n)};Fe.prototype.focus=function(n){qe(this._fragmentFiber.child,!0,P1,n,void 0,void 0)};function P1(n,e){return n.tag===6?!1:(n=le(n),hE(n,e))}Fe.prototype.focusLast=function(n){var e=[];qe(this._fragmentFiber.child,!0,I0,e,void 0,void 0);for(var t=e.length-1;0<=t&&!P1(e[t],n);t--);};function I0(n,e){return e.push(n),!1}Fe.prototype.blur=function(){var n=Tl(this._fragmentFiber);n!==null&&(n=le(n),n=Dr(n).activeElement,n!==null&&qe(this._fragmentFiber.child,!1,eE,n,void 0,void 0))};function eE(n,e){return n.tag===6?!1:(n=le(n),n===e||n.contains(e)?(e.blur(),!0):!1)}Fe.prototype.observeUsing=function(n){this._observers===null&&(this._observers=new Set),this._observers.add(n),qe(this._fragmentFiber.child,!1,tE,n,void 0,void 0)};function tE(n,e){return n.tag===6||(n=le(n),e.observe(n)),!1}Fe.prototype.unobserveUsing=function(n){var e=this._observers;if(e!==null&&e.has(n)){e.delete(n),qe(this._fragmentFiber.child,!1,aE,n,void 0,void 0);for(var t=e=0;t<vt.length;t++){var a=vt[t];a.fragmentInstance===this&&a.observer===n?n.unobserve(a.instance):vt[e++]=a}vt.length=e}};function aE(n,e){return n.tag===6||(n=le(n),e.unobserve(n)),!1}var vt=[],Rc=!1;function lE(n,e,t){vt.push({fragmentInstance:n,observer:e,instance:t}),Rc||(Rc=!0,dE(function(){Rc=!1;var a=vt;vt=[];for(var l=0;l<a.length;l++){var u=a[l];u.observer.unobserve(u.instance)}}))}Fe.prototype.getClientRects=function(){var n=[];return qe(this._fragmentFiber.child,!1,uE,n,void 0,void 0),n};function uE(n,e){if(n.tag===6){n=n.stateNode;var t=n.ownerDocument.createRange();t.selectNodeContents(n),e.push.apply(e,t.getClientRects())}else n=le(n),e.push.apply(e,n.getClientRects());return!1}Fe.prototype.getRootNode=function(n){var e=Tl(this._fragmentFiber);return e===null?this:le(e).getRootNode(n)};Fe.prototype.compareDocumentPosition=function(n){var e=Tl(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];qe(this._fragmentFiber.child,!1,I0,t,void 0,void 0);var a=le(e);if(t.length===0){if(t=a,ld(this._fragmentFiber)){n:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break n}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(t=e)}e=this._fragmentFiber;var l=a=t.compareDocumentPosition(n);return t===n?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=bv(e)[1],t===null?l=Node.DOCUMENT_POSITION_PRECEDING:(n=le(t).compareDocumentPosition(n),l=n===0||n&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=le(t[0]),l=le(t[t.length-1]);var u=ld(this._fragmentFiber)?e.parentElement:a;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=u.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=e.compareDocumentPosition(n),h=l.compareDocumentPosition(n),m=s&Node.DOCUMENT_POSITION_CONTAINED_BY||h&Node.DOCUMENT_POSITION_CONTAINED_BY;return h=a&&u&&s&Node.DOCUMENT_POSITION_FOLLOWING&&h&Node.DOCUMENT_POSITION_PRECEDING,e=a&&e===n||u&&l===n||m||h?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&e===n||!u&&l===n?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||rE(e,this._fragmentFiber,t[0],t[t.length-1],n)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function rE(n,e,t,a,l){var u=al(l);if(n&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!u)n:{for(;u!==null;){if(u.tag===7&&(u===e||u.alternate===e)){t=!0;break n}u=u.return}t=!1}return t}if(n&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;n:{for(u=e,e=Tl(e);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==e&&u.alternate!==e)){u=!0;break n}u=u.return}u=!1}return u}return n&Node.DOCUMENT_POSITION_PRECEDING?((e=!!u)&&!(e=u===t)&&(e=qc(t,u,ud),e===null?e=!1:(qe(e,!0,B2,u,t),u=Ql,Ql=null,e=u!==null)),e):n&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!u)&&!(e=u===a)&&(e=qc(a,u,ud),e===null?e=!1:(qe(e,!0,U2,u,a),u=Ql,jc=Ql=null,e=u!==null)),e):!1}function Om(n,e){var t=n.ownerDocument.createRange();t.selectNodeContents(n),n=t.getBoundingClientRect(),window.scrollTo(window.scrollX+n.left,e?window.scrollY+n.top:window.scrollY+n.bottom-window.innerHeight)}Fe.prototype.scrollIntoView=function(n){if(typeof n=="object")throw Error(q(566));var e=[];qe(this._fragmentFiber.child,!1,I0,e,void 0,void 0);var t=n!==!1;if(e.length===0){var a=bv(this._fragmentFiber);if(a=t?a[1]||a[0]||Tl(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){n=le(a),Om(n,t);return}if(a=le(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(n);return}a.scrollIntoView(n)}}for(a=t?e.length-1:0;a!==(t?-1:e.length);){var l=e[a];l.tag===6?(l=le(l),Om(l,t)):le(l).scrollIntoView(n),a+=t?-1:1}};function iE(n,e){return n=le(n),J1(n,e),!1}function J1(n,e){n.reactFragments==null&&(n.reactFragments=new Set),n.reactFragments.add(e)}function F1(n,e){var t=e._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];n.addEventListener(l.type,l.attachedListener,gu(l.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(u){for(var s=0,h=0;h<vt.length;h++){var m=vt[h];(m.fragmentInstance!==e||m.observer!==u||m.instance!==n)&&(vt[s++]=m)}vt.length=s,u.observe(n)}),J1(n,e))}function oE(n,e){var t=e._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];n.removeEventListener(l.type,l.attachedListener,gu(l.optionsOrUseCapture))}n.nodeType!==3&&(t=e._observers,t!==null&&t.forEach(function(u){typeof u.rootMargin=="string"?lE(e,u,n):u.unobserve(n)}),n.reactFragments!=null&&n.reactFragments.delete(e))}function Gf(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Gf(t),Zo(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function sE(n,e,t,a){for(;n.nodeType===1;){var l=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(a){if(!n[Lr])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(u=n.getAttribute("rel"),u==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(u!==l.rel||n.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||n.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||n.getAttribute("title")!==(l.title==null?null:l.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(u=n.getAttribute("src"),(u!==(l.src==null?null:l.src)||n.getAttribute("type")!==(l.type==null?null:l.type)||n.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&n.getAttribute("name")===u)return n}else return n;if(n=ot(n.nextSibling),n===null)break}return null}function cE(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=ot(n.nextSibling),n===null))return null;return n}function W1(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=ot(n.nextSibling),n===null))return null;return n}function Vf(n){return n.data==="$?"||n.data==="$~"}function k0(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function fE(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var a=function(){e(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),n._reactRetry=a}}function ot(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var Zf=null;function Cm(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return ot(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function zm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function hE(n,e){function t(){a=!0}if(n.ownerDocument.activeElement===n)return!0;var a=!1;try{n.ownerDocument.addEventListener("focus",t,!0),(n.focus||HTMLElement.prototype.focus).call(n,e)}finally{n.ownerDocument.removeEventListener("focus",t,!0)}return a}function dE(n){Sm(function(){Sm(function(e){return n(e)})})}function np(n,e,t){switch(e=Dr(t),n){case"html":if(n=e.documentElement,!n)throw Error(q(452));return n;case"head":if(n=e.head,!n)throw Error(q(453));return n;case"body":if(n=e.body,!n)throw Error(q(454));return n;default:throw Error(q(451))}}function ep(n,e,t){for(var a in t){var l=t[a];t.hasOwnProperty(a)&&l!=null&&Bn(n,e,a,null,Q3,l)}t.dangerouslySetInnerHTML!=null&&(n.textContent=""),n.onclick===xt&&(n.onclick=null),Zo(n)}function Mc(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);Zo(n)}var st=new Map,xm=new Set;function Rr(n){if(typeof n.getRootNode=="function"){var e=n.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return n.nodeType===9?n:n.ownerDocument}var na=Dn.d;Dn.d={f:mE,r:vE,D:yE,C:pE,L:gE,m:bE,X:SE,S:EE,M:TE};function mE(){var n=na.f(),e=us();return n||e}function vE(n){var e=zu(n);e!==null&&e.tag===5&&e.type==="form"?Ly(e):na.r(n)}var Ru=typeof document>"u"?null:document;function tp(n,e,t){var a=Ru;if(a&&typeof e=="string"&&e){var l=ut(e);l='link[rel="'+n+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),xm.has(l)||(xm.add(l),n={rel:n,crossOrigin:t,href:e},a.querySelector(l)===null&&(e=a.createElement("link"),be(e,"link",n),ce(e),a.head.appendChild(e)))}}function yE(n){na.D(n),tp("dns-prefetch",n,null)}function pE(n,e){na.C(n,e),tp("preconnect",n,e)}function gE(n,e,t){na.L(n,e,t);var a=Ru;if(a&&n&&e){var l='link[rel="preload"][as="'+ut(e)+'"]';e==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+ut(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+ut(t.imageSizes)+'"]')):l+='[href="'+ut(n)+'"]';var u=l;switch(e){case"style":u=bu(n);break;case"script":u=Mu(n)}if(!(st.has(u)||(n=Yn({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),st.set(u,n),a.querySelector(l)!==null||e==="style"&&a.querySelector(Xr(u))||e==="script"&&a.querySelector($r(u))))){var s=a.createElement("link");be(s,"link",n),e==="style"&&(s[vo]=!0,s.onload=s.onerror=function(){Mv(s)}),ce(s),a.head.appendChild(s)}}}function bE(n,e){na.m(n,e);var t=Ru;if(t&&n){var a=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+ut(a)+'"][href="'+ut(n)+'"]',u=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Mu(n)}if(!st.has(u)&&(n=Yn({rel:"modulepreload",href:n},e),st.set(u,n),t.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector($r(u)))return}a=t.createElement("link"),be(a,"link",n),ce(a),t.head.appendChild(a)}}}function EE(n,e,t){na.S(n,e,t);var a=Ru;if(a&&n){var l=nu(a).hoistableStyles,u=bu(n);e=e||"default";var s=l.get(u);if(!s){var h={loading:0,preload:null};if(s=a.querySelector(Xr(u)))h.loading=5;else{n=Yn({rel:"stylesheet",href:n,"data-precedence":e},t),(t=st.get(u))&&P0(n,t);var m=s=a.createElement("link");ce(m),be(m,"link",n),m._p=new Promise(function(g,_){m.onload=g,m.onerror=_}),m.addEventListener("load",function(){h.loading|=1}),m.addEventListener("error",function(){h.loading|=2}),h.loading|=4,lo(s,e,a)}s={type:"stylesheet",instance:s,count:1,state:h},l.set(u,s)}}}function SE(n,e){na.X(n,e);var t=Ru;if(t&&n){var a=nu(t).hoistableScripts,l=Mu(n),u=a.get(l);u||(u=t.querySelector($r(l)),u||(n=Yn({src:n,async:!0},e),(e=st.get(l))&&J0(n,e),u=t.createElement("script"),ce(u),be(u,"link",n),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(l,u))}}function TE(n,e){na.M(n,e);var t=Ru;if(t&&n){var a=nu(t).hoistableScripts,l=Mu(n),u=a.get(l);u||(u=t.querySelector($r(l)),u||(n=Yn({src:n,async:!0,type:"module"},e),(e=st.get(l))&&J0(n,e),u=t.createElement("script"),ce(u),be(u,"link",n),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(l,u))}}function Am(n,e,t,a){var l=(l=wa.current)?Rr(l):null;if(!l)throw Error(q(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=bu(t.href),e=nu(l).hoistableStyles,a=e.get(t),a||(a={type:"style",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=bu(t.href);var u=nu(l).hoistableStyles,s=u.get(n);if(s||(l=l.ownerDocument||l,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(n,s),(u=l.querySelector(Xr(n)))?u._p||(s.instance=u,s.state.loading=5):(u=st.get(n),u||(u={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},st.set(n,u)),wE(l,n,u,s.state))),e&&a===null)throw Error(q(528,""));return s}if(e&&a!==null)throw Error(q(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(t=Mu(t),e=nu(l).hoistableScripts,a=e.get(t),a||(a={type:"script",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(q(444,n))}}function bu(n){return'href="'+ut(n)+'"'}function Xr(n){return'link[rel="stylesheet"]['+n+"]"}function ap(n){return Yn({},n,{"data-precedence":n.precedence,precedence:null})}function wE(n,e,t,a){if(e=n.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[vo]!==!0){a.loading=1;return}}else e=n.createElement("link"),e[vo]=!0,e.onload=e.onerror=Mv.bind(null,e),be(e,"link",t),ce(e),n.head.appendChild(e);a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function Mu(n){return'[src="'+ut(n)+'"]'}function $r(n){return"script[async]"+n}function Dm(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var a=n.querySelector('style[data-href~="'+ut(t.href)+'"]');if(a)return e.instance=a,ce(a),a;var l=Yn({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(n.ownerDocument||n).createElement("style"),ce(a),be(a,"style",l),lo(a,t.precedence,n),e.instance=a;case"stylesheet":l=bu(t.href);var u=n.querySelector(Xr(l));if(u)return e.state.loading|=4,e.instance=u,ce(u),u;a=ap(t),(l=st.get(l))&&P0(a,l),u=(n.ownerDocument||n).createElement("link"),ce(u);var s=u;return s._p=new Promise(function(h,m){s.onload=h,s.onerror=m}),be(u,"link",a),e.state.loading|=4,lo(u,t.precedence,n),e.instance=u;case"script":return u=Mu(t.src),(l=n.querySelector($r(u)))?(e.instance=l,ce(l),l):(a=t,(l=st.get(u))&&(a=Yn({},t),J0(a,l)),n=n.ownerDocument||n,l=n.createElement("script"),ce(l),be(l,"link",a),n.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(q(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(a=e.instance,e.state.loading|=4,lo(a,t.precedence,n));return e.instance}function lo(n,e,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,u=l,s=0;s<a.length;s++){var h=a[s];if(h.dataset.precedence===e)u=h;else if(u!==l)break}u?u.parentNode.insertBefore(n,u.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function P0(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function J0(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var uo=null;function Rm(n,e,t){if(uo===null){var a=new Map,l=uo=new Map;l.set(t,a)}else l=uo,a=l.get(t),a||(a=new Map,l.set(t,a));if(a.has(n))return a;for(a.set(n,null),t=t.getElementsByTagName(n),l=0;l<t.length;l++){var u=t[l];if(!(u[Lr]||u[ve]||n==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var s=u.getAttribute(e)||"";s=n+s;var h=a.get(s);h?h.push(u):a.set(s,[u])}}return a}function Xf(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function _E(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return n=e.disabled,typeof e.precedence=="string"&&n==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Mm(n,e){return n==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function lp(n){return!(n.type==="stylesheet"&&!(n.state.loading&3))}function up(n){return(n.width||100)*(n.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Nm(n,e){typeof e.decode=="function"&&(n.imgCount++,e.complete||(n.imgBytes+=up(e),n.suspenseyImages.push(e)),n=zE.bind(n),e.decode().then(n,n))}function OE(n,e,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var l=bu(a.href),u=e.querySelector(Xr(l));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=Mr.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=u,ce(u);return}u=e.ownerDocument||e,a=ap(a),(l=st.get(l))&&P0(a,l),u=u.createElement("link"),ce(u);var s=u;s._p=new Promise(function(h,m){s.onload=h,s.onerror=m}),be(u,"link",a),t.instance=u}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&!(t.state.loading&3)&&(n.count++,t=Mr.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var ro=0;function CE(n,e){return n.stylesheets&&n.count===0&&io(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var a=setTimeout(function(){if(n.stylesheets&&io(n,n.stylesheets),n.unsuspend){var u=n.unsuspend;n.unsuspend=null,u()}},6e4+e);0<n.imgBytes&&ro===0&&(ro=62500*V3());var l=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&io(n,n.stylesheets),n.unsuspend)){var u=n.unsuspend;n.unsuspend=null,u()}},(n.imgBytes>ro?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function rp(n){if(n.count===0&&(n.imgCount===0||!n.waitingForImages)){if(n.stylesheets)io(n,n.stylesheets);else if(n.unsuspend){var e=n.unsuspend;n.unsuspend=null,e()}}}function Mr(){this.count--,rp(this)}function zE(){this.imgCount--,rp(this)}var qo=null;function io(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,qo=new Map,e.forEach(xE,n),qo=null,Mr.call(n))}function xE(n,e){if(!(e.state.loading&4)){var t=qo.get(n);if(t)var a=t.get(null);else{t=new Map,qo.set(n,t);for(var l=n.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var s=l[u];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(t.set(s.dataset.precedence,s),a=s)}a&&t.set(null,a)}l=e.instance,s=l.getAttribute("data-precedence"),u=t.get(s)||a,u===a&&t.set(null,l),t.set(s,l),this.count++,a=Mr.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),u?u.parentNode.insertBefore(l,u.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(l,n.firstChild)),e.state.loading|=4}}var Eu={$$typeof:zt,Provider:null,Consumer:null,_currentValue:ul,_currentValue2:ul,_threadCount:0};function AE(n,e,t,a,l,u,s,h,m){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ac(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ac(0),this.hiddenUpdates=ac(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function ip(n,e,t,a,l,u,s,h,m,g,_,O){return n=new AE(n,e,t,s,m,g,_,O,h),e=1,u===!0&&(e|=24),u=He(3,null,null,e),n.current=u,u.stateNode=n,e=p0(),e.refCount++,n.pooledCache=e,e.refCount++,u.memoizedState={element:a,isDehydrated:t,cache:e},E0(u),n}function op(n){return n?(n=Pl,n):Pl}function sp(n,e,t,a,l,u){l=op(l),a.context===null?a.context=l:a.pendingContext=l,a=Oa(e),a.payload={element:t},u=u===void 0?null:u,u!==null&&(a.callback=u),t=Ca(n,a,e),t!==null&&(je(t,n,e),sr(t,n,e))}function Bm(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function F0(n,e){Bm(n,e),(n=n.alternate)&&Bm(n,e)}function cp(n){if(n.tag===13||n.tag===31){var e=Ol(n,67108864);e!==null&&je(e,n,67108864),F0(n,67108864)}}function Um(n){if(n.tag===13||n.tag===31){var e=Pe();e=u0(e);var t=Ol(n,e);t!==null&&je(t,n,e),F0(n,e)}}var Su=!0;function DE(n,e,t,a){var l=hn.T;hn.T=null;var u=Dn.p;try{Dn.p=2,W0(n,e,t,a)}finally{Dn.p=u,hn.T=l}}function RE(n,e,t,a){var l=hn.T;hn.T=null;var u=Dn.p;try{Dn.p=8,W0(n,e,t,a)}finally{Dn.p=u,hn.T=l}}function W0(n,e,t,a){if(Su){var l=$f(a);if(l===null)Ac(n,e,a,Yo,t),Hm(n,a);else if(NE(l,n,e,t,a))a.stopPropagation();else if(Hm(n,a),e&4&&-1<ME.indexOf(n)){for(;l!==null;){var u=zu(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var s=nl(u.pendingLanes);if(s!==0){var h=u;for(h.pendingLanes|=2,h.entangledLanes|=2;s;){var m=1<<31-ke(s);h.entanglements[1]|=m,s&=~m}Ut(u),!(An&6)&&(No=$e()+500,Zr(0))}}break;case 31:case 13:h=Ol(u,2),h!==null&&je(h,u,2),us(),F0(u,2)}if(u=$f(a),u===null&&Ac(n,e,a,Yo,t),u===l)break;l=u}l!==null&&a.stopPropagation()}else Ac(n,e,a,null,t)}}function $f(n){return n=o0(n),nh(n)}var Yo=null;function nh(n){if(Yo=null,n=al(n),n!==null){var e=Hr(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=yv(e),n!==null)return n;n=null}else if(t===31){if(n=pv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return Yo=n,null}function fp(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(V2()){case wv:return 2;case _v:return 8;case mo:case Z2:return 32;case Ov:return 268435456;default:return 32}default:return 32}}var If=!1,Da=null,Ra=null,Ma=null,Nr=new Map,Br=new Map,ya=[],ME="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Hm(n,e){switch(n){case"focusin":case"focusout":Da=null;break;case"dragenter":case"dragleave":Ra=null;break;case"mouseover":case"mouseout":Ma=null;break;case"pointerover":case"pointerout":Nr.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Br.delete(e.pointerId)}}function Ju(n,e,t,a,l,u){return n===null||n.nativeEvent!==u?(n={blockedOn:e,domEventName:t,eventSystemFlags:a,nativeEvent:u,targetContainers:[l]},e!==null&&(e=zu(e),e!==null&&cp(e)),n):(n.eventSystemFlags|=a,e=n.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),n)}function NE(n,e,t,a,l){switch(e){case"focusin":return Da=Ju(Da,n,e,t,a,l),!0;case"dragenter":return Ra=Ju(Ra,n,e,t,a,l),!0;case"mouseover":return Ma=Ju(Ma,n,e,t,a,l),!0;case"pointerover":var u=l.pointerId;return Nr.set(u,Ju(Nr.get(u)||null,n,e,t,a,l)),!0;case"gotpointercapture":return u=l.pointerId,Br.set(u,Ju(Br.get(u)||null,n,e,t,a,l)),!0}return!1}function hp(n){var e=al(n.target);if(e!==null){var t=Hr(e);if(t!==null){if(e=t.tag,e===13){if(e=yv(t),e!==null){n.blockedOn=e,sd(n.priority,function(){Um(t)});return}}else if(e===31){if(e=pv(t),e!==null){n.blockedOn=e,sd(n.priority,function(){Um(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function oo(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=$f(n.nativeEvent);if(t===null){t=n.nativeEvent;var a=new t.constructor(t.type,t);Pc=a,t.target.dispatchEvent(a),Pc=null}else return e=zu(t),e!==null&&cp(e),n.blockedOn=t,!1;e.shift()}return!0}function jm(n,e,t){oo(n)&&t.delete(e)}function BE(){If=!1,Da!==null&&oo(Da)&&(Da=null),Ra!==null&&oo(Ra)&&(Ra=null),Ma!==null&&oo(Ma)&&(Ma=null),Nr.forEach(jm),Br.forEach(jm)}function Yi(n,e){n.blockedOn===e&&(n.blockedOn=null,If||(If=!0,ue.unstable_scheduleCallback(ue.unstable_NormalPriority,BE)))}var Li=null;function qm(n){Li!==n&&(Li=n,ue.unstable_scheduleCallback(ue.unstable_NormalPriority,function(){Li===n&&(Li=null);for(var e=0;e<n.length;e+=3){var t=n[e],a=n[e+1],l=n[e+2];if(typeof a!="function"){if(nh(a||t)===null)continue;break}var u=zu(t);u!==null&&(n.splice(e,3),e-=3,df(u,{pending:!0,data:l,method:t.method,action:a},a,l))}}))}function Tu(n){function e(m){return Yi(m,n)}Da!==null&&Yi(Da,n),Ra!==null&&Yi(Ra,n),Ma!==null&&Yi(Ma,n),Nr.forEach(e),Br.forEach(e);for(var t=0;t<ya.length;t++){var a=ya[t];a.blockedOn===n&&(a.blockedOn=null)}for(;0<ya.length&&(t=ya[0],t.blockedOn===null);)hp(t),t.blockedOn===null&&ya.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var l=t[a],u=t[a+1],s=l[Ye]||null;if(typeof u=="function")s||qm(t);else if(s){var h=null;if(u&&u.hasAttribute("formAction")){if(l=u,s=u[Ye]||null)h=s.formAction;else if(nh(l)!==null)continue}else h=s.action;typeof h=="function"?t[a+1]=h:(t.splice(a,3),a-=3),qm(t)}}}function dp(){function n(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function eh(n){this._internalRoot=n}os.prototype.render=eh.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(q(409));var t=e.current,a=Pe();sp(t,a,n,e,null,null)};os.prototype.unmount=eh.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;sp(n.current,2,null,n,null,null),us(),e[Cu]=null}};function os(n){this._internalRoot=n}os.prototype.unstable_scheduleHydration=function(n){if(n){var e=Rv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<ya.length&&e!==0&&e<ya[t].priority;t++);ya.splice(t,0,n),t===0&&hp(n)}};var Ym=mv.version;if(Ym!=="19.3.1")throw Error(q(527,Ym,"19.3.1"));Dn.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(q(188)):(n=Object.keys(n).join(","),Error(q(268,n)));return n=N2(e),n=n!==null?gv(n):null,n=n===null?null:n.stateNode,n};var UE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:hn,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ki=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ki.isDisabled&&Ki.supportsFiber)try{jr=Ki.inject(UE),Ie=Ki}catch{}}Qo.createRoot=function(n,e){if(!vv(n))throw Error(q(299));var t=!1,a="",l=Iy,u=ky,s=Py;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=ip(n,1,!1,null,null,t,a,null,l,u,s,dp),n[Cu]=e.current,X0(n),new eh(e)};Qo.hydrateRoot=function(n,e,t){if(!vv(n))throw Error(q(299));var a=!1,l="",u=Iy,s=ky,h=Py,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(u=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(h=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),e=ip(n,1,!0,e,t??null,a,l,m,u,s,h,dp),e.context=op(null),t=e.current,a=Pe(),a=u0(a),l=Oa(a),l.callback=null,Ca(t,l,a),t=a,e.current.lanes=t,Yr(e,t),Ut(e),n[Cu]=e.current,X0(n),new os(e)};Qo.version="19.3.1";function mp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mp)}catch(n){console.error(n)}}mp(),ov.exports=Qo;var HE=ov.exports;const jE={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},qE="--accent",YE=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function LE(n){return typeof n=="string"&&YE.test(n.trim())}function KE(n,e){var a;const t="documentElement"in e?e.documentElement:e;LE(n.accentColor)&&t.style.setProperty(qE,n.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(n.name.en||n.name.zh)}const V=(n,e)=>({zh:n,en:e}),QE=[1,2,3],GE=["mainProduct","service","thirdParty"],VE=[2,3,4,5],ZE=[1,2,3,4,5],XE=[1,2,3,4,5],$E=["q1","q2","q3","q4","y2","y3","y4","y5"],Lm={mainProduct:V("主產品","Main product"),service:V("服務","Service"),thirdParty:V("第三方產品","Third-party product")},IE=[-.5,.5],kE=[0,.6],Ur=[0,1],PE=[0,1e6],vp=[0,1e6],Km=[0,1e8],JE=[0,1e5],FE=1,WE=10,nS=[1,50],eS=0,tS=.5,aS=.1,yp={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},pp={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},lS=["E","F","G","H"],uS=["I","J","K","L","M"],rS=["H","I","J","K","L"],iS=["H","I","J","K","L","M","N","O"],Qi={q1:V("第 1 年 Q1","Y1 Q1"),q2:V("第 1 年 Q2","Y1 Q2"),q3:V("第 1 年 Q3","Y1 Q3"),q4:V("第 1 年 Q4","Y1 Q4"),y2:V("第 2 年","Year 2"),y3:V("第 3 年","Year 3"),y4:V("第 4 年","Year 4"),y5:V("第 5 年","Year 5")},oS={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function sS(n){const e=oS[n.id];return e===void 0?n:{...n,anchor:e}}const cl=()=>({id:"range01",level:"error",message:V("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),cS=()=>({id:"priceChangeRange",level:"error",message:V("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),fS=()=>({id:"termInteger",level:"error",message:V("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),hS=n=>({id:"renewalVsPrice",level:"warning",message:V("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${tS} && plan[${JSON.stringify(n)}] > ${aS}`}),dS=n=>({id:"marginJump",level:"warning",message:V("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(n)}]) > 0.2`}),gr={source:"待補來源",asOf:"unverified"},mS=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...gr},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...gr},{segment:"消費硬體回購",range:[.15,.4],...gr}],vS=n=>{const e={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:e[n],range:[...t[n]],...gr}]},yS=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...gr}],wu=n=>V(`收入流 ${n}`,`Stream ${n}`),pS=(n,e)=>V(`收入流 ${n}：${Lm[e].zh}`,`Stream ${n}: ${Lm[e].en}`);function gS(n){return{id:`product.stream.${n}.name`,session:1,unit:"text",label:V(`${wu(n).zh}名稱`,`${wu(n).en} name`),question:V("這條收入流叫什麼名字？","What is this revenue stream called?"),why:V("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${n}`,leverage:"low",source:`T1!C${yp[n].name}`,repeat:"stream"}}function bS(n,e,t){const a=`product.stream.${n}.element.${e}`,l=pS(n,e),u={id:`${a}.price`,session:1,unit:"currency",label:V(`${l.zh}單價`,`${l.en} price`),question:V("一份合約賣多少錢？","What does one contract sell for?"),why:V("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:PE,leverage:"high",source:`T1!D${t}`,repeat:"element"},s=VE.map((O,b)=>({id:`${a}.priceChange.${O}`,session:1,unit:"percent",label:V(`${l.zh} 第 ${O} 年調價`,`${l.en} price change, year ${O}`),question:V(`第 ${O} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${O}, up or down?`),why:V("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:IE,...O===2?{benchmarks:yS()}:{},sanityRules:[cS()],leverage:"low",source:`T1!${lS[b]}${t}`,repeat:"year"})),h=ZE.map((O,b)=>{const T=`${a}.grossMargin.${O}`,B=O>1?`${a}.grossMargin.${O-1}`:void 0;return{id:T,session:1,unit:"percent",label:V(`${l.zh} 第 ${O} 年毛利率`,`${l.en} gross margin, year ${O}`),question:V(`第 ${O} 年，每賣 100 元能留下幾元毛利？`,`In year ${O}, of every 100 you sell, how much is gross profit?`),why:V("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:Ur,...O===1?{benchmarks:vS(e)}:{},sanityRules:B===void 0?[cl()]:[cl(),dS(B)],leverage:"high",source:`T1!${uS[b]}${t}`,repeat:"year"}}),m=(O,b,T,B,L,$)=>({id:`${a}.${O}`,session:1,unit:"percent",label:V(`${l.zh} ${T}`,`${l.en} ${B}`),question:L,why:$,affects:["revenue","grossProfit"],default:0,validRange:Ur,sanityRules:[cl()],leverage:"medium",source:`T1!${b}${t}`,repeat:"element"}),g={id:`${a}.contractTerm`,session:1,unit:"months",label:V(`${l.zh} 合約期`,`${l.en} contract term`),question:V("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:V("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:FE,validRange:[1,60],sanityRules:[fS()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function _(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",V("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),V("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",V("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),V("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",V("門市賣你的產品，抽多少比例？","What share does a store take?"),V("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[u,...s,...h,g,..._()]}function ES(n,e){return{id:`product.stream.${n}.renewalRate`,session:1,unit:"percent",label:V(`${wu(n).zh} 回購率`,`${wu(n).en} renewal rate`),question:V("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:V("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:eS,validRange:Ur,benchmarks:mS(),sanityRules:[cl(),hS(`product.stream.${n}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${e}`,repeat:"stream"}}function SS(n){return{id:`product.stream.${n}.churnRate`,session:1,unit:"percent",label:V(`${wu(n).zh} 流失率`,`${wu(n).en} churn rate`),question:V("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:V("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:kE,sanityRules:[cl()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function TS(n){const e=yp[n];return[gS(n),...GE.flatMap(t=>bS(n,t,e.elements[t])),ES(n,e.elements.mainProduct),SS(n)]}function wS(){const n={id:"product.capex.method",session:1,unit:"enum",label:V("資本支出算法","Capex method"),question:V("資本支出要系統算，還是你自己填？","Should the system work out capex, or do you enter it?"),why:V("選 N：系統用營收百分比算，但不會低於下面的地板值。選 Y：你自己填每年的金額。","Choose N: the system uses a percent of revenue and never goes below the floor below. Choose Y: you type each year yourself."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},e={id:"product.capex.floor",session:1,unit:"currency",label:V("資本支出最低金額","Capex floor"),question:V("不管有沒有賺錢，一年至少要花多少資本支出？","However much you earn, what is the least you will spend on capex in a year?"),why:V("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Km,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:V("資本支出佔營收比例","Capex share of revenue"),question:V("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:V("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:Ur,sanityRules:[cl()],leverage:"low",source:"T1!F36"},a=XE.map((l,u)=>({id:`product.capex.manual.${l}`,session:1,unit:"currency",label:V(`第 ${l} 年資本支出（自己填）`,`Capex you enter, year ${l}`),question:V(`第 ${l} 年你打算花多少資本支出？`,`How much capex do you plan to spend in year ${l}?`),why:V("只有上面的算法選成 Y 時，才會用到這個數字。","This number is used only when the method above is set to Y."),affects:["cashflow","valuation"],default:0,validRange:Km,leverage:"low",source:`T1!${rS[u]}37`,repeat:"year"}));return[n,e,t,...a]}function _S(n,e,t){const a=pp[n],l=`product.${n}.role.${e}`,u=V(`${a.zh}角色 ${e}`,`${a.en} role ${e}`),s={id:`${l}.name`,session:1,unit:"text",label:V(`${u.zh}名稱`,`${u.en} name`),question:V("這個職位叫什麼名字？","What is this role called?"),why:V("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:e===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},h={id:`${l}.salary`,session:1,unit:"currencyPerMonth",label:V(`${u.zh}月薪`,`${u.en} monthly salary`),question:V("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:V("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:vp,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${l}.pctOfRevenue`,session:1,unit:"percent",label:V(`${u.zh}薪資佔營收比例`,`${u.en} salary share of revenue`),question:V("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:V("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Ur,sanityRules:[cl()],leverage:"low",source:`T1!F${t}`,repeat:"role"},g={id:`${l}.manualFlag`,session:1,unit:"enum",label:V(`${u.zh}人數自己填`,`${u.en} manual headcount`),question:V("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:V("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:e===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},_=$E.map((O,b)=>({id:`${l}.headcount.${O}`,session:1,unit:"count",label:V(`${u.zh}人數（${Qi[O].zh}）`,`${u.en} headcount (${Qi[O].en})`),question:V(`${Qi[O].zh}這一期的起始人數是多少？`,`How many people do you start ${Qi[O].en} with?`),why:V("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:JE,leverage:"low",source:`T1!${iS[b]}${t}`,repeat:"period"}));return[s,h,m,g,..._]}function Qm(n){const e=pp[n],t=[{id:`product.${n}.managementSalary`,session:1,unit:"currencyPerMonth",label:V(`${e.zh}主管月薪`,`${e.en} manager monthly salary`),question:V("主管每一個月要付多少錢？","What does a manager cost per month?"),why:V("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:vp,leverage:"low",source:`T1!D${e.managementRow}`},{id:`product.${n}.spanOfControl`,session:1,unit:"ratio",label:V(`${e.zh}管理幅度`,`${e.en} ${e.en.toLowerCase()} span of control`),question:V("一個主管最多帶多少人？","How many people can one manager lead?"),why:V("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:WE,validRange:nS,leverage:"low",source:`T1!E${e.managementRow}`}],a=Array.from({length:e.roleCount},(l,u)=>_S(n,u+1,e.roleFirstRow+u)).flat();return[...t,...a]}const OS=[...QE.flatMap(TS),...wS(),...Qm("dev"),...Qm("support")].map(sS),th=["q1","q2","q3","q4","y2","y3","y4","y5"],CS={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},gp={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},ah={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},lh={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},zS={1:0,2:25,3:50},Ot={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},xS={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function AS(n,e){const t=e==="y2"?"q1":`y${Number(e.slice(1))-1}`,a=`plan['gtm.stream.${n}.direct.local.salesHC.${e}']`,l=`plan['gtm.stream.${n}.direct.local.salesHC.${t}']`,u=`plan['gtm.stream.${n}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${l} > 0 && ${a} > 3 * ${l} && ${u} === value`}}const DS={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},uh=[0,1e4],RS=[0,1e3],bp=[0,1e6],MS=[0,1e5],Gm=[0,1e8],NS=[1,100],BS=[0,1],US=10,HS=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],jS=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:HS},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],qS="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function YS(){const n=[];for(const e of[1,2,3])for(const t of jS)for(const a of th){const l=t.id==="direct.local.unitsPerHC",u=[Ot];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&u.push(xS),l&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&u.push(AS(e,a)),n.push({id:`gtm.stream.${e}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${ah[a]}）`,en:`${t.labelEn} (${lh[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?uh:RS,benchmarks:t.benchmarks,sanityRules:u,leverage:t.leverage,source:`T2!${CS[a]}${t.row+zS[e]}`,repeat:qS})}return n}const LS=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],Ep="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function KS(n){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:Ep}}function QS(){const n=[];for(const e of LS){const t=KS();n.push({...t,id:`gtm.salesStaffing.${e.market}.${e.role}.salary`,unit:"currencyPerMonth",label:{zh:`${e.roleZh}月薪`,en:`${e.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:bp,sanityRules:[Ot],source:`T2!D${e.row}`}),e.spanRow!==void 0&&n.push({...t,id:`gtm.salesStaffing.${e.market}.${e.role}.spanOfControl`,unit:"ratio",label:{zh:`${e.roleZh}的管理幅度`,en:`${e.roleEn} span of control`},question:{zh:`一位${e.roleZh}帶幾個人？`,en:`How many people does one ${e.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:US,validRange:NS,sanityRules:[Ot],source:`T2!E${e.spanRow}`}),n.push({...t,id:`gtm.salesStaffing.${e.market}.${e.role}.manualFlag`,unit:"enum",label:{zh:`${e.roleZh}人數編列方式`,en:`${e.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:e.flagWhyZh,en:e.flagWhyEn},default:e.flagDefault,enumValues:["N","Y"],source:`T2!F${e.row}`});for(const a of th)n.push({...t,id:`gtm.salesStaffing.${e.market}.${e.role}.headcount.${a}`,unit:"count",label:{zh:`${e.roleZh}人數（${ah[a]}）`,en:`${e.roleEn} headcount (${lh[a]})`},question:{zh:`這段時間，${e.roleZh}有幾個人？`,en:`In this period, how many ${e.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:uh,sanityRules:[Ot],source:`T2!${gp[a]}${e.row}`,repeat:Ep})}return n}const GS=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],VS={1:"K",2:"L",3:"M",4:"N",5:"O"};function ZS(){const n=[];for(const e of GS){n.push({session:2,id:`gtm.marketing.staff.${e.role}.salary`,unit:"currencyPerMonth",label:{zh:`${e.roleZh}月薪`,en:`${e.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:bp,sanityRules:[Ot],source:`T2!D${e.row}`});for(const t of th)n.push({session:2,id:`gtm.marketing.staff.${e.role}.headcount.${t}`,unit:"count",label:{zh:`${e.roleZh}人數（${ah[t]}）`,en:`${e.roleEn} headcount (${lh[t]})`},question:{zh:`這段時間，${e.roleZh}有幾個人？`,en:`In this period, how many ${e.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:uh,sanityRules:[Ot],source:`T2!${gp[t]}${e.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}n.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),n.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Gm,sanityRules:[Ot],source:"T2!E111"}),n.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:BS,sanityRules:[Ot,DS],source:"T2!F111"});for(const e of[1,2,3,4,5])n.push({session:2,id:`gtm.marketing.budget.manual.${e}`,unit:"currency",label:{zh:`第 ${e} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${e} (manual, per year)`},question:{zh:`第 ${e} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${e}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Gm,sanityRules:[Ot],source:`T2!${VS[e]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return n.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:MS,sanityRules:[Ot],source:"T2!D117"}),n}const XS=[...YS(),...QS(),...ZS()],_u=[0,1],El=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),$S="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",IS=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:$S}),kS=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:_u,sanityRules:[El()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:_u,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[El(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],PS=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],JS=PS.map(n=>({id:`finance.discountRate.${n.key}`,session:3,unit:"percent",label:{zh:n.zh,en:n.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:n.default,validRange:_u,...n.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[El(),IS()],leverage:"high",source:`T3!${n.cell}`})),Sp=[1,2,3,4,5],Tp=["D","E","F","G","H"],FS=Sp.map((n,e)=>({id:`finance.badDebtPct.${n}`,session:3,unit:"percent",label:{zh:`第 ${n} 年呆帳率`,en:`Year ${n} bad debt`},question:{zh:`第 ${n} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${n}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:_u,sanityRules:[El()],leverage:"low",source:`T3!${Tp[e]}18`,repeat:"y=1..5"})),WS=Sp.map((n,e)=>({id:`finance.gnaPct.${n}`,session:3,unit:"percent",label:{zh:`第 ${n} 年管理費用佔營收比`,en:`Year ${n} G&A as % of revenue`},question:{zh:`第 ${n} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${n}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:_u,sanityRules:[El(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${Tp[e]}19`,repeat:"y=1..5"})),n5=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:_u,sanityRules:[El()],leverage:"high",source:"T3!D13"},...JS,...FS,...WS],rh=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],e5=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],ss=[];rh.forEach((n,e)=>{const{row:t,title:a}=n,l=e+1;ss.push({id:`hq.role.${l}.name`,session:3,unit:"text",label:{zh:`總部職位 ${l} 名稱`,en:`HQ role ${l} name`},question:{zh:`總部第 ${l} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${l} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});rh.forEach(({row:n},e)=>{const t=e+1;ss.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${n}`,repeat:"i=1..7"})});rh.forEach(({row:n},e)=>{const t=e+1;e5.forEach(a=>{ss.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${n}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const t5=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[El()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],a5=[...kS,...n5,...ss,...t5],wp=[...OS,...XS,...a5];function l5(n){return wp.filter(e=>e.session===n)}var _p={exports:{}};(function(n,e){(function(t,a){n.exports=a()})(Jh,function(){var t=function(r,i){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,c){o.__proto__=c}||function(o,c){for(var f in c)Object.prototype.hasOwnProperty.call(c,f)&&(o[f]=c[f])},t(r,i)};function a(r,i){if(typeof i!="function"&&i!==null)throw new TypeError("Class extends value "+String(i)+" is not a constructor or null");t(r,i);function o(){this.constructor=r}r.prototype=i===null?Object.create(i):(o.prototype=i.prototype,new o)}var l=function(){return l=Object.assign||function(i){for(var o,c=1,f=arguments.length;c<f;c++){o=arguments[c];for(var d in o)Object.prototype.hasOwnProperty.call(o,d)&&(i[d]=o[d])}return i},l.apply(this,arguments)};function u(r,i,o){for(var c=0,f=i.length,d;c<f;c++)(d||!(c in i))&&(d||(d=Array.prototype.slice.call(i,0,c)),d[c]=i[c]);return r.concat(d||Array.prototype.slice.call(i))}typeof SuppressedError=="function"&&SuppressedError;var s=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:Jh,h=Object.keys,m=Array.isArray;typeof Promise<"u"&&!s.Promise&&(s.Promise=Promise);function g(r,i){return typeof i!="object"||h(i).forEach(function(o){r[o]=i[o]}),r}var _=Object.getPrototypeOf,O={}.hasOwnProperty;function b(r,i){return O.call(r,i)}function T(r,i){typeof i=="function"&&(i=i(_(r))),(typeof Reflect>"u"?h:Reflect.ownKeys)(i).forEach(function(o){L(r,o,i[o])})}var B=Object.defineProperty;function L(r,i,o,c){B(r,i,g(o&&b(o,"get")&&typeof o.get=="function"?{get:o.get,set:o.set,configurable:!0}:{value:o,configurable:!0,writable:!0},c))}function $(r){return{from:function(i){return r.prototype=Object.create(i.prototype),L(r.prototype,"constructor",r),{extend:T.bind(null,r.prototype)}}}}var w=Object.getOwnPropertyDescriptor;function E(r,i){var o=w(r,i),c;return o||(c=_(r))&&E(c,i)}var C=[].slice;function N(r,i,o){return C.call(r,i,o)}function X(r,i){return i(r)}function cn(r){if(!r)throw new Error("Assertion Failed")}function F(r){s.setImmediate?setImmediate(r):setTimeout(r,0)}function nn(r,i){return r.reduce(function(o,c,f){var d=i(c,f);return d&&(o[d[0]]=d[1]),o},{})}function Cn(r,i){if(typeof i=="string"&&b(r,i))return r[i];if(!i)return r;if(typeof i!="string"){for(var o=[],c=0,f=i.length;c<f;++c){var d=Cn(r,i[c]);o.push(d)}return o}var v=i.indexOf(".");if(v!==-1){var y=r[i.substr(0,v)];return y==null?void 0:Cn(y,i.substr(v+1))}}function on(r,i,o){if(!(!r||i===void 0)&&!("isFrozen"in Object&&Object.isFrozen(r)))if(typeof i!="string"&&"length"in i){cn(typeof o!="string"&&"length"in o);for(var c=0,f=i.length;c<f;++c)on(r,i[c],o[c])}else{var d=i.indexOf(".");if(d!==-1){var v=i.substr(0,d),y=i.substr(d+1);if(y==="")o===void 0?m(r)&&!isNaN(parseInt(v))?r.splice(v,1):delete r[v]:r[v]=o;else{var p=r[v];if(!p||!b(r,v)){if(o===void 0)return;p=r[v]={}}on(p,y,o)}}else o===void 0?m(r)&&!isNaN(parseInt(i))?r.splice(i,1):delete r[i]:r[i]=o}}function he(r,i){typeof i=="string"?on(r,i,void 0):"length"in i&&[].map.call(i,function(o){on(r,o,void 0)})}function Me(r){var i={};for(var o in r)b(r,o)&&(i[o]=r[o]);return i}var gt=[].concat;function La(r){return gt.apply([],r)}var ea="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(La([8,16,32,64].map(function(r){return["Int","Uint","Float"].map(function(i){return i+r+"Array"})}))).filter(function(r){return s[r]}),J=new Set(ea.map(function(r){return s[r]}));function vn(r){var i={};for(var o in r)if(b(r,o)){var c=r[o];i[o]=!c||typeof c!="object"||J.has(c.constructor)?c:vn(c)}return i}var mn=null;function wn(r){mn=new WeakMap;var i=Zn(r);return mn=null,i}function Zn(r){if(!r||typeof r!="object")return r;var i=mn.get(r);if(i)return i;if(m(r)){i=[],mn.set(r,i);for(var o=0,c=r.length;o<c;++o)i.push(Zn(r[o]))}else if(J.has(r.constructor))i=r;else{var f=_(r);i=f===Object.prototype?{}:Object.create(f),mn.set(r,i);for(var d in r)b(r,d)&&(i[d]=Zn(r[d]))}return i}var ta={}.toString;function pn(r){return ta.call(r).slice(8,-1)}var Mn=typeof Symbol<"u"?Symbol.iterator:"@@iterator",Oe=typeof Mn=="symbol"?function(r){var i;return r!=null&&(i=r[Mn])&&i.apply(r)}:function(){return null};function re(r,i){var o=r.indexOf(i);return o>=0&&r.splice(o,1),o>=0}var bt={};function Le(r){var i,o,c,f;if(arguments.length===1){if(m(r))return r.slice();if(this===bt&&typeof r=="string")return[r];if(f=Oe(r)){for(o=[];c=f.next(),!c.done;)o.push(c.value);return o}if(r==null)return[r];if(i=r.length,typeof i=="number"){for(o=new Array(i);i--;)o[i]=r[i];return o}return[r]}for(i=arguments.length,o=new Array(i);i--;)o[i]=arguments[i];return o}var zl=typeof Symbol<"u"?function(r){return r[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},fs=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],oh=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],hs=fs.concat(oh),Mp={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function xl(r,i){this.name=r,this.message=i}$(xl).from(Error).extend({toString:function(){return this.name+": "+this.message}});function sh(r,i){return r+". Errors: "+Object.keys(i).map(function(o){return i[o].toString()}).filter(function(o,c,f){return f.indexOf(o)===c}).join(`
`)}function Ir(r,i,o,c){this.failures=i,this.failedKeys=c,this.successCount=o,this.message=sh(r,i)}$(Ir).from(xl);function Al(r,i){this.name="BulkError",this.failures=Object.keys(i).map(function(o){return i[o]}),this.failuresByPos=i,this.message=sh(r,this.failures)}$(Al).from(xl);var ds=hs.reduce(function(r,i){return r[i]=i+"Error",r},{}),Np=xl,sn=hs.reduce(function(r,i){var o=i+"Error";function c(f,d){this.name=o,f?typeof f=="string"?(this.message="".concat(f).concat(d?`
 `+d:""),this.inner=d||null):typeof f=="object"&&(this.message="".concat(f.name," ").concat(f.message),this.inner=f):(this.message=Mp[i]||o,this.inner=null)}return $(c).from(Np),r[i]=c,r},{});sn.Syntax=SyntaxError,sn.Type=TypeError,sn.Range=RangeError;var ch=oh.reduce(function(r,i){return r[i+"Error"]=sn[i],r},{});function Bp(r,i){if(!r||r instanceof xl||r instanceof TypeError||r instanceof SyntaxError||!r.name||!ch[r.name])return r;var o=new ch[r.name](i||r.message,r);return"stack"in r&&L(o,"stack",{get:function(){return this.inner.stack}}),o}var kr=hs.reduce(function(r,i){return["Syntax","Type","Range"].indexOf(i)===-1&&(r[i+"Error"]=sn[i]),r},{});kr.ModifyError=Ir,kr.DexieError=xl,kr.BulkError=Al;function Hn(){}function Nu(r){return r}function Up(r,i){return r==null||r===Nu?i:function(o){return i(r(o))}}function Ka(r,i){return function(){r.apply(this,arguments),i.apply(this,arguments)}}function Hp(r,i){return r===Hn?i:function(){var o=r.apply(this,arguments);o!==void 0&&(arguments[0]=o);var c=this.onsuccess,f=this.onerror;this.onsuccess=null,this.onerror=null;var d=i.apply(this,arguments);return c&&(this.onsuccess=this.onsuccess?Ka(c,this.onsuccess):c),f&&(this.onerror=this.onerror?Ka(f,this.onerror):f),d!==void 0?d:o}}function jp(r,i){return r===Hn?i:function(){r.apply(this,arguments);var o=this.onsuccess,c=this.onerror;this.onsuccess=this.onerror=null,i.apply(this,arguments),o&&(this.onsuccess=this.onsuccess?Ka(o,this.onsuccess):o),c&&(this.onerror=this.onerror?Ka(c,this.onerror):c)}}function qp(r,i){return r===Hn?i:function(){var o=r.apply(this,arguments),c=arguments[0];g(c,o);var f=this.onsuccess,d=this.onerror;this.onsuccess=null,this.onerror=null;var v=i.apply(this,arguments);return f&&(this.onsuccess=this.onsuccess?Ka(f,this.onsuccess):f),d&&(this.onerror=this.onerror?Ka(d,this.onerror):d),o===void 0?v===void 0?void 0:v:g(o,v)}}function Yp(r,i){return r===Hn?i:function(){return i.apply(this,arguments)===!1?!1:r.apply(this,arguments)}}function ms(r,i){return r===Hn?i:function(){var o=r.apply(this,arguments);if(o&&typeof o.then=="function"){for(var c=this,f=arguments.length,d=new Array(f);f--;)d[f]=arguments[f];return o.then(function(){return i.apply(c,d)})}return i.apply(this,arguments)}}var Et=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function fh(r,i){Et=r}var Bu={},hh=100,vs=typeof Promise>"u"?[]:function(){var r=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[r,_(r),r];var i=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[i,_(i),r]}(),dh=vs[0],mh=vs[1],Lp=vs[2],Kp=mh&&mh.then,Qa=dh&&dh.constructor,ys=!!Lp;function Qp(){queueMicrotask(Vp)}var Uu=function(r,i){Hu.push([r,i]),Pr&&(Qp(),Pr=!1)},ps=!0,Pr=!0,Ga=[],Jr=[],gs=Nu,Ht={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:Hn,pgp:!1,env:{},finalize:Hn},ln=Ht,Hu=[],Va=0,Fr=[];function P(r){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var i=this._PSD=ln;if(typeof r!="function"){if(r!==Bu)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Es(this,this._value);return}this._state=null,this._value=null,++i.ref,yh(this,r)}var bs={get:function(){var r=ln,i=ti;function o(c,f){var d=this,v=!r.global&&(r!==ln||i!==ti),y=v&&!la(),p=new P(function(S,z){Ss(d,new vh(bh(c,r,v,y),bh(f,r,v,y),S,z,r))});return this._consoleTask&&(p._consoleTask=this._consoleTask),p}return o.prototype=Bu,o},set:function(r){L(this,"then",r&&r.prototype===Bu?bs:{get:function(){return r},set:bs.set})}};T(P.prototype,{then:bs,_then:function(r,i){Ss(this,new vh(null,null,r,i,ln))},catch:function(r){if(arguments.length===1)return this.then(null,r);var i=arguments[0],o=arguments[1];return typeof i=="function"?this.then(null,function(c){return c instanceof i?o(c):Wr(c)}):this.then(null,function(c){return c&&c.name===i?o(c):Wr(c)})},finally:function(r){return this.then(function(i){return P.resolve(r()).then(function(){return i})},function(i){return P.resolve(r()).then(function(){return Wr(i)})})},timeout:function(r,i){var o=this;return r<1/0?new P(function(c,f){var d=setTimeout(function(){return f(new sn.Timeout(i))},r);o.then(c,f).finally(clearTimeout.bind(null,d))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&L(P.prototype,Symbol.toStringTag,"Dexie.Promise"),Ht.env=gh();function vh(r,i,o,c,f){this.onFulfilled=typeof r=="function"?r:null,this.onRejected=typeof i=="function"?i:null,this.resolve=o,this.reject=c,this.psd=f}T(P,{all:function(){var r=Le.apply(null,arguments).map(ai);return new P(function(i,o){r.length===0&&i([]);var c=r.length;r.forEach(function(f,d){return P.resolve(f).then(function(v){r[d]=v,--c||i(r)},o)})})},resolve:function(r){if(r instanceof P)return r;if(r&&typeof r.then=="function")return new P(function(o,c){r.then(o,c)});var i=new P(Bu,!0,r);return i},reject:Wr,race:function(){var r=Le.apply(null,arguments).map(ai);return new P(function(i,o){r.map(function(c){return P.resolve(c).then(i,o)})})},PSD:{get:function(){return ln},set:function(r){return ln=r}},totalEchoes:{get:function(){return ti}},newPSD:aa,usePSD:Za,scheduler:{get:function(){return Uu},set:function(r){Uu=r}},rejectionMapper:{get:function(){return gs},set:function(r){gs=r}},follow:function(r,i){return new P(function(o,c){return aa(function(f,d){var v=ln;v.unhandleds=[],v.onunhandled=d,v.finalize=Ka(function(){var y=this;Zp(function(){y.unhandleds.length===0?f():d(y.unhandleds[0])})},v.finalize),r()},i,o,c)})}}),Qa&&(Qa.allSettled&&L(P,"allSettled",function(){var r=Le.apply(null,arguments).map(ai);return new P(function(i){r.length===0&&i([]);var o=r.length,c=new Array(o);r.forEach(function(f,d){return P.resolve(f).then(function(v){return c[d]={status:"fulfilled",value:v}},function(v){return c[d]={status:"rejected",reason:v}}).then(function(){return--o||i(c)})})})}),Qa.any&&typeof AggregateError<"u"&&L(P,"any",function(){var r=Le.apply(null,arguments).map(ai);return new P(function(i,o){r.length===0&&o(new AggregateError([]));var c=r.length,f=new Array(c);r.forEach(function(d,v){return P.resolve(d).then(function(y){return i(y)},function(y){f[v]=y,--c||o(new AggregateError(f))})})})}),Qa.withResolvers&&(P.withResolvers=Qa.withResolvers));function yh(r,i){try{i(function(o){if(r._state===null){if(o===r)throw new TypeError("A promise cannot be resolved with itself.");var c=r._lib&&Dl();o&&typeof o.then=="function"?yh(r,function(f,d){o instanceof P?o._then(f,d):o.then(f,d)}):(r._state=!0,r._value=o,ph(r)),c&&Rl()}},Es.bind(null,r))}catch(o){Es(r,o)}}function Es(r,i){if(Jr.push(i),r._state===null){var o=r._lib&&Dl();i=gs(i),r._state=!1,r._value=i,Xp(r),ph(r),o&&Rl()}}function ph(r){var i=r._listeners;r._listeners=[];for(var o=0,c=i.length;o<c;++o)Ss(r,i[o]);var f=r._PSD;--f.ref||f.finalize(),Va===0&&(++Va,Uu(function(){--Va===0&&Ts()},[]))}function Ss(r,i){if(r._state===null){r._listeners.push(i);return}var o=r._state?i.onFulfilled:i.onRejected;if(o===null)return(r._state?i.resolve:i.reject)(r._value);++i.psd.ref,++Va,Uu(Gp,[o,r,i])}function Gp(r,i,o){try{var c,f=i._value;!i._state&&Jr.length&&(Jr=[]),c=Et&&i._consoleTask?i._consoleTask.run(function(){return r(f)}):r(f),!i._state&&Jr.indexOf(f)===-1&&$p(i),o.resolve(c)}catch(d){o.reject(d)}finally{--Va===0&&Ts(),--o.psd.ref||o.psd.finalize()}}function Vp(){Za(Ht,function(){Dl()&&Rl()})}function Dl(){var r=ps;return ps=!1,Pr=!1,r}function Rl(){var r,i,o;do for(;Hu.length>0;)for(r=Hu,Hu=[],o=r.length,i=0;i<o;++i){var c=r[i];c[0].apply(null,c[1])}while(Hu.length>0);ps=!0,Pr=!0}function Ts(){var r=Ga;Ga=[],r.forEach(function(c){c._PSD.onunhandled.call(null,c._value,c)});for(var i=Fr.slice(0),o=i.length;o;)i[--o]()}function Zp(r){function i(){r(),Fr.splice(Fr.indexOf(i),1)}Fr.push(i),++Va,Uu(function(){--Va===0&&Ts()},[])}function Xp(r){Ga.some(function(i){return i._value===r._value})||Ga.push(r)}function $p(r){for(var i=Ga.length;i;)if(Ga[--i]._value===r._value){Ga.splice(i,1);return}}function Wr(r){return new P(Bu,!1,r)}function Xn(r,i){var o=ln;return function(){var c=Dl(),f=ln;try{return ua(o,!0),r.apply(this,arguments)}catch(d){i&&i(d)}finally{ua(f,!1),c&&Rl()}}}var ie={awaits:0,echoes:0,id:0},Ip=0,ni=[],ei=0,ti=0,kp=0;function aa(r,i,o,c){var f=ln,d=Object.create(f);d.parent=f,d.ref=0,d.global=!1,d.id=++kp,Ht.env,d.env=ys?{Promise:P,PromiseProp:{value:P,configurable:!0,writable:!0},all:P.all,race:P.race,allSettled:P.allSettled,any:P.any,resolve:P.resolve,reject:P.reject}:{},i&&g(d,i),++f.ref,d.finalize=function(){--this.parent.ref||this.parent.finalize()};var v=Za(d,r,o,c);return d.ref===0&&d.finalize(),v}function Ml(){return ie.id||(ie.id=++Ip),++ie.awaits,ie.echoes+=hh,ie.id}function la(){return ie.awaits?(--ie.awaits===0&&(ie.id=0),ie.echoes=ie.awaits*hh,!0):!1}(""+Kp).indexOf("[native code]")===-1&&(Ml=la=Hn);function ai(r){return ie.echoes&&r&&r.constructor===Qa?(Ml(),r.then(function(i){return la(),i},function(i){return la(),Jn(i)})):r}function Pp(r){++ti,(!ie.echoes||--ie.echoes===0)&&(ie.echoes=ie.awaits=ie.id=0),ni.push(ln),ua(r,!0)}function Jp(){var r=ni[ni.length-1];ni.pop(),ua(r,!1)}function ua(r,i){var o=ln;if((i?ie.echoes&&(!ei++||r!==ln):ei&&(!--ei||r!==ln))&&queueMicrotask(i?Pp.bind(null,r):Jp),r!==ln&&(ln=r,o===Ht&&(Ht.env=gh()),ys)){var c=Ht.env.Promise,f=r.env;(o.global||r.global)&&(Object.defineProperty(s,"Promise",f.PromiseProp),c.all=f.all,c.race=f.race,c.resolve=f.resolve,c.reject=f.reject,f.allSettled&&(c.allSettled=f.allSettled),f.any&&(c.any=f.any))}}function gh(){var r=s.Promise;return ys?{Promise:r,PromiseProp:Object.getOwnPropertyDescriptor(s,"Promise"),all:r.all,race:r.race,allSettled:r.allSettled,any:r.any,resolve:r.resolve,reject:r.reject}:{}}function Za(r,i,o,c,f){var d=ln;try{return ua(r,!0),i(o,c,f)}finally{ua(d,!1)}}function bh(r,i,o,c){return typeof r!="function"?r:function(){var f=ln;o&&Ml(),ua(i,!0);try{return r.apply(this,arguments)}finally{ua(f,!1),c&&queueMicrotask(la)}}}function ws(r){Promise===Qa&&ie.echoes===0?ei===0?r():enqueueNativeMicroTask(r):setTimeout(r,0)}var Jn=P.reject;function _s(r,i,o,c){if(!r.idbdb||!r._state.openComplete&&!ln.letThrough&&!r._vip){if(r._state.openComplete)return Jn(new sn.DatabaseClosed(r._state.dbOpenError));if(!r._state.isBeingOpened){if(!r._state.autoOpen)return Jn(new sn.DatabaseClosed);r.open().catch(Hn)}return r._state.dbReadyPromise.then(function(){return _s(r,i,o,c)})}else{var f=r._createTransaction(i,o,r._dbSchema);try{f.create(),r._state.PR1398_maxLoop=3}catch(d){return d.name===ds.InvalidState&&r.isOpen()&&--r._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),r.close({disableAutoOpen:!1}),r.open().then(function(){return _s(r,i,o,c)})):Jn(d)}return f._promise(i,function(d,v){return aa(function(){return ln.trans=f,c(d,v,f)})}).then(function(d){if(i==="readwrite")try{f.idbtrans.commit()}catch{}return i==="readonly"?d:f._completion.then(function(){return d})})}}var Eh="4.4.7",Xa="￿",Os=-1/0,jt="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",Sh="String expected.",Th=1e3,li="__dbnames",Cs="readonly",zs="readwrite";function $a(r,i){return r?i?function(){return r.apply(this,arguments)&&i.apply(this,arguments)}:r:i}var wh={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function ui(r){return typeof r=="string"&&!/\./.test(r)?function(i){return i[r]===void 0&&r in i&&(i=wn(i),delete i[r]),i}:function(i){return i}}function _h(){throw sn.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function zn(r,i){try{var o=Oh(r),c=Oh(i);if(o!==c)return o==="Array"?1:c==="Array"?-1:o==="binary"?1:c==="binary"?-1:o==="string"?1:c==="string"?-1:o==="Date"?1:c!=="Date"?NaN:-1;switch(o){case"number":case"Date":case"string":return r>i?1:r<i?-1:0;case"binary":return Wp(Ch(r),Ch(i));case"Array":return Fp(r,i)}}catch{}return NaN}function Fp(r,i){for(var o=r.length,c=i.length,f=o<c?o:c,d=0;d<f;++d){var v=zn(r[d],i[d]);if(v!==0)return v}return o===c?0:o<c?-1:1}function Wp(r,i){for(var o=r.length,c=i.length,f=o<c?o:c,d=0;d<f;++d)if(r[d]!==i[d])return r[d]<i[d]?-1:1;return o===c?0:o<c?-1:1}function Oh(r){var i=typeof r;if(i!=="object")return i;if(ArrayBuffer.isView(r))return"binary";var o=pn(r);return o==="ArrayBuffer"?"binary":o}function Ch(r){return r instanceof Uint8Array?r:ArrayBuffer.isView(r)?new Uint8Array(r.buffer,r.byteOffset,r.byteLength):new Uint8Array(r)}function ri(r,i,o){var c=r.schema.yProps;return c?(i&&o.numFailures>0&&(i=i.filter(function(f,d){return!o.failures[d]})),Promise.all(c.map(function(f){var d=f.updatesTable;return i?r.db.table(d).where("k").anyOf(i).delete():r.db.table(d).clear()})).then(function(){return o})):o}var ju=function(){function r(i){this["@@propmod"]=i}return r.prototype.execute=function(i){var o,c=this["@@propmod"];if(c.add!==void 0){var f=c.add;if(m(f))return u(u([],m(i)?i:[],!0),f).sort();if(typeof f=="number")return(Number(i)||0)+f;if(typeof f=="bigint")try{return BigInt(i)+f}catch{return BigInt(0)+f}throw new TypeError("Invalid term ".concat(f))}if(c.remove!==void 0){var d=c.remove;if(m(d))return m(i)?i.filter(function(y){return!d.includes(y)}).sort():[];if(typeof d=="number")return Number(i)-d;if(typeof d=="bigint")try{return BigInt(i)-d}catch{return BigInt(0)-d}throw new TypeError("Invalid subtrahend ".concat(d))}var v=(o=c.replacePrefix)===null||o===void 0?void 0:o[0];return v&&typeof i=="string"&&i.startsWith(v)?c.replacePrefix[1]+i.substring(v.length):i},r}();function zh(r,i){for(var o=h(i),c=o.length,f=!1,d=0;d<c;++d){var v=o[d],y=i[v],p=Cn(r,v);y instanceof ju?(on(r,v,y.execute(p)),f=!0):p!==y&&(on(r,v,y),f=!0)}return f}var xh=function(){function r(){}return r.prototype._trans=function(i,o,c){var f=this._tx||ln.trans,d=this.name,v=Et&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(i==="readonly"?"read":"write"," ").concat(this.name));function y(z,R,M){if(!M.schema[d])throw new sn.NotFound("Table "+d+" not part of transaction");return o(M.idbtrans,M)}var p=Dl();try{var S=f&&f.db._novip===this.db._novip?f===ln.trans?f._promise(i,y,c):aa(function(){return f._promise(i,y,c)},{trans:f,transless:ln.transless||ln}):_s(this.db,i,[this.name],y);return v&&(S._consoleTask=v,S=S.catch(function(z){return console.trace(z),Jn(z)})),S}finally{p&&Rl()}},r.prototype.get=function(i,o){var c=this;return i&&i.constructor===Object?this.where(i).first(o):i==null?Jn(new sn.Type("Invalid argument to Table.get()")):this._trans("readonly",function(f){return c.core.get({trans:f,key:i}).then(function(d){return c.hook.reading.fire(d)})}).then(o)},r.prototype.where=function(i){if(typeof i=="string")return new this.db.WhereClause(this,i);if(m(i))return new this.db.WhereClause(this,"[".concat(i.join("+"),"]"));var o=h(i);if(o.length===1)return this.where(o[0]).equals(i[o[0]]);var c=this.schema.indexes.concat(this.schema.primKey).filter(function(z){if(z.compound&&o.every(function(M){return z.keyPath.indexOf(M)>=0})){for(var R=0;R<o.length;++R)if(o.indexOf(z.keyPath[R])===-1)return!1;return!0}return!1}).sort(function(z,R){return z.keyPath.length-R.keyPath.length})[0];if(c&&this.db._maxKey!==Xa){var f=c.keyPath.slice(0,o.length);return this.where(f).equals(f.map(function(z){return i[z]}))}!c&&Et&&console.warn("The query ".concat(JSON.stringify(i)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(o.join("+"),"]"));var d=this.schema.idxByName;function v(z,R){return zn(z,R)===0}var y=o.reduce(function(z,R){var M=z[0],K=z[1],x=d[R],D=i[R];return[M||x,M||!x?$a(K,x&&x.multi?function(H){var U=Cn(H,R);return m(U)&&U.some(function(G){return v(D,G)})}:function(H){return v(D,Cn(H,R))}):K]},[null,null]),p=y[0],S=y[1];return p?this.where(p.name).equals(i[p.keyPath]).filter(S):c?this.filter(S):this.where(o).equals("")},r.prototype.filter=function(i){return this.toCollection().and(i)},r.prototype.count=function(i){return this.toCollection().count(i)},r.prototype.offset=function(i){return this.toCollection().offset(i)},r.prototype.limit=function(i){return this.toCollection().limit(i)},r.prototype.each=function(i){return this.toCollection().each(i)},r.prototype.toArray=function(i){return this.toCollection().toArray(i)},r.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},r.prototype.orderBy=function(i){return new this.db.Collection(new this.db.WhereClause(this,m(i)?"[".concat(i.join("+"),"]"):i))},r.prototype.reverse=function(){return this.toCollection().reverse()},r.prototype.mapToClass=function(i){var o=this,c=o.db,f=o.name;this.schema.mappedClass=i,i.prototype instanceof _h&&(i=function(p){a(S,p);function S(){return p!==null&&p.apply(this,arguments)||this}return Object.defineProperty(S.prototype,"db",{get:function(){return c},enumerable:!1,configurable:!0}),S.prototype.table=function(){return f},S}(i));for(var d=new Set,v=i.prototype;v;v=_(v))Object.getOwnPropertyNames(v).forEach(function(p){return d.add(p)});var y=function(p){if(!p)return p;var S=Object.create(i.prototype);for(var z in p)if(!d.has(z))try{S[z]=p[z]}catch{}return S};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=y,this.hook("reading",y),i},r.prototype.defineClass=function(){function i(o){g(this,o)}return this.mapToClass(i)},r.prototype.add=function(i,o){var c=this,f=this.schema.primKey,d=f.auto,v=f.keyPath,y=i;return v&&d&&(y=ui(v)(i)),this._trans("readwrite",function(p){return c.core.mutate({trans:p,type:"add",keys:o!=null?[o]:null,values:[y]})}).then(function(p){return p.numFailures?P.reject(p.failures[0]):p.lastResult}).then(function(p){if(v)try{on(i,v,p)}catch{}return p})},r.prototype.upsert=function(i,o){var c=this,f=this.schema.primKey.keyPath;return this._trans("readwrite",function(d){return c.core.get({trans:d,key:i}).then(function(v){var y=v??{};return zh(y,o),f&&on(y,f,i),c.core.mutate({trans:d,type:"put",values:[y],keys:[i],upsert:!0,updates:{keys:[i],changeSpecs:[o]}}).then(function(p){return p.numFailures?P.reject(p.failures[0]):!!v})})})},r.prototype.update=function(i,o){if(typeof i=="object"&&!m(i)){var c=Cn(i,this.schema.primKey.keyPath);return c===void 0?Jn(new sn.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(c).modify(o)}else return this.where(":id").equals(i).modify(o)},r.prototype.put=function(i,o){var c=this,f=this.schema.primKey,d=f.auto,v=f.keyPath,y=i;return v&&d&&(y=ui(v)(i)),this._trans("readwrite",function(p){return c.core.mutate({trans:p,type:"put",values:[y],keys:o!=null?[o]:null})}).then(function(p){return p.numFailures?P.reject(p.failures[0]):p.lastResult}).then(function(p){if(v)try{on(i,v,p)}catch{}return p})},r.prototype.delete=function(i){var o=this;return this._trans("readwrite",function(c){return o.core.mutate({trans:c,type:"delete",keys:[i]}).then(function(f){return ri(o,[i],f)}).then(function(f){return f.numFailures?P.reject(f.failures[0]):void 0})})},r.prototype.clear=function(){var i=this;return this._trans("readwrite",function(o){return i.core.mutate({trans:o,type:"deleteRange",range:wh}).then(function(c){return ri(i,null,c)})}).then(function(o){return o.numFailures?P.reject(o.failures[0]):void 0})},r.prototype.bulkGet=function(i){var o=this;return this._trans("readonly",function(c){return o.core.getMany({keys:i,trans:c}).then(function(f){return f.map(function(d){return o.hook.reading.fire(d)})})})},r.prototype.bulkAdd=function(i,o,c){var f=this,d=Array.isArray(o)?o:void 0;c=c||(d?void 0:o);var v=c?c.allKeys:void 0;return this._trans("readwrite",function(y){var p=f.schema.primKey,S=p.auto,z=p.keyPath;if(z&&d)throw new sn.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(d&&d.length!==i.length)throw new sn.InvalidArgument("Arguments objects and keys must have the same length");var R=i.length,M=z&&S?i.map(ui(z)):i;return f.core.mutate({trans:y,type:"add",keys:d,values:M,wantResults:v}).then(function(K){var x=K.numFailures,D=K.results,H=K.lastResult,U=K.failures,G=v?D:H;if(x===0)return G;throw new Al("".concat(f.name,".bulkAdd(): ").concat(x," of ").concat(R," operations failed"),U)})})},r.prototype.bulkPut=function(i,o,c){var f=this,d=Array.isArray(o)?o:void 0;c=c||(d?void 0:o);var v=c?c.allKeys:void 0;return this._trans("readwrite",function(y){var p=f.schema.primKey,S=p.auto,z=p.keyPath;if(z&&d)throw new sn.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(d&&d.length!==i.length)throw new sn.InvalidArgument("Arguments objects and keys must have the same length");var R=i.length,M=z&&S?i.map(ui(z)):i;return f.core.mutate({trans:y,type:"put",keys:d,values:M,wantResults:v}).then(function(K){var x=K.numFailures,D=K.results,H=K.lastResult,U=K.failures,G=v?D:H;if(x===0)return G;throw new Al("".concat(f.name,".bulkPut(): ").concat(x," of ").concat(R," operations failed"),U)})})},r.prototype.bulkUpdate=function(i){var o=this,c=i.map(function(v){return v.key}),f=i.map(function(v){return v.changes}),d=[];return this._trans("readwrite",function(v){var y=o.core;return y.getMany({trans:v,keys:c,cache:"clone"}).then(function(p){var S=y.schema.primaryKey,z=S.outbound,R=S.extractKey,M=[],K=[];i.forEach(function(D,H){var U=D.key,G=D.changes,Q=p[H];if(Q){for(var j=0,Y=Object.keys(G);j<Y.length;j++){var k=Y[j];on(Q,k,G[k])}if(!z&&zn(R(Q),U)!==0)throw new sn.Constraint("Cannot update primary key in bulkUpdate()");d.push(H),M.push(U),K.push(Q)}});var x=M.length;return y.mutate({trans:v,type:"put",keys:M,values:K,updates:{keys:c,changeSpecs:f}}).then(function(D){var H=D.numFailures,U=D.failures;if(H===0)return x;for(var G=0,Q=Object.keys(U);G<Q.length;G++){var j=Q[G],Y=d[Number(j)];if(Y!=null){var k=U[j];delete U[j],U[Y]=k}}throw new Al("".concat(o.name,".bulkUpdate(): ").concat(H," of ").concat(x," operations failed"),U)})})})},r.prototype.bulkDelete=function(i){var o=this,c=i.length;return this._trans("readwrite",function(f){return o.core.mutate({trans:f,type:"delete",keys:i}).then(function(d){return ri(o,i,d)})}).then(function(f){var d=f.numFailures,v=f.lastResult,y=f.failures;if(d===0)return v;throw new Al("".concat(o.name,".bulkDelete(): ").concat(d," of ").concat(c," operations failed"),y)})},r}();function qu(r){var i={},o=function(y,p){if(p){for(var S=arguments.length,z=new Array(S-1);--S;)z[S-1]=arguments[S];return i[y].subscribe.apply(null,z),r}else if(typeof y=="string")return i[y]};o.addEventType=d;for(var c=1,f=arguments.length;c<f;++c)d(arguments[c]);return o;function d(y,p,S){if(typeof y=="object")return v(y);p||(p=Yp),S||(S=Hn);var z={subscribers:[],fire:S,subscribe:function(R){z.subscribers.indexOf(R)===-1&&(z.subscribers.push(R),z.fire=p(z.fire,R))},unsubscribe:function(R){z.subscribers=z.subscribers.filter(function(M){return M!==R}),z.fire=z.subscribers.reduce(p,S)}};return i[y]=o[y]=z,z}function v(y){h(y).forEach(function(p){var S=y[p];if(m(S))d(p,y[p][0],y[p][1]);else if(S==="asap")var z=d(p,Nu,function(){for(var M=arguments.length,K=new Array(M);M--;)K[M]=arguments[M];z.subscribers.forEach(function(x){F(function(){x.apply(null,K)})})});else throw new sn.InvalidArgument("Invalid event config")})}}function Yu(r,i){return $(i).from({prototype:r}),i}function ng(r){return Yu(xh.prototype,function(o,c,f){this.db=r,this._tx=f,this.name=o,this.schema=c,this.hook=r._allTables[o]?r._allTables[o].hook:qu(null,{creating:[Hp,Hn],reading:[Up,Nu],updating:[qp,Hn],deleting:[jp,Hn]})})}function Nl(r,i){return!(r.filter||r.algorithm||r.or)&&(i?r.justLimit:!r.replayFilter)}function xs(r,i){r.filter=$a(r.filter,i)}function As(r,i,o){var c=r.replayFilter;r.replayFilter=c?function(){return $a(c(),i())}:i,r.justLimit=o&&!c}function eg(r,i){r.isMatch=$a(r.isMatch,i)}function ii(r,i){if(r.isPrimKey)return i.primaryKey;var o=i.getIndexByKeyPath(r.index);if(!o)throw new sn.Schema("KeyPath "+r.index+" on object store "+i.name+" is not indexed");return o}function Ah(r,i,o){var c=ii(r,i.schema);return i.openCursor({trans:o,values:!r.keysOnly,reverse:r.dir==="prev",unique:!!r.unique,query:{index:c,range:r.range}})}function oi(r,i,o,c){var f=r.replayFilter?$a(r.filter,r.replayFilter()):r.filter;if(r.or){var d={},v=function(y,p,S){if(!f||f(p,S,function(M){return p.stop(M)},function(M){return p.fail(M)})){var z=p.primaryKey,R=""+z;R==="[object ArrayBuffer]"&&(R=""+new Uint8Array(z)),b(d,R)||(d[R]=!0,i(y,p,S))}};return Promise.all([r.or._iterate(v,o),Dh(Ah(r,c,o),r.algorithm,v,!r.keysOnly&&r.valueMapper)])}else return Dh(Ah(r,c,o),$a(r.algorithm,f),i,!r.keysOnly&&r.valueMapper)}function Dh(r,i,o,c){var f=c?function(v,y,p){return o(c(v),y,p)}:o,d=Xn(f);return r.then(function(v){if(v)return v.start(function(){var y=function(){return v.continue()};(!i||i(v,function(p){return y=p},function(p){v.stop(p),y=Hn},function(p){v.fail(p),y=Hn}))&&d(v.value,v,function(p){return y=p}),y()})})}var tg=function(){function r(){}return r.prototype._read=function(i,o){var c=this._ctx;return c.error?c.table._trans(null,Jn.bind(null,c.error)):c.table._trans("readonly",i).then(o)},r.prototype._write=function(i){var o=this._ctx;return o.error?o.table._trans(null,Jn.bind(null,o.error)):o.table._trans("readwrite",i,"locked")},r.prototype._addAlgorithm=function(i){var o=this._ctx;o.algorithm=$a(o.algorithm,i)},r.prototype._iterate=function(i,o){return oi(this._ctx,i,o,this._ctx.table.core)},r.prototype.clone=function(i){var o=Object.create(this.constructor.prototype),c=Object.create(this._ctx);return i&&g(c,i),o._ctx=c,o},r.prototype.raw=function(){return this._ctx.valueMapper=null,this},r.prototype.each=function(i){var o=this._ctx;return this._read(function(c){return oi(o,i,c,o.table.core)})},r.prototype.count=function(i){var o=this;return this._read(function(c){var f=o._ctx,d=f.table.core;if(Nl(f,!0))return d.count({trans:c,query:{index:ii(f,d.schema),range:f.range}}).then(function(y){return Math.min(y,f.limit)});var v=0;return oi(f,function(){return++v,!1},c,d).then(function(){return v})}).then(i)},r.prototype.sortBy=function(i,o){var c=i.split(".").reverse(),f=c[0],d=c.length-1;function v(S,z){return z?v(S[c[z]],z-1):S[f]}var y=this._ctx.dir==="next"?1:-1;function p(S,z){var R=v(S,d),M=v(z,d);return zn(R,M)*y}return this.toArray(function(S){return S.slice().sort(p)}).then(o)},r.prototype.toArray=function(i){var o=this;return this._read(function(c){var f=o._ctx;if(Nl(f,!0)&&f.limit>0){var d=f.valueMapper,v=ii(f,f.table.core.schema);return f.table.core.query({trans:c,limit:f.limit,values:!0,direction:f.dir==="prev"?"prev":void 0,query:{index:v,range:f.range}}).then(function(p){var S=p.result;return d?S.map(d):S})}else{var y=[];return oi(f,function(p){return y.push(p)},c,f.table.core).then(function(){return y})}},i)},r.prototype.offset=function(i){var o=this._ctx;return i<=0?this:(o.offset+=i,Nl(o)?As(o,function(){var c=i;return function(f,d){return c===0?!0:c===1?(--c,!1):(d(function(){f.advance(c),c=0}),!1)}}):As(o,function(){var c=i;return function(){return--c<0}}),this)},r.prototype.limit=function(i){return this._ctx.limit=Math.min(this._ctx.limit,i),As(this._ctx,function(){var o=i;return function(c,f,d){return--o<=0&&f(d),o>=0}},!0),this},r.prototype.until=function(i,o){return xs(this._ctx,function(c,f,d){return i(c.value)?(f(d),o):!0}),this},r.prototype.first=function(i){return this.limit(1).toArray(function(o){return o[0]}).then(i)},r.prototype.last=function(i){return this.reverse().first(i)},r.prototype.filter=function(i){return xs(this._ctx,function(o){return i(o.value)}),eg(this._ctx,i),this},r.prototype.and=function(i){return this.filter(i)},r.prototype.or=function(i){return new this.db.WhereClause(this._ctx.table,i,this)},r.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},r.prototype.desc=function(){return this.reverse()},r.prototype.eachKey=function(i){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(c,f){i(f.key,f)})},r.prototype.eachUniqueKey=function(i){return this._ctx.unique="unique",this.eachKey(i)},r.prototype.eachPrimaryKey=function(i){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(c,f){i(f.primaryKey,f)})},r.prototype.keys=function(i){var o=this._ctx;o.keysOnly=!o.isMatch;var c=[];return this.each(function(f,d){c.push(d.key)}).then(function(){return c}).then(i)},r.prototype.primaryKeys=function(i){var o=this._ctx;if(Nl(o,!0)&&o.limit>0)return this._read(function(f){var d=ii(o,o.table.core.schema);return o.table.core.query({trans:f,values:!1,limit:o.limit,direction:o.dir==="prev"?"prev":void 0,query:{index:d,range:o.range}})}).then(function(f){var d=f.result;return d}).then(i);o.keysOnly=!o.isMatch;var c=[];return this.each(function(f,d){c.push(d.primaryKey)}).then(function(){return c}).then(i)},r.prototype.uniqueKeys=function(i){return this._ctx.unique="unique",this.keys(i)},r.prototype.firstKey=function(i){return this.limit(1).keys(function(o){return o[0]}).then(i)},r.prototype.lastKey=function(i){return this.reverse().firstKey(i)},r.prototype.distinct=function(){var i=this._ctx,o=i.index&&i.table.schema.idxByName[i.index];if(!o||!o.multi)return this;var c={};return xs(this._ctx,function(f){var d=f.primaryKey.toString(),v=b(c,d);return c[d]=!0,!v}),this},r.prototype.modify=function(i){var o=this,c=this._ctx;return this._write(function(f){var d;typeof i=="function"?d=i:d=function(U){return zh(U,i)};var v=c.table.core,y=v.schema.primaryKey,p=y.outbound,S=y.extractKey,z=200,R=o.db._options.modifyChunkSize;R&&(typeof R=="object"?z=R[v.name]||R["*"]||200:z=R);var M=[],K=0,x=[],D=function(U,G){var Q=G.failures,j=G.numFailures;K+=U-j;for(var Y=0,k=h(Q);Y<k.length;Y++){var Z=k[Y];M.push(Q[Z])}},H=i===Rh;return o.clone().primaryKeys().then(function(U){var G=Nl(c)&&c.limit===1/0&&(typeof i!="function"||H)&&{index:c.index,range:c.range},Q=function(j){var Y=Math.min(z,U.length-j),k=U.slice(j,j+Y);return(H?Promise.resolve([]):v.getMany({trans:f,keys:k,cache:"immutable"})).then(function(Z){var I=[],tn=[],_n=p?[]:null,un=H?k:[];if(!H)for(var an=0;an<Y;++an){var fn=Z[an],dn={value:wn(fn),primKey:U[j+an]};d.call(dn,dn.value,dn)!==!1&&(dn.value==null?un.push(U[j+an]):!p&&zn(S(fn),S(dn.value))!==0?(un.push(U[j+an]),I.push(dn.value)):(tn.push(dn.value),p&&_n.push(U[j+an])))}return Promise.resolve(I.length>0&&v.mutate({trans:f,type:"add",values:I}).then(function(Ln){for(var rn in Ln.failures)un.splice(parseInt(rn),1);D(I.length,Ln)})).then(function(){return(tn.length>0||G&&typeof i=="object")&&v.mutate({trans:f,type:"put",keys:_n,values:tn,criteria:G,changeSpec:typeof i!="function"&&i,isAdditionalChunk:j>0}).then(function(Ln){return D(tn.length,Ln)})}).then(function(){return(un.length>0||G&&H)&&v.mutate({trans:f,type:"delete",keys:un,criteria:G,isAdditionalChunk:j>0}).then(function(Ln){return ri(c.table,un,Ln)}).then(function(Ln){return D(un.length,Ln)})}).then(function(){return U.length>j+Y&&Q(j+z)})})};return Q(0).then(function(){if(M.length>0)throw new Ir("Error modifying one or more objects",M,K,x);return U.length})})})},r.prototype.delete=function(){var i=this._ctx,o=i.range;return Nl(i)&&!i.table.schema.yProps&&(i.isPrimKey||o.type===3)?this._write(function(c){var f=i.table.core.schema.primaryKey,d=o;return i.table.core.count({trans:c,query:{index:f,range:d}}).then(function(v){return i.table.core.mutate({trans:c,type:"deleteRange",range:d}).then(function(y){var p=y.failures,S=y.numFailures;if(S)throw new Ir("Could not delete some values",Object.keys(p).map(function(z){return p[z]}),v-S);return v-S})})}):this.modify(Rh)},r}(),Rh=function(r,i){return i.value=null};function ag(r){return Yu(tg.prototype,function(o,c){this.db=r;var f=wh,d=null;if(c)try{f=c()}catch(S){d=S}var v=o._ctx,y=v.table,p=y.hook.reading.fire;this._ctx={table:y,index:v.index,isPrimKey:!v.index||y.schema.primKey.keyPath&&v.index===y.schema.primKey.name,range:f,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:d,or:v.or,valueMapper:p!==Nu?p:null}})}function lg(r,i){return r<i?-1:r===i?0:1}function ug(r,i){return r>i?-1:r===i?0:1}function Ke(r,i,o){var c=r instanceof Nh?new r.Collection(r):r;return c._ctx.error=o?new o(i):new TypeError(i),c}function Bl(r){var i=new r.Collection(r,function(){return Mh("")});return i._addAlgorithm(function(){return!1}),i}function rg(r){return r==="next"?function(i){return i.toUpperCase()}:function(i){return i.toLowerCase()}}function ig(r){return r==="next"?function(i){return i.toLowerCase()}:function(i){return i.toUpperCase()}}function og(r,i,o,c,f,d){for(var v=Math.min(r.length,c.length),y=-1,p=0;p<v;++p){var S=i[p];if(S!==c[p])return f(r[p],o[p])<0?r.substr(0,p)+o[p]+o.substr(p+1):f(r[p],c[p])<0?r.substr(0,p)+c[p]+o.substr(p+1):y>=0?r.substr(0,y)+i[y]+o.substr(y+1):null;f(r[p],S)<0&&(y=p)}return v<c.length&&d==="next"?r+o.substr(r.length):v<r.length&&d==="prev"?r.substr(0,o.length):y<0?null:r.substr(0,y)+c[y]+o.substr(y+1)}function si(r,i,o,c){var f,d,v,y,p,S,z,R=o.length;if(!o.every(function(D){return typeof D=="string"}))return Ke(r,Sh);function M(D){f=rg(D),d=ig(D),v=D==="next"?lg:ug;var H=o.map(function(U){return{lower:d(U),upper:f(U)}}).sort(function(U,G){return v(U.lower,G.lower)});y=H.map(function(U){return U.upper}),p=H.map(function(U){return U.lower}),S=D,z=D==="next"?"":c}M("next");var K=new r.Collection(r,function(){return ra(y[0],p[R-1]+c)});K._ondirectionchange=function(D){M(D)};var x=0;return K._addAlgorithm(function(D,H,U){var G=D.key;if(typeof G!="string")return!1;var Q=d(G);if(i(Q,p,x))return!0;for(var j=null,Y=x;Y<R;++Y){var k=og(G,Q,y[Y],p[Y],v,S);k===null&&j===null?x=Y+1:(j===null||v(j,k)>0)&&(j=k)}return H(j!==null?function(){D.continue(j+z)}:U),!1}),K}function ra(r,i,o,c){return{type:2,lower:r,upper:i,lowerOpen:o,upperOpen:c}}function Mh(r){return{type:1,lower:r,upper:r}}var Nh=function(){function r(){}return Object.defineProperty(r.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),r.prototype.between=function(i,o,c,f){c=c!==!1,f=f===!0;try{return this._cmp(i,o)>0||this._cmp(i,o)===0&&(c||f)&&!(c&&f)?Bl(this):new this.Collection(this,function(){return ra(i,o,!c,!f)})}catch{return Ke(this,jt)}},r.prototype.equals=function(i){return i==null?Ke(this,jt):new this.Collection(this,function(){return Mh(i)})},r.prototype.above=function(i){return i==null?Ke(this,jt):new this.Collection(this,function(){return ra(i,void 0,!0)})},r.prototype.aboveOrEqual=function(i){return i==null?Ke(this,jt):new this.Collection(this,function(){return ra(i,void 0,!1)})},r.prototype.below=function(i){return i==null?Ke(this,jt):new this.Collection(this,function(){return ra(void 0,i,!1,!0)})},r.prototype.belowOrEqual=function(i){return i==null?Ke(this,jt):new this.Collection(this,function(){return ra(void 0,i)})},r.prototype.startsWith=function(i){return typeof i!="string"?Ke(this,Sh):this.between(i,i+Xa,!0,!0)},r.prototype.startsWithIgnoreCase=function(i){return i===""?this.startsWith(i):si(this,function(o,c){return o.indexOf(c[0])===0},[i],Xa)},r.prototype.equalsIgnoreCase=function(i){return si(this,function(o,c){return o===c[0]},[i],"")},r.prototype.anyOfIgnoreCase=function(){var i=Le.apply(bt,arguments);return i.length===0?Bl(this):si(this,function(o,c){return c.indexOf(o)!==-1},i,"")},r.prototype.startsWithAnyOfIgnoreCase=function(){var i=Le.apply(bt,arguments);return i.length===0?Bl(this):si(this,function(o,c){return c.some(function(f){return o.indexOf(f)===0})},i,Xa)},r.prototype.anyOf=function(){var i=this,o=Le.apply(bt,arguments),c=this._cmp;try{o.sort(c)}catch{return Ke(this,jt)}if(o.length===0)return Bl(this);var f=new this.Collection(this,function(){return ra(o[0],o[o.length-1])});f._ondirectionchange=function(v){c=v==="next"?i._ascending:i._descending,o.sort(c)};var d=0;return f._addAlgorithm(function(v,y,p){for(var S=v.key;c(S,o[d])>0;)if(++d,d===o.length)return y(p),!1;return c(S,o[d])===0?!0:(y(function(){v.continue(o[d])}),!1)}),f},r.prototype.notEqual=function(i){return this.inAnyRange([[Os,i],[i,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},r.prototype.noneOf=function(){var i=Le.apply(bt,arguments);if(i.length===0)return new this.Collection(this);try{i.sort(this._ascending)}catch{return Ke(this,jt)}var o=i.reduce(function(c,f){return c?c.concat([[c[c.length-1][1],f]]):[[Os,f]]},null);return o.push([i[i.length-1],this.db._maxKey]),this.inAnyRange(o,{includeLowers:!1,includeUppers:!1})},r.prototype.inAnyRange=function(i,o){var c=this,f=this._cmp,d=this._ascending,v=this._descending,y=this._min,p=this._max;if(i.length===0)return Bl(this);if(!i.every(function(Y){return Y[0]!==void 0&&Y[1]!==void 0&&d(Y[0],Y[1])<=0}))return Ke(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",sn.InvalidArgument);var S=!o||o.includeLowers!==!1,z=o&&o.includeUppers===!0;function R(Y,k){for(var Z=0,I=Y.length;Z<I;++Z){var tn=Y[Z];if(f(k[0],tn[1])<0&&f(k[1],tn[0])>0){tn[0]=y(tn[0],k[0]),tn[1]=p(tn[1],k[1]);break}}return Z===I&&Y.push(k),Y}var M=d;function K(Y,k){return M(Y[0],k[0])}var x;try{x=i.reduce(R,[]),x.sort(K)}catch{return Ke(this,jt)}var D=0,H=z?function(Y){return d(Y,x[D][1])>0}:function(Y){return d(Y,x[D][1])>=0},U=S?function(Y){return v(Y,x[D][0])>0}:function(Y){return v(Y,x[D][0])>=0};function G(Y){return!H(Y)&&!U(Y)}var Q=H,j=new this.Collection(this,function(){return ra(x[0][0],x[x.length-1][1],!S,!z)});return j._ondirectionchange=function(Y){Y==="next"?(Q=H,M=d):(Q=U,M=v),x.sort(K)},j._addAlgorithm(function(Y,k,Z){for(var I=Y.key;Q(I);)if(++D,D===x.length)return k(Z),!1;return G(I)?!0:(c._cmp(I,x[D][1])===0||c._cmp(I,x[D][0])===0||k(function(){M===d?Y.continue(x[D][0]):Y.continue(x[D][1])}),!1)}),j},r.prototype.startsWithAnyOf=function(){var i=Le.apply(bt,arguments);return i.every(function(o){return typeof o=="string"})?i.length===0?Bl(this):this.inAnyRange(i.map(function(o){return[o,o+Xa]})):Ke(this,"startsWithAnyOf() only works with strings")},r}();function sg(r){return Yu(Nh.prototype,function(o,c,f){if(this.db=r,this._ctx={table:o,index:c===":id"?null:c,or:f},this._cmp=this._ascending=zn,this._descending=function(d,v){return zn(v,d)},this._max=function(d,v){return zn(d,v)>0?d:v},this._min=function(d,v){return zn(d,v)<0?d:v},this._IDBKeyRange=r._deps.IDBKeyRange,!this._IDBKeyRange)throw new sn.MissingAPI})}function ct(r){return Xn(function(i){return Lu(i),r(i.target.error),!1})}function Lu(r){r.stopPropagation&&r.stopPropagation(),r.preventDefault&&r.preventDefault()}var ci="storagemutated",Ds="x-storagemutated-1",ia=qu(null,ci),cg=function(){function r(){}return r.prototype._lock=function(){return cn(!ln.global),++this._reculock,this._reculock===1&&!ln.global&&(ln.lockOwnerFor=this),this},r.prototype._unlock=function(){if(cn(!ln.global),--this._reculock===0)for(ln.global||(ln.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var i=this._blockedFuncs.shift();try{Za(i[1],i[0])}catch{}}return this},r.prototype._locked=function(){return this._reculock&&ln.lockOwnerFor!==this},r.prototype.create=function(i){var o=this;if(!this.mode)return this;var c=this.db.idbdb,f=this.db._state.dbOpenError;if(cn(!this.idbtrans),!i&&!c)switch(f&&f.name){case"DatabaseClosedError":throw new sn.DatabaseClosed(f);case"MissingAPIError":throw new sn.MissingAPI(f.message,f);default:throw new sn.OpenFailed(f)}if(!this.active)throw new sn.TransactionInactive;return cn(this._completion._state===null),i=this.idbtrans=i||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):c.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),i.onerror=Xn(function(d){Lu(d),o._reject(i.error)}),i.onabort=Xn(function(d){Lu(d),o.active&&o._reject(new sn.Abort(i.error)),o.active=!1,o.on("abort").fire(d)}),i.oncomplete=Xn(function(){o.active=!1,o._resolve(),"mutatedParts"in i&&ia.storagemutated.fire(i.mutatedParts)}),this},r.prototype._promise=function(i,o,c){var f=this;if(i==="readwrite"&&this.mode!=="readwrite")return Jn(new sn.ReadOnly("Transaction is readonly"));if(!this.active)return Jn(new sn.TransactionInactive);if(this._locked())return new P(function(v,y){f._blockedFuncs.push([function(){f._promise(i,o,c).then(v,y)},ln])});if(c)return aa(function(){var v=new P(function(y,p){f._lock();var S=o(y,p,f);S&&S.then&&S.then(y,p)});return v.finally(function(){return f._unlock()}),v._lib=!0,v});var d=new P(function(v,y){var p=o(v,y,f);p&&p.then&&p.then(v,y)});return d._lib=!0,d},r.prototype._root=function(){return this.parent?this.parent._root():this},r.prototype.waitFor=function(i){var o=this._root(),c=P.resolve(i);if(o._waitingFor)o._waitingFor=o._waitingFor.then(function(){return c});else{o._waitingFor=c,o._waitingQueue=[];var f=o.idbtrans.objectStore(o.storeNames[0]);(function v(){for(++o._spinCount;o._waitingQueue.length;)o._waitingQueue.shift()();o._waitingFor&&(f.get(-1/0).onsuccess=v)})()}var d=o._waitingFor;return new P(function(v,y){c.then(function(p){return o._waitingQueue.push(Xn(v.bind(null,p)))},function(p){return o._waitingQueue.push(Xn(y.bind(null,p)))}).finally(function(){o._waitingFor===d&&(o._waitingFor=null)})})},r.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new sn.Abort))},r.prototype.table=function(i){var o=this._memoizedTables||(this._memoizedTables={});if(b(o,i))return o[i];var c=this.schema[i];if(!c)throw new sn.NotFound("Table "+i+" not part of transaction");var f=new this.db.Table(i,c,this);return f.core=this.db.core.table(i),o[i]=f,f},r}();function fg(r){return Yu(cg.prototype,function(o,c,f,d,v){var y=this;o!=="readonly"&&c.forEach(function(p){var S,z=(S=f[p])===null||S===void 0?void 0:S.yProps;z&&(c=c.concat(z.map(function(R){return R.updatesTable})))}),this.db=r,this.mode=o,this.storeNames=c,this.schema=f,this.chromeTransactionDurability=d,this.idbtrans=null,this.on=qu(this,"complete","error","abort"),this.parent=v||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new P(function(p,S){y._resolve=p,y._reject=S}),this._completion.then(function(){y.active=!1,y.on.complete.fire()},function(p){var S=y.active;return y.active=!1,y.on.error.fire(p),y.parent?y.parent._reject(p):S&&y.idbtrans&&y.idbtrans.abort(),Jn(p)})})}function Rs(r,i,o,c,f,d,v,y){return{name:r,keyPath:i,unique:o,multi:c,auto:f,compound:d,src:(o&&!v?"&":"")+(c?"*":"")+(f?"++":"")+Bh(i),type:y}}function Bh(r){return typeof r=="string"?r:r?"["+[].join.call(r,"+")+"]":""}function Ms(r,i,o){return{name:r,primKey:i,indexes:o,mappedClass:null,idxByName:nn(o,function(c){return[c.name,c]})}}function hg(r){return r.length===1?r[0]:r}var Ku=function(r){try{return r.only([[]]),Ku=function(){return[[]]},[[]]}catch{return Ku=function(){return Xa},Xa}};function Ns(r){return r==null?function(){}:typeof r=="string"?dg(r):function(i){return Cn(i,r)}}function dg(r){var i=r.split(".");return i.length===1?function(o){return o[r]}:function(o){return Cn(o,r)}}function Uh(r){return[].slice.call(r)}var mg=0;function Qu(r){return r==null?":id":typeof r=="string"?r:"[".concat(r.join("+"),"]")}function vg(r,i,o){function c(M,K){var x=Uh(M.objectStoreNames),D=x.length>0?K.objectStore(x[0]):{};return{schema:{name:M.name,tables:x.map(function(H){return K.objectStore(H)}).map(function(H){var U=H.keyPath,G=H.autoIncrement,Q=m(U),j=U==null,Y={},k={name:H.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:j,compound:Q,keyPath:U,autoIncrement:G,unique:!0,extractKey:Ns(U)},indexes:Uh(H.indexNames).map(function(Z){return H.index(Z)}).map(function(Z){var I=Z.name,tn=Z.unique,_n=Z.multiEntry,un=Z.keyPath,an=m(un),fn={name:I,compound:an,keyPath:un,unique:tn,multiEntry:_n,extractKey:Ns(un)};return Y[Qu(un)]=fn,fn}),getIndexByKeyPath:function(Z){return Y[Qu(Z)]}};return Y[":id"]=k.primaryKey,U!=null&&(Y[Qu(U)]=k.primaryKey),k})},hasGetAll:x.length>0&&"getAll"in D&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in D}}function f(M){if(M.type===3)return null;if(M.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var K=M.lower,x=M.upper,D=M.lowerOpen,H=M.upperOpen,U=K===void 0?x===void 0?null:i.upperBound(x,!!H):x===void 0?i.lowerBound(K,!!D):i.bound(K,x,!!D,!!H);return U}function d(M){var K=M.name;function x(U){var G=U.trans,Q=U.type,j=U.keys,Y=U.values,k=U.range;return new Promise(function(Z,I){Z=Xn(Z);var tn=G.objectStore(K),_n=tn.keyPath==null,un=Q==="put"||Q==="add";if(!un&&Q!=="delete"&&Q!=="deleteRange")throw new Error("Invalid operation type: "+Q);var an=(j||Y||{length:1}).length;if(j&&Y&&j.length!==Y.length)throw new Error("Given keys array must have same length as given values array.");if(an===0)return Z({numFailures:0,failures:{},results:[],lastResult:void 0});var fn,dn=[],Ln=[],rn=0,te=function(de){++rn,Lu(de)};if(Q==="deleteRange"){if(k.type===4)return Z({numFailures:rn,failures:Ln,results:[],lastResult:void 0});k.type===3?dn.push(fn=tn.clear()):dn.push(fn=tn.delete(f(k)))}else{var We=un?_n?[Y,j]:[Y,null]:[j,null],Ce=We[0],Pa=We[1];if(un)for(var Te=0;Te<an;++Te)dn.push(fn=Pa&&Pa[Te]!==void 0?tn[Q](Ce[Te],Pa[Te]):tn[Q](Ce[Te])),fn.onerror=te;else for(var Te=0;Te<an;++Te)dn.push(fn=tn[Q](Ce[Te])),fn.onerror=te}var nt=function(de){var Ja=de.target.result;dn.forEach(function(ft,Ti){return ft.error!=null&&(Ln[Ti]=ft.error)}),Z({numFailures:rn,failures:Ln,results:Q==="delete"?j:dn.map(function(ft){return ft.result}),lastResult:Ja})};fn.onerror=function(de){te(de),nt(de)},fn.onsuccess=nt})}function D(U){var G=U.trans,Q=U.values,j=U.query,Y=U.reverse,k=U.unique;return new Promise(function(Z,I){Z=Xn(Z);var tn=j.index,_n=j.range,un=G.objectStore(K),an=tn.isPrimaryKey?un:un.index(tn.name),fn=Y?k?"prevunique":"prev":k?"nextunique":"next",dn=Q||!("openKeyCursor"in an)?an.openCursor(f(_n),fn):an.openKeyCursor(f(_n),fn);dn.onerror=ct(I),dn.onsuccess=Xn(function(Ln){var rn=dn.result;if(!rn){Z(null);return}rn.___id=++mg,rn.done=!1;var te=rn.continue.bind(rn),We=rn.continuePrimaryKey;We&&(We=We.bind(rn));var Ce=rn.advance.bind(rn),Pa=function(){throw new Error("Cursor not started")},Te=function(){throw new Error("Cursor not stopped")};rn.trans=G,rn.stop=rn.continue=rn.continuePrimaryKey=rn.advance=Pa,rn.fail=Xn(I),rn.next=function(){var nt=this,de=1;return this.start(function(){return de--?nt.continue():nt.stop()}).then(function(){return nt})},rn.start=function(nt){var de=new Promise(function(ft,Ti){ft=Xn(ft),dn.onerror=ct(Ti),rn.fail=Ti,rn.stop=function(a2){rn.stop=rn.continue=rn.continuePrimaryKey=rn.advance=Te,ft(a2)}}),Ja=function(){if(dn.result)try{nt()}catch(ft){rn.fail(ft)}else rn.done=!0,rn.start=function(){throw new Error("Cursor behind last entry")},rn.stop()};return dn.onsuccess=Xn(function(ft){dn.onsuccess=Ja,Ja()}),rn.continue=te,rn.continuePrimaryKey=We,rn.advance=Ce,Ja(),de},Z(rn)},I)})}function H(U,G){return function(Q){return new Promise(function(j,Y){var k;j=Xn(j);var Z=Q.trans,I=Q.values,tn=Q.limit,_n=Q.query,un=(k=Q.direction)!==null&&k!==void 0?k:"next",an=tn===1/0?void 0:tn,fn=_n.index,dn=_n.range,Ln=Z.objectStore(K),rn=fn.isPrimaryKey?Ln:Ln.index(fn.name),te=f(dn);if(tn===0)return j({result:[]});if(G){var We={query:te,count:an,direction:un},Ce=I?rn.getAll(We):rn.getAllKeys(We);Ce.onsuccess=function(de){return j({result:de.target.result})},Ce.onerror=ct(Y)}else if(U&&un==="next"){var Ce=I?rn.getAll(te,an):rn.getAllKeys(te,an);Ce.onsuccess=function(Ja){return j({result:Ja.target.result})},Ce.onerror=ct(Y)}else{var Pa=0,Te=I||!("openKeyCursor"in rn)?rn.openCursor(te,un):rn.openKeyCursor(te,un),nt=[];Te.onsuccess=function(){var de=Te.result;if(!de)return j({result:nt});if(nt.push(I?de.value:de.primaryKey),++Pa===tn)return j({result:nt});de.continue()},Te.onerror=ct(Y)}})}}return{name:K,schema:M,mutate:x,getMany:function(U){var G=U.trans,Q=U.keys;return new Promise(function(j,Y){j=Xn(j);for(var k=G.objectStore(K),Z=Q.length,I=new Array(Z),tn=0,_n=0,un,an=function(rn){var te=rn.target;(I[te._pos]=te.result)!=null,++_n===tn&&j(I)},fn=ct(Y),dn=0;dn<Z;++dn){var Ln=Q[dn];Ln!=null&&(un=k.get(Q[dn]),un._pos=dn,un.onsuccess=an,un.onerror=fn,++tn)}tn===0&&j(I)})},get:function(U){var G=U.trans,Q=U.key;return new Promise(function(j,Y){j=Xn(j);var k=G.objectStore(K),Z=k.get(Q);Z.onsuccess=function(I){return j(I.target.result)},Z.onerror=ct(Y)})},query:H(p,S),openCursor:D,count:function(U){var G=U.query,Q=U.trans,j=G.index,Y=G.range;return new Promise(function(k,Z){var I=Q.objectStore(K),tn=j.isPrimaryKey?I:I.index(j.name),_n=f(Y),un=_n?tn.count(_n):tn.count();un.onsuccess=Xn(function(an){return k(an.target.result)}),un.onerror=ct(Z)})}}}var v=c(r,o),y=v.schema,p=v.hasGetAll,S=v.hasIdb3Features,z=y.tables.map(function(M){return d(M)}),R={};return z.forEach(function(M){return R[M.name]=M}),{stack:"dbcore",transaction:r.transaction.bind(r),table:function(M){var K=R[M];if(!K)throw new Error("Table '".concat(M,"' not found"));return R[M]},MIN_KEY:-1/0,MAX_KEY:Ku(i),schema:y}}function yg(r,i){return i.reduce(function(o,c){var f=c.create;return l(l({},o),f(o))},r)}function pg(r,i,o,c){var f=o.IDBKeyRange;o.indexedDB;var d=yg(vg(i,f,c),r.dbcore);return{dbcore:d}}function fi(r,i){var o=i.db,c=pg(r._middlewares,o,r._deps,i);r.core=c.dbcore,r.tables.forEach(function(f){var d=f.name;r.core.schema.tables.some(function(v){return v.name===d})&&(f.core=r.core.table(d),r[d]instanceof r.Table&&(r[d].core=f.core))})}function hi(r,i,o,c){o.forEach(function(f){var d=c[f];i.forEach(function(v){var y=E(v,f);(!y||"value"in y&&y.value===void 0)&&(v===r.Transaction.prototype||v instanceof r.Transaction?L(v,f,{get:function(){return this.table(f)},set:function(p){B(this,f,{value:p,writable:!0,configurable:!0,enumerable:!0})}}):v[f]=new r.Table(f,d))})})}function Bs(r,i){i.forEach(function(o){for(var c in o)o[c]instanceof r.Table&&delete o[c]})}function gg(r,i){return r._cfg.version-i._cfg.version}function bg(r,i,o,c){var f=r._dbSchema;o.objectStoreNames.contains("$meta")&&!f.$meta&&(f.$meta=Ms("$meta",jh("")[0],[]),r._storeNames.push("$meta"));var d=r._createTransaction("readwrite",r._storeNames,f);d.create(o),d._completion.catch(c);var v=d._reject.bind(d),y=ln.transless||ln;aa(function(){if(ln.trans=d,ln.transless=y,i===0)h(f).forEach(function(p){Hs(o,p,f[p].primKey,f[p].indexes)}),fi(r,o),P.follow(function(){return r.on.populate.fire(d)}).catch(v);else return fi(r,o),Sg(r,d,i).then(function(p){return Tg(r,p,d,o)}).catch(v)})}function Eg(r,i){Hh(r._dbSchema,i),i.db.version%10===0&&!i.objectStoreNames.contains("$meta")&&i.db.createObjectStore("$meta").add(Math.ceil(i.db.version/10-1),"version");var o=mi(r,r.idbdb,i);vi(r,r._dbSchema,i);for(var c=Us(o,r._dbSchema),f=function(S){if(S.change.length||S.recreate)return console.warn("Unable to patch indexes of table ".concat(S.name," because it has changes on the type of index or primary key.")),{value:void 0};var z=i.objectStore(S.name);S.add.forEach(function(R){Et&&console.debug("Dexie upgrade patch: Creating missing index ".concat(S.name,".").concat(R.src)),di(z,R)})},d=0,v=c.change;d<v.length;d++){var y=v[d],p=f(y);if(typeof p=="object")return p.value}}function Sg(r,i,o){return i.storeNames.includes("$meta")?i.table("$meta").get("version").then(function(c){return c??o}):P.resolve(o)}function Tg(r,i,o,c){var f=[],d=r._versions,v=r._dbSchema=mi(r,r.idbdb,c),y=d.filter(function(S){return S._cfg.version>=i});if(y.length===0)return P.resolve();y.forEach(function(S){f.push(function(){var z=v,R=S._cfg.dbschema;vi(r,z,c),vi(r,R,c),v=r._dbSchema=R;var M=Us(z,R);M.add.forEach(function(G){Hs(c,G[0],G[1].primKey,G[1].indexes)}),M.change.forEach(function(G){if(G.recreate)throw new sn.Upgrade("Not yet support for changing primary key");var Q=c.objectStore(G.name);G.add.forEach(function(j){return di(Q,j)}),G.change.forEach(function(j){Q.deleteIndex(j.name),di(Q,j)}),G.del.forEach(function(j){return Q.deleteIndex(j)})});var K=S._cfg.contentUpgrade;if(K&&S._cfg.version>i){fi(r,c),o._memoizedTables={};var x=Me(R);M.del.forEach(function(G){x[G]=z[G]}),Bs(r,[r.Transaction.prototype]),hi(r,[r.Transaction.prototype],h(x),x),o.schema=x;var D=zl(K);D&&Ml();var H,U=P.follow(function(){if(H=K(o),H&&D){var G=la.bind(null,null);H.then(G,G)}});return H&&typeof H.then=="function"?P.resolve(H):U.then(function(){return H})}}),f.push(function(z){var R=S._cfg.dbschema;wg(R,z),Bs(r,[r.Transaction.prototype]),hi(r,[r.Transaction.prototype],r._storeNames,r._dbSchema),o.schema=r._dbSchema}),f.push(function(z){r.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(r.idbdb.version/10)===S._cfg.version?(r.idbdb.deleteObjectStore("$meta"),delete r._dbSchema.$meta,r._storeNames=r._storeNames.filter(function(R){return R!=="$meta"})):z.objectStore("$meta").put(S._cfg.version,"version"))})});function p(){return f.length?P.resolve(f.shift()(o.idbtrans)).then(p):P.resolve()}return p().then(function(){Hh(v,c)})}function Us(r,i){var o={del:[],add:[],change:[]},c;for(c in r)i[c]||o.del.push(c);for(c in i){var f=r[c],d=i[c];if(!f)o.add.push([c,d]);else{var v={name:c,def:d,recreate:!1,del:[],add:[],change:[]};if(""+(f.primKey.keyPath||"")!=""+(d.primKey.keyPath||"")||f.primKey.auto!==d.primKey.auto)v.recreate=!0,o.change.push(v);else{var y=f.idxByName,p=d.idxByName,S=void 0;for(S in y)p[S]||v.del.push(S);for(S in p){var z=y[S],R=p[S];z?z.src!==R.src&&v.change.push(R):v.add.push(R)}(v.del.length>0||v.add.length>0||v.change.length>0)&&o.change.push(v)}}}return o}function Hs(r,i,o,c){var f=r.db.createObjectStore(i,o.keyPath?{keyPath:o.keyPath,autoIncrement:o.auto}:{autoIncrement:o.auto});return c.forEach(function(d){return di(f,d)}),f}function Hh(r,i){h(r).forEach(function(o){i.db.objectStoreNames.contains(o)||(Et&&console.debug("Dexie: Creating missing table",o),Hs(i,o,r[o].primKey,r[o].indexes))})}function wg(r,i){[].slice.call(i.db.objectStoreNames).forEach(function(o){return r[o]==null&&i.db.deleteObjectStore(o)})}function di(r,i){r.createIndex(i.name,i.keyPath,{unique:i.unique,multiEntry:i.multi})}function mi(r,i,o){var c={},f=N(i.objectStoreNames,0);return f.forEach(function(d){for(var v=o.objectStore(d),y=v.keyPath,p=Rs(Bh(y),y||"",!0,!1,!!v.autoIncrement,y&&typeof y!="string",!0),S=[],z=0;z<v.indexNames.length;++z){var R=v.index(v.indexNames[z]);y=R.keyPath;var M=Rs(R.name,y,!!R.unique,!!R.multiEntry,!1,y&&typeof y!="string",!1);S.push(M)}c[d]=Ms(d,p,S)}),c}function _g(r,i,o){r.verno=i.version/10;var c=r._dbSchema=mi(r,i,o);r._storeNames=N(i.objectStoreNames,0),hi(r,[r._allTables],h(c),c)}function Og(r,i){var o=mi(r,r.idbdb,i),c=Us(o,r._dbSchema);return!(c.add.length||c.change.some(function(f){return f.add.length||f.change.length}))}function vi(r,i,o){for(var c=o.db.objectStoreNames,f=0;f<c.length;++f){var d=c[f],v=o.objectStore(d);r._hasGetAll="getAll"in v;for(var y=0;y<v.indexNames.length;++y){var p=v.indexNames[y],S=v.index(p).keyPath,z=typeof S=="string"?S:"["+N(S).join("+")+"]";if(i[d]){var R=i[d].idxByName[z];R&&(R.name=p,delete i[d].idxByName[z],i[d].idxByName[p]=R)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&s.WorkerGlobalScope&&s instanceof s.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(r._hasGetAll=!1)}function jh(r){return r.split(",").map(function(i,o){var c,f=i.split(":"),d=(c=f[1])===null||c===void 0?void 0:c.trim();i=f[0].trim();var v=i.replace(/([&*]|\+\+)/g,""),y=/^\[/.test(v)?v.match(/^\[(.*)\]$/)[1].split("+"):v;return Rs(v,y||null,/\&/.test(i),/\*/.test(i),/\+\+/.test(i),m(y),o===0,d)})}var Cg=function(){function r(){}return r.prototype._createTableSchema=function(i,o,c){return Ms(i,o,c)},r.prototype._parseIndexSyntax=function(i){return jh(i)},r.prototype._parseStoresSpec=function(i,o){var c=this;h(i).forEach(function(f){if(i[f]!==null){var d=c._parseIndexSyntax(i[f]),v=d.shift();if(!v)throw new sn.Schema("Invalid schema for table "+f+": "+i[f]);if(v.unique=!0,v.multi)throw new sn.Schema("Primary key cannot be multiEntry*");d.forEach(function(p){if(p.auto)throw new sn.Schema("Only primary key can be marked as autoIncrement (++)");if(!p.keyPath)throw new sn.Schema("Index must have a name and cannot be an empty string")});var y=c._createTableSchema(f,v,d);o[f]=y}})},r.prototype.stores=function(i){var o=this.db;this._cfg.storesSource=this._cfg.storesSource?g(this._cfg.storesSource,i):i;var c=o._versions,f={},d={};return c.forEach(function(v){g(f,v._cfg.storesSource),d=v._cfg.dbschema={},v._parseStoresSpec(f,d)}),o._dbSchema=d,Bs(o,[o._allTables,o,o.Transaction.prototype]),hi(o,[o._allTables,o,o.Transaction.prototype,this._cfg.tables],h(d),d),o._storeNames=h(d),this},r.prototype.upgrade=function(i){return this._cfg.contentUpgrade=ms(this._cfg.contentUpgrade||Hn,i),this},r}();function zg(r){return Yu(Cg.prototype,function(o){this.db=r,this._cfg={version:o,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var Gu=xg();function xg(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var r=new Set,i=new FinalizationRegistry(function(v){r.delete(v)}),o=function(){return Array.from(r).map(function(v){return v.deref()}).filter(function(v){return v!==void 0})},c=function(v){var y=new WeakRef(v._novip);if(r.add(y),i.register(v._novip,y,y),r.size>v._options.maxConnections){var p=r.values().next().value;r.delete(p),i.unregister(p)}},f=function(v){if(v)for(var y=r.values(),p=y.next();!p.done;){var S=p.value;if(S.deref()===v._novip){r.delete(S),i.unregister(S);return}p=y.next()}};return{toArray:o,add:c,remove:f}}else{var d=[],o=function(){return d},c=function(S){d.push(S._novip)},f=function(S){if(S){var z=d.indexOf(S._novip);z!==-1&&d.splice(z,1)}};return{toArray:o,add:c,remove:f}}}function js(r,i){var o=r._dbNamesDB;return o||(o=r._dbNamesDB=new qt(li,{addons:[],indexedDB:r,IDBKeyRange:i}),o.version(1).stores({dbnames:"name"})),o.table("dbnames")}function qs(r){return r&&typeof r.databases=="function"}function Ag(r){var i=r.indexedDB,o=r.IDBKeyRange;return qs(i)?Promise.resolve(i.databases()).then(function(c){return c.map(function(f){return f.name}).filter(function(f){return f!==li})}):js(i,o).toCollection().primaryKeys()}function Dg(r,i){var o=r.indexedDB,c=r.IDBKeyRange;!qs(o)&&i!==li&&js(o,c).put({name:i}).catch(Hn)}function Rg(r,i){var o=r.indexedDB,c=r.IDBKeyRange;!qs(o)&&i!==li&&js(o,c).delete(i).catch(Hn)}function Ys(r){return aa(function(){return ln.letThrough=!0,r()})}function Mg(){var r=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!r||!indexedDB.databases)return Promise.resolve();var i;return new Promise(function(o){var c=function(){return indexedDB.databases().finally(o)};i=setInterval(c,100),c()}).finally(function(){return clearInterval(i)})}var Ls;function Ks(r){return!("from"in r)}var Se=function(r,i){if(this)g(this,arguments.length?{d:1,from:r,to:arguments.length>1?i:r}:{d:0});else{var o=new Se;return r&&"d"in r&&g(o,r),o}};T(Se.prototype,(Ls={add:function(r){return Zu(this,r),this},addKey:function(r){return Vu(this,r,r),this},addKeys:function(r){var i=this;return r.forEach(function(o){return Vu(i,o,o)}),this},hasKey:function(r){var i=yi(this).next(r).value;return i&&zn(i.from,r)<=0&&zn(i.to,r)>=0}},Ls[Mn]=function(){return yi(this)},Ls));function Vu(r,i,o){var c=zn(i,o);if(!isNaN(c)){if(c>0)throw RangeError();if(Ks(r))return g(r,{from:i,to:o,d:1});var f=r.l,d=r.r;if(zn(o,r.from)<0)return f?Vu(f,i,o):r.l={from:i,to:o,d:1,l:null,r:null},Yh(r);if(zn(i,r.to)>0)return d?Vu(d,i,o):r.r={from:i,to:o,d:1,l:null,r:null},Yh(r);zn(i,r.from)<0&&(r.from=i,r.l=null,r.d=d?d.d+1:1),zn(o,r.to)>0&&(r.to=o,r.r=null,r.d=r.l?r.l.d+1:1);var v=!r.r;f&&!r.l&&Zu(r,f),d&&v&&Zu(r,d)}}function Zu(r,i){function o(c,f){var d=f.from,v=f.to,y=f.l,p=f.r;Vu(c,d,v),y&&o(c,y),p&&o(c,p)}Ks(i)||o(r,i)}function qh(r,i){var o=yi(i),c=o.next();if(c.done)return!1;for(var f=c.value,d=yi(r),v=d.next(f.from),y=v.value;!c.done&&!v.done;){if(zn(y.from,f.to)<=0&&zn(y.to,f.from)>=0)return!0;zn(f.from,y.from)<0?f=(c=o.next(y.from)).value:y=(v=d.next(f.from)).value}return!1}function yi(r){var i=Ks(r)?null:{s:0,n:r};return{next:function(o){for(var c=arguments.length>0;i;)switch(i.s){case 0:if(i.s=1,c)for(;i.n.l&&zn(o,i.n.from)<0;)i={up:i,n:i.n.l,s:1};else for(;i.n.l;)i={up:i,n:i.n.l,s:1};case 1:if(i.s=2,!c||zn(o,i.n.to)<=0)return{value:i.n,done:!1};case 2:if(i.n.r){i.s=3,i={up:i,n:i.n.r,s:0};continue}case 3:i=i.up}return{done:!0}}}}function Yh(r){var i,o,c=(((i=r.r)===null||i===void 0?void 0:i.d)||0)-(((o=r.l)===null||o===void 0?void 0:o.d)||0),f=c>1?"r":c<-1?"l":"";if(f){var d=f==="r"?"l":"r",v=l({},r),y=r[f];r.from=y.from,r.to=y.to,r[f]=y[f],v[f]=y[d],r[d]=v,v.d=Lh(v)}r.d=Lh(r)}function Lh(r){var i=r.r,o=r.l;return(i?o?Math.max(i.d,o.d):i.d:o?o.d:0)+1}function pi(r,i){return h(i).forEach(function(o){r[o]?Zu(r[o],i[o]):r[o]=vn(i[o])}),r}function Qs(r,i){return r.all||i.all||Object.keys(r).some(function(o){return i[o]&&qh(i[o],r[o])})}var Ia={},Gs={},Vs=!1;function gi(r,i){pi(Gs,r),Vs||(Vs=!0,setTimeout(function(){Vs=!1;var o=Gs;Gs={},Zs(o,!1)},0))}function Zs(r,i){i===void 0&&(i=!1);var o=new Set;if(r.all)for(var c=0,f=Object.values(Ia);c<f.length;c++){var d=f[c];Kh(d,r,o,i)}else for(var v in r){var y=/^idb\:\/\/(.*)\/(.*)\//.exec(v);if(y){var p=y[1],S=y[2],d=Ia["idb://".concat(p,"/").concat(S)];d&&Kh(d,r,o,i)}}o.forEach(function(z){return z()})}function Kh(r,i,o,c){for(var f=[],d=0,v=Object.entries(r.queries.query);d<v.length;d++){for(var y=v[d],p=y[0],S=y[1],z=[],R=0,M=S;R<M.length;R++){var K=M[R];Qs(i,K.obsSet)?K.subscribers.forEach(function(U){return o.add(U)}):c&&z.push(K)}c&&f.push([p,z])}if(c)for(var x=0,D=f;x<D.length;x++){var H=D[x],p=H[0],z=H[1];r.queries.query[p]=z}}function Ng(r){var i=r._state,o=r._deps.indexedDB;if(i.isBeingOpened||r.idbdb)return i.dbReadyPromise.then(function(){return i.dbOpenError?Jn(i.dbOpenError):r});i.isBeingOpened=!0,i.dbOpenError=null,i.openComplete=!1;var c=i.openCanceller,f=Math.round(r.verno*10),d=!1;function v(){if(i.openCanceller!==c)throw new sn.DatabaseClosed("db.open() was cancelled")}var y=i.dbReadyResolve,p=null,S=!1,z=function(){return new P(function(M,K){if(v(),!o)throw new sn.MissingAPI;var x=r.name,D=i.autoSchema||!f?o.open(x):o.open(x,f);if(!D)throw new sn.MissingAPI;D.onerror=ct(K),D.onblocked=Xn(r._fireOnBlocked),D.onupgradeneeded=Xn(function(H){if(p=D.transaction,i.autoSchema&&!r._options.allowEmptyDB){D.onerror=Lu,p.abort(),D.result.close();var U=o.deleteDatabase(x);U.onsuccess=U.onerror=Xn(function(){K(new sn.NoSuchDatabase("Database ".concat(x," doesnt exist")))})}else{p.onerror=ct(K);var G=H.oldVersion>Math.pow(2,62)?0:H.oldVersion;S=G<1,r.idbdb=D.result,d&&Eg(r,p),bg(r,G/10,p,K)}},K),D.onsuccess=Xn(function(){p=null;var H=r.idbdb=D.result,U=N(H.objectStoreNames);if(U.length>0)try{var G=H.transaction(hg(U),"readonly");if(i.autoSchema)_g(r,H,G);else if(vi(r,r._dbSchema,G),!Og(r,G)&&!d)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),H.close(),f=H.version+1,d=!0,M(z());fi(r,G)}catch{}Gu.add(r),H.onversionchange=Xn(function(Q){i.vcFired=!0,r.on("versionchange").fire(Q)}),H.onclose=Xn(function(){r.close({disableAutoOpen:!1})}),S&&Dg(r._deps,x),M()},K)}).catch(function(M){switch(M==null?void 0:M.name){case"UnknownError":if(i.PR1398_maxLoop>0)return i.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),z();break;case"VersionError":if(f>0)return f=0,z();break}return P.reject(M)})},R=typeof navigator<"u"&&!!o&&o===s.indexedDB;return P.race([c,(R?Mg():P.resolve()).then(z)]).then(function(){return v(),i.onReadyBeingFired=[],P.resolve(Ys(function(){return r.on.ready.fire(r.vip)})).then(function M(){if(i.onReadyBeingFired.length>0){var K=i.onReadyBeingFired.reduce(ms,Hn);return i.onReadyBeingFired=[],P.resolve(Ys(function(){return K(r.vip)})).then(M)}})}).finally(function(){i.openCanceller===c&&(i.onReadyBeingFired=null,i.isBeingOpened=!1)}).catch(function(M){i.dbOpenError=M;try{p&&p.abort()}catch{}return c===i.openCanceller&&r._close(),Jn(M)}).finally(function(){i.openComplete=!0,y()}).then(function(){if(S){var M={};r.tables.forEach(function(K){K.schema.indexes.forEach(function(x){x.name&&(M["idb://".concat(r.name,"/").concat(K.name,"/").concat(x.name)]=new Se(-1/0,[[[]]]))}),M["idb://".concat(r.name,"/").concat(K.name,"/")]=M["idb://".concat(r.name,"/").concat(K.name,"/:dels")]=new Se(-1/0,[[[]]])}),ia(ci).fire(M),Zs(M,!0)}return r})}function Xs(r){var i=function(v){return r.next(v)},o=function(v){return r.throw(v)},c=d(i),f=d(o);function d(v){return function(y){var p=v(y),S=p.value;return p.done?S:!S||typeof S.then!="function"?m(S)?Promise.all(S).then(c,f):c(S):S.then(c,f)}}return d(i)()}function Bg(r,i,o){var c=arguments.length;if(c<2)throw new sn.InvalidArgument("Too few arguments");for(var f=new Array(c-1);--c;)f[c-1]=arguments[c];o=f.pop();var d=La(f);return[r,d,o]}function Qh(r,i,o,c,f){return P.resolve().then(function(){var d=ln.transless||ln,v=r._createTransaction(i,o,r._dbSchema,c);v.explicit=!0;var y={trans:v,transless:d};if(c)v.idbtrans=c.idbtrans;else try{v.create(),v.idbtrans._explicit=!0,r._state.PR1398_maxLoop=3}catch(R){return R.name===ds.InvalidState&&r.isOpen()&&--r._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),r.close({disableAutoOpen:!1}),r.open().then(function(){return Qh(r,i,o,null,f)})):Jn(R)}var p=zl(f);p&&Ml();var S,z=P.follow(function(){if(S=f.call(v,v),S)if(p){var R=la.bind(null,null);S.then(R,R)}else typeof S.next=="function"&&typeof S.throw=="function"&&(S=Xs(S))},y);return(S&&typeof S.then=="function"?P.resolve(S).then(function(R){return v.active?R:Jn(new sn.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):z.then(function(){return S})).then(function(R){return c&&v._resolve(),v._completion.then(function(){return R})}).catch(function(R){return v._reject(R),Jn(R)})})}function bi(r,i,o){for(var c=m(r)?r.slice():[r],f=0;f<o;++f)c.push(i);return c}function Ug(r){return l(l({},r),{table:function(i){var o=r.table(i),c=o.schema,f=Object.create(null),d=[];function v(D,H,U){var G=Qu(D),Q=f[G]=f[G]||[],j=D==null?0:typeof D=="string"?1:D.length,Y=H>0,k=l(l({},U),{name:Y?"".concat(G,"(virtual-from:").concat(U.name,")"):U.name,lowLevelIndex:U,isVirtual:Y,keyTail:H,keyLength:j,extractKey:Ns(D),unique:!Y&&U.unique});if(Q.push(k),k.isPrimaryKey||d.push(k),j>1){var Z=j===2?D[0]:D.slice(0,j-1);v(Z,H+1,U)}return Q.sort(function(I,tn){return I.keyTail-tn.keyTail}),k}var y=v(c.primaryKey.keyPath,0,c.primaryKey);f[":id"]=[y];for(var p=0,S=c.indexes;p<S.length;p++){var z=S[p];v(z.keyPath,0,z)}function R(D){var H=f[Qu(D)];return H&&H[0]}function M(D,H){return{type:D.type===1?2:D.type,lower:bi(D.lower,D.lowerOpen?r.MAX_KEY:r.MIN_KEY,H),lowerOpen:!0,upper:bi(D.upper,D.upperOpen?r.MIN_KEY:r.MAX_KEY,H),upperOpen:!0}}function K(D){var H=D.query.index;return H.isVirtual?l(l({},D),{query:{index:H.lowLevelIndex,range:M(D.query.range,H.keyTail)}}):D}var x=l(l({},o),{schema:l(l({},c),{primaryKey:y,indexes:d,getIndexByKeyPath:R}),count:function(D){return o.count(K(D))},query:function(D){return o.query(K(D))},openCursor:function(D){var H=D.query.index,U=H.keyTail,G=H.isVirtual,Q=H.keyLength;if(!G)return o.openCursor(D);function j(Y){function k(I){I!=null?Y.continue(bi(I,D.reverse?r.MAX_KEY:r.MIN_KEY,U)):D.unique?Y.continue(Y.key.slice(0,Q).concat(D.reverse?r.MIN_KEY:r.MAX_KEY,U)):Y.continue()}var Z=Object.create(Y,{continue:{value:k},continuePrimaryKey:{value:function(I,tn){Y.continuePrimaryKey(bi(I,r.MAX_KEY,U),tn)}},primaryKey:{get:function(){return Y.primaryKey}},key:{get:function(){var I=Y.key;return Q===1?I[0]:I.slice(0,Q)}},value:{get:function(){return Y.value}}});return Z}return o.openCursor(K(D)).then(function(Y){return Y&&j(Y)})}});return x}})}var Hg={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Ug};function $s(r,i,o,c){return o=o||{},c=c||"",h(r).forEach(function(f){if(!b(i,f))o[c+f]=void 0;else{var d=r[f],v=i[f];if(typeof d=="object"&&typeof v=="object"&&d&&v){var y=pn(d),p=pn(v);y!==p?o[c+f]=i[f]:y==="Object"?$s(d,v,o,c+f+"."):d!==v&&(o[c+f]=i[f])}else d!==v&&(o[c+f]=i[f])}}),h(i).forEach(function(f){b(r,f)||(o[c+f]=i[f])}),o}function Is(r,i){return i.type==="delete"?i.keys:i.keys||i.values.map(r.extractKey)}var jg={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(r){return l(l({},r),{table:function(i){var o=r.table(i),c=o.schema.primaryKey,f=l(l({},o),{mutate:function(d){var v=ln.trans,y=v.table(i).hook,p=y.deleting,S=y.creating,z=y.updating;switch(d.type){case"add":if(S.fire===Hn)break;return v._promise("readwrite",function(){return R(d)},!0);case"put":if(S.fire===Hn&&z.fire===Hn)break;return v._promise("readwrite",function(){return R(d)},!0);case"delete":if(p.fire===Hn)break;return v._promise("readwrite",function(){return R(d)},!0);case"deleteRange":if(p.fire===Hn)break;return v._promise("readwrite",function(){return M(d)},!0)}return o.mutate(d);function R(x){var D=ln.trans,H=x.keys||Is(c,x);if(!H)throw new Error("Keys missing");return x=x.type==="add"||x.type==="put"?l(l({},x),{keys:H}):l({},x),x.type!=="delete"&&(x.values=u([],x.values)),x.keys&&(x.keys=u([],x.keys)),qg(o,x,H).then(function(U){var G=H.map(function(Q,j){var Y=U[j],k={onerror:null,onsuccess:null};if(x.type==="delete")p.fire.call(k,Q,Y,D);else if(x.type==="add"||Y===void 0){var Z=S.fire.call(k,Q,x.values[j],D);Q==null&&Z!=null&&(Q=Z,x.keys[j]=Q,c.outbound||on(x.values[j],c.keyPath,Q))}else{var I=$s(Y,x.values[j]),tn=z.fire.call(k,I,Q,Y,D);if(tn){var _n=x.values[j];Object.keys(tn).forEach(function(un){b(_n,un)?_n[un]=tn[un]:on(_n,un,tn[un])})}}return k});return o.mutate(x).then(function(Q){for(var j=Q.failures,Y=Q.results,k=Q.numFailures,Z=Q.lastResult,I=0;I<H.length;++I){var tn=Y?Y[I]:H[I],_n=G[I];tn==null?_n.onerror&&_n.onerror(j[I]):_n.onsuccess&&_n.onsuccess(x.type==="put"&&U[I]?x.values[I]:tn)}return{failures:j,results:Y,numFailures:k,lastResult:Z}}).catch(function(Q){return G.forEach(function(j){return j.onerror&&j.onerror(Q)}),Promise.reject(Q)})})}function M(x){return K(x.trans,x.range,1e4)}function K(x,D,H){return o.query({trans:x,values:!1,query:{index:c,range:D},limit:H}).then(function(U){var G=U.result;return R({type:"delete",keys:G,trans:x}).then(function(Q){return Q.numFailures>0?Promise.reject(Q.failures[0]):G.length<H?{failures:[],numFailures:0,lastResult:void 0}:K(x,l(l({},D),{lower:G[G.length-1],lowerOpen:!0}),H)})})}}});return f}})}};function qg(r,i,o){return i.type==="add"?Promise.resolve([]):r.getMany({trans:i.trans,keys:o,cache:"immutable"})}function Gh(r,i,o){try{if(!i||i.keys.length<r.length)return null;for(var c=[],f=0,d=0;f<i.keys.length&&d<r.length;++f)zn(i.keys[f],r[d])===0&&(c.push(o?wn(i.values[f]):i.values[f]),++d);return c.length===r.length?c:null}catch{return null}}var Yg={stack:"dbcore",level:-1,create:function(r){return{table:function(i){var o=r.table(i);return l(l({},o),{getMany:function(c){if(!c.cache)return o.getMany(c);var f=Gh(c.keys,c.trans._cache,c.cache==="clone");return f?P.resolve(f):o.getMany(c).then(function(d){return c.trans._cache={keys:c.keys,values:c.cache==="clone"?wn(d):d},d})},mutate:function(c){return c.type!=="add"&&(c.trans._cache=null),o.mutate(c)}})}}}};function Vh(r,i){return r.trans.mode==="readonly"&&!!r.subscr&&!r.trans.explicit&&r.trans.db._options.cache!=="disabled"&&!i.schema.primaryKey.outbound}function Zh(r,i){switch(r){case"query":return i.values&&!i.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var Lg={stack:"dbcore",level:0,name:"Observability",create:function(r){var i=r.schema.name,o=new Se(r.MIN_KEY,r.MAX_KEY);return l(l({},r),{transaction:function(c,f,d){if(ln.subscr&&f!=="readonly")throw new sn.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(ln.querier));return r.transaction(c,f,d)},table:function(c){var f=r.table(c),d=f.schema,v=d.primaryKey,y=d.indexes,p=v.extractKey,S=v.outbound,z=v.autoIncrement&&y.filter(function(x){return x.compound&&x.keyPath.includes(v.keyPath)}),R=l(l({},f),{mutate:function(x){var D,H,U=x.trans,G=x.mutatedParts||(x.mutatedParts={}),Q=function(fn){var dn="idb://".concat(i,"/").concat(c,"/").concat(fn);return G[dn]||(G[dn]=new Se)},j=Q(""),Y=Q(":dels"),k=x.type,Z=x.type==="deleteRange"?[x.range]:x.type==="delete"?[x.keys]:x.values.length<50?[Is(v,x).filter(function(fn){return fn!=null}),x.values]:[],I=Z[0],tn=Z[1],_n=x.trans._cache;if(m(I)){j.addKeys(I);var un=k==="delete"||I.length===tn.length?Gh(I,_n):null;un||Y.addKeys(I),(un||tn)&&Kg(Q,d,un,tn)}else if(I){var an={from:(D=I.lower)!==null&&D!==void 0?D:r.MIN_KEY,to:(H=I.upper)!==null&&H!==void 0?H:r.MAX_KEY};Y.add(an),j.add(an)}else j.add(o),Y.add(o),d.indexes.forEach(function(fn){return Q(fn.name).add(o)});return f.mutate(x).then(function(fn){return I&&(x.type==="add"||x.type==="put")&&(j.addKeys(fn.results),z&&z.forEach(function(dn){for(var Ln=x.values.map(function(Ce){return dn.extractKey(Ce)}),rn=dn.keyPath.findIndex(function(Ce){return Ce===v.keyPath}),te=0,We=fn.results.length;te<We;++te)Ln[te][rn]=fn.results[te];Q(dn.name).addKeys(Ln)})),U.mutatedParts=pi(U.mutatedParts||{},G),fn})}}),M=function(x){var D,H,U=x.query,G=U.index,Q=U.range;return[G,new Se((D=Q.lower)!==null&&D!==void 0?D:r.MIN_KEY,(H=Q.upper)!==null&&H!==void 0?H:r.MAX_KEY)]},K={get:function(x){return[v,new Se(x.key)]},getMany:function(x){return[v,new Se().addKeys(x.keys)]},count:M,query:M,openCursor:M};return h(K).forEach(function(x){R[x]=function(D){var H=ln.subscr,U=!!H,G=Vh(ln,f)&&Zh(x,D),Q=G?D.obsSet={}:H;if(U){var j=function(un){var an="idb://".concat(i,"/").concat(c,"/").concat(un);return Q[an]||(Q[an]=new Se)},Y=j(""),k=j(":dels"),Z=K[x](D),I=Z[0],tn=Z[1];if(x==="query"&&I.isPrimaryKey&&!D.values?k.add(tn):j(I.name||"").add(tn),!I.isPrimaryKey)if(x==="count")k.add(o);else{var _n=x==="query"&&S&&D.values&&f.query(l(l({},D),{values:!1}));return f[x].apply(this,arguments).then(function(un){if(x==="query"){if(S&&D.values)return _n.then(function(Ln){var rn=Ln.result;return Y.addKeys(rn),un});var an=D.values?un.result.map(p):un.result;D.values?Y.addKeys(an):k.addKeys(an)}else if(x==="openCursor"){var fn=un,dn=D.values;return fn&&Object.create(fn,{key:{get:function(){return k.addKey(fn.primaryKey),fn.key}},primaryKey:{get:function(){var Ln=fn.primaryKey;return k.addKey(Ln),Ln}},value:{get:function(){return dn&&Y.addKey(fn.primaryKey),fn.value}}})}return un})}}return f[x].apply(this,arguments)}}),R}})}};function Kg(r,i,o,c){function f(d){var v=r(d.name||"");function y(S){return S!=null?d.extractKey(S):null}var p=function(S){return d.multiEntry&&m(S)?S.forEach(function(z){return v.addKey(z)}):v.addKey(S)};(o||c).forEach(function(S,z){var R=o&&y(o[z]),M=c&&y(c[z]);zn(R,M)!==0&&(R!=null&&p(R),M!=null&&p(M))})}i.indexes.forEach(f)}function Xh(r,i,o){if(o.numFailures===0)return i;if(i.type==="deleteRange")return null;var c=i.keys?i.keys.length:"values"in i&&i.values?i.values.length:1;if(o.numFailures===c)return null;var f=l({},i);return m(f.keys)&&(f.keys=f.keys.filter(function(d,v){return!(v in o.failures)})),"values"in f&&m(f.values)&&(f.values=f.values.filter(function(d,v){return!(v in o.failures)})),f}function Qg(r,i){return i.lower===void 0?!0:i.lowerOpen?zn(r,i.lower)>0:zn(r,i.lower)>=0}function Gg(r,i){return i.upper===void 0?!0:i.upperOpen?zn(r,i.upper)<0:zn(r,i.upper)<=0}function ks(r,i){return Qg(r,i)&&Gg(r,i)}function $h(r,i,o,c,f,d){if(!o||o.length===0)return r;var v=i.query.index,y=v.multiEntry,p=i.query.range,S=c.schema.primaryKey,z=S.extractKey,R=v.extractKey,M=(v.lowLevelIndex||v).extractKey,K=o.reduce(function(D,H){var U=D,G=[];if(H.type==="add"||H.type==="put")for(var Q=new Se,j=H.values.length-1;j>=0;--j){var Y=H.values[j],k=z(Y);if(!Q.hasKey(k)){var Z=R(Y);(y&&m(Z)?Z.some(function(an){return ks(an,p)}):ks(Z,p))&&(Q.addKey(k),G.push(Y))}}switch(H.type){case"add":{var I=new Se().addKeys(i.values?D.map(function(an){return z(an)}):D);U=D.concat(i.values?G.filter(function(an){var fn=z(an);return I.hasKey(fn)?!1:(I.addKey(fn),!0)}):G.map(function(an){return z(an)}).filter(function(an){return I.hasKey(an)?!1:(I.addKey(an),!0)}));break}case"put":{var tn=new Se().addKeys(H.values.map(function(an){return z(an)}));U=D.filter(function(an){return!tn.hasKey(i.values?z(an):an)}).concat(i.values?G:G.map(function(an){return z(an)}));break}case"delete":var _n=new Se().addKeys(H.keys);U=D.filter(function(an){return!_n.hasKey(i.values?z(an):an)});break;case"deleteRange":var un=H.range;U=D.filter(function(an){return!ks(z(an),un)});break}return U},r);if(K===r)return r;var x=function(D,H){return zn(M(D),M(H))||zn(z(D),z(H))};return K.sort(i.direction==="prev"||i.direction==="prevunique"?function(D,H){return x(H,D)}:x),i.limit&&i.limit<1/0&&(K.length>i.limit?K.length=i.limit:r.length===i.limit&&K.length<i.limit&&(f.dirty=!0)),d?Object.freeze(K):K}function Ih(r,i){return zn(r.lower,i.lower)===0&&zn(r.upper,i.upper)===0&&!!r.lowerOpen==!!i.lowerOpen&&!!r.upperOpen==!!i.upperOpen}function Vg(r,i,o,c){if(r===void 0)return i!==void 0?-1:0;if(i===void 0)return 1;var f=zn(r,i);if(f===0){if(o&&c)return 0;if(o)return 1;if(c)return-1}return f}function Zg(r,i,o,c){if(r===void 0)return i!==void 0?1:0;if(i===void 0)return-1;var f=zn(r,i);if(f===0){if(o&&c)return 0;if(o)return-1;if(c)return 1}return f}function Xg(r,i){return Vg(r.lower,i.lower,r.lowerOpen,i.lowerOpen)<=0&&Zg(r.upper,i.upper,r.upperOpen,i.upperOpen)>=0}function $g(r,i,o,c){var f,d=Ia["idb://".concat(r,"/").concat(i)];if(!d)return[];var v=d.queries[o];if(!v)return[null,!1,d,null];var y=c.query?c.query.index.name:null,p=v[y||""];if(!p)return[null,!1,d,null];switch(o){case"query":var S=(f=c.direction)!==null&&f!==void 0?f:"next",z=p.find(function(K){var x;return K.req.limit===c.limit&&K.req.values===c.values&&((x=K.req.direction)!==null&&x!==void 0?x:"next")===S&&Ih(K.req.query.range,c.query.range)});if(z)return[z,!0,d,p];var R=p.find(function(K){var x,D="limit"in K.req?K.req.limit:1/0;return D>=c.limit&&((x=K.req.direction)!==null&&x!==void 0?x:"next")===S&&(c.values?K.req.values:!0)&&Xg(K.req.query.range,c.query.range)});return[R,!1,d,p];case"count":var M=p.find(function(K){return Ih(K.req.query.range,c.query.range)});return[M,!!M,d,p]}}function Ig(r,i,o,c){r.subscribers.add(o),c.addEventListener("abort",function(){r.subscribers.delete(o),r.subscribers.size===0&&kg(r,i)})}function kg(r,i){setTimeout(function(){r.subscribers.size===0&&re(i,r)},3e3)}var Pg={stack:"dbcore",level:0,name:"Cache",create:function(r){var i=r.schema.name,o=l(l({},r),{transaction:function(c,f,d){var v=r.transaction(c,f,d);if(f==="readwrite"){var y=new AbortController,p=y.signal,S=function(z){return function(){if(y.abort(),f==="readwrite"){for(var R=new Set,M=0,K=c;M<K.length;M++){var x=K[M],D=Ia["idb://".concat(i,"/").concat(x)];if(D){var H=r.table(x),U=D.optimisticOps.filter(function(dn){return dn.trans===v});if(v._explicit&&z&&v.mutatedParts)for(var G=0,Q=Object.values(D.queries.query);G<Q.length;G++)for(var j=Q[G],Y=0,k=j.slice();Y<k.length;Y++){var Z=k[Y];Qs(Z.obsSet,v.mutatedParts)&&(re(j,Z),Z.subscribers.forEach(function(dn){return R.add(dn)}))}else if(U.length>0){D.optimisticOps=D.optimisticOps.filter(function(dn){return dn.trans!==v});for(var I=0,tn=Object.values(D.queries.query);I<tn.length;I++)for(var j=tn[I],_n=0,un=j.slice();_n<un.length;_n++){var Z=un[_n];if(Z.res!=null&&v.mutatedParts)if(z&&!Z.dirty){var an=Object.isFrozen(Z.res),fn=$h(Z.res,Z.req,U,H,Z,an);Z.dirty?(re(j,Z),Z.subscribers.forEach(function(rn){return R.add(rn)})):fn!==Z.res&&(Z.res=fn,Z.promise=P.resolve({result:fn}))}else Z.dirty&&re(j,Z),Z.subscribers.forEach(function(rn){return R.add(rn)})}}}}R.forEach(function(dn){return dn()})}}};v.addEventListener("abort",S(!1),{signal:p}),v.addEventListener("error",S(!1),{signal:p}),v.addEventListener("complete",S(!0),{signal:p})}return v},table:function(c){var f=r.table(c),d=f.schema.primaryKey,v=l(l({},f),{mutate:function(y){var p=ln.trans;if(d.outbound||p.db._options.cache==="disabled"||p.explicit||p.idbtrans.mode!=="readwrite")return f.mutate(y);var S=Ia["idb://".concat(i,"/").concat(c)];if(!S)return f.mutate(y);var z=f.mutate(y);return(y.type==="add"||y.type==="put")&&(y.values.length>=50||Is(d,y).some(function(R){return R==null}))?z.then(function(R){var M=l(l({},y),{values:y.values.map(function(x,D){var H;if(R.failures[D])return x;var U=!((H=d.keyPath)===null||H===void 0)&&H.includes(".")?wn(x):l({},x);return on(U,d.keyPath,R.results[D]),U})}),K=Xh(S,M,R);S.optimisticOps.push(K),queueMicrotask(function(){return y.mutatedParts&&gi(y.mutatedParts)})}):(S.optimisticOps.push(y),y.mutatedParts&&gi(y.mutatedParts),z.then(function(R){if(R.numFailures>0){re(S.optimisticOps,y);var M=Xh(S,y,R);M&&S.optimisticOps.push(M),y.mutatedParts&&gi(y.mutatedParts)}}),z.catch(function(){re(S.optimisticOps,y),y.mutatedParts&&gi(y.mutatedParts)})),z},query:function(y){var p;if(!Vh(ln,f)||!Zh("query",y))return f.query(y);var S=((p=ln.trans)===null||p===void 0?void 0:p.db._options.cache)==="immutable",z=ln,R=z.requery,M=z.signal,K=$g(i,c,"query",y),x=K[0],D=K[1],H=K[2],U=K[3];if(x&&D)x.obsSet=y.obsSet;else{var G=f.query(y).then(function(Q){var j=Q.result;if(x&&(x.res=j),S){for(var Y=0,k=j.length;Y<k;++Y)Object.freeze(j[Y]);Object.freeze(j)}return Q}).catch(function(Q){return U&&x&&re(U,x),Promise.reject(Q)});x={obsSet:y.obsSet,promise:G,subscribers:new Set,type:"query",req:y,dirty:!1},U?U.push(x):(U=[x],H||(H=Ia["idb://".concat(i,"/").concat(c)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),H.queries.query[y.query.index.name||""]=U)}return Ig(x,U,R,M),x.promise.then(function(Q){var j=$h(Q.result,y,H==null?void 0:H.optimisticOps,f,x,S);return{result:S?j:wn(j)}})}});return v}});return o}};function Ei(r,i){return new Proxy(r,{get:function(o,c,f){return c==="db"?i:Reflect.get(o,c,f)}})}var qt=function(){function r(i,o){var c=this;this._middlewares={},this.verno=0;var f=r.dependencies;this._options=o=l({addons:r.addons,autoOpen:!0,indexedDB:f.indexedDB,IDBKeyRange:f.IDBKeyRange,cache:"cloned",maxConnections:Th},o),this._deps={indexedDB:o.indexedDB,IDBKeyRange:o.IDBKeyRange};var d=o.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var v={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:Hn,dbReadyPromise:null,cancelOpen:Hn,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:o.autoOpen};v.dbReadyPromise=new P(function(p){v.dbReadyResolve=p}),v.openCanceller=new P(function(p,S){v.cancelOpen=S}),this._state=v,this.name=i,this.on=qu(this,"populate","blocked","versionchange","close",{ready:[ms,Hn]}),this.once=function(p,S){var z=function(){for(var R=[],M=0;M<arguments.length;M++)R[M]=arguments[M];c.on(p).unsubscribe(z),S.apply(c,R)};return c.on(p,z)},this.on.ready.subscribe=X(this.on.ready.subscribe,function(p){return function(S,z){r.vip(function(){var R=c._state;if(R.openComplete)R.dbOpenError||P.resolve().then(S),z&&p(S);else if(R.onReadyBeingFired)R.onReadyBeingFired.push(S),z&&p(S);else{p(S);var M=c;z||p(function K(){M.on.ready.unsubscribe(S),M.on.ready.unsubscribe(K)})}})}}),this.Collection=ag(this),this.Table=ng(this),this.Transaction=fg(this),this.Version=zg(this),this.WhereClause=sg(this),this.on("versionchange",function(p){p.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(c.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(c.name,"'. Closing db now to resume the delete request.")),c.close({disableAutoOpen:!1})}),this.on("blocked",function(p){!p.newVersion||p.newVersion<p.oldVersion?console.warn("Dexie.delete('".concat(c.name,"') was blocked")):console.warn("Upgrade '".concat(c.name,"' blocked by other connection holding version ").concat(p.oldVersion/10))}),this._maxKey=Ku(o.IDBKeyRange),this._createTransaction=function(p,S,z,R){return new c.Transaction(p,S,z,c._options.chromeTransactionDurability,R)},this._fireOnBlocked=function(p){c.on("blocked").fire(p),Gu.toArray().filter(function(S){return S.name===c.name&&S!==c&&!S._state.vcFired}).map(function(S){return S.on("versionchange").fire(p)})},this.use(Yg),this.use(Pg),this.use(Lg),this.use(Hg),this.use(jg);var y=new Proxy(this,{get:function(p,S,z){if(S==="_vip")return!0;if(S==="table")return function(M){return Ei(c.table(M),y)};var R=Reflect.get(p,S,z);return R instanceof xh?Ei(R,y):S==="tables"?R.map(function(M){return Ei(M,y)}):S==="_createTransaction"?function(){var M=R.apply(this,arguments);return Ei(M,y)}:R}});this.vip=y,d.forEach(function(p){return p(c)})}return r.prototype.version=function(i){if(isNaN(i)||i<.1)throw new sn.Type("Given version is not a positive number");if(i=Math.round(i*10)/10,this.idbdb||this._state.isBeingOpened)throw new sn.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,i);var o=this._versions,c=o.filter(function(f){return f._cfg.version===i})[0];return c||(c=new this.Version(i),o.push(c),o.sort(gg),c.stores({}),this._state.autoSchema=!1,c)},r.prototype._whenReady=function(i){var o=this;return this.idbdb&&(this._state.openComplete||ln.letThrough||this._vip)?i():new P(function(c,f){if(o._state.openComplete)return f(new sn.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen){f(new sn.DatabaseClosed);return}o.open().catch(Hn)}o._state.dbReadyPromise.then(c,f)}).then(i)},r.prototype.use=function(i){var o=i.stack,c=i.create,f=i.level,d=i.name;d&&this.unuse({stack:o,name:d});var v=this._middlewares[o]||(this._middlewares[o]=[]);return v.push({stack:o,create:c,level:f??10,name:d}),v.sort(function(y,p){return y.level-p.level}),this},r.prototype.unuse=function(i){var o=i.stack,c=i.name,f=i.create;return o&&this._middlewares[o]&&(this._middlewares[o]=this._middlewares[o].filter(function(d){return f?d.create!==f:c?d.name!==c:!1})),this},r.prototype.open=function(){var i=this;return Za(Ht,function(){return Ng(i)})},r.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var i=this._state;if(Gu.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}i.isBeingOpened||(i.dbReadyPromise=new P(function(o){i.dbReadyResolve=o}),i.openCanceller=new P(function(o,c){i.cancelOpen=c}))},r.prototype.close=function(i){var o=i===void 0?{disableAutoOpen:!0}:i,c=o.disableAutoOpen,f=this._state;c?(f.isBeingOpened&&f.cancelOpen(new sn.DatabaseClosed),this._close(),f.autoOpen=!1,f.dbOpenError=new sn.DatabaseClosed):(this._close(),f.autoOpen=this._options.autoOpen||f.isBeingOpened,f.openComplete=!1,f.dbOpenError=null)},r.prototype.delete=function(i){var o=this;i===void 0&&(i={disableAutoOpen:!0});var c=arguments.length>0&&typeof arguments[0]!="object",f=this._state;return new P(function(d,v){var y=function(){o.close(i);var p=o._deps.indexedDB.deleteDatabase(o.name);p.onsuccess=Xn(function(){Rg(o._deps,o.name),d()}),p.onerror=ct(v),p.onblocked=o._fireOnBlocked};if(c)throw new sn.InvalidArgument("Invalid closeOptions argument to db.delete()");f.isBeingOpened?f.dbReadyPromise.then(y):y()})},r.prototype.backendDB=function(){return this.idbdb},r.prototype.isOpen=function(){return this.idbdb!==null},r.prototype.hasBeenClosed=function(){var i=this._state.dbOpenError;return i&&i.name==="DatabaseClosedError"},r.prototype.hasFailed=function(){return this._state.dbOpenError!==null},r.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(r.prototype,"tables",{get:function(){var i=this;return h(this._allTables).map(function(o){return i._allTables[o]})},enumerable:!1,configurable:!0}),r.prototype.transaction=function(){var i=Bg.apply(this,arguments);return this._transaction.apply(this,i)},r.prototype._transaction=function(i,o,c){var f=this,d=ln.trans;(!d||d.db!==this||i.indexOf("!")!==-1)&&(d=null);var v=i.indexOf("?")!==-1;i=i.replace("!","").replace("?","");var y,p;try{if(p=o.map(function(z){var R=z instanceof f.Table?z.name:z;if(typeof R!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return R}),i=="r"||i===Cs)y=Cs;else if(i=="rw"||i==zs)y=zs;else throw new sn.InvalidArgument("Invalid transaction mode: "+i);if(d){if(d.mode===Cs&&y===zs)if(v)d=null;else throw new sn.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");d&&p.forEach(function(z){if(d&&d.storeNames.indexOf(z)===-1)if(v)d=null;else throw new sn.SubTransaction("Table "+z+" not included in parent transaction.")}),v&&d&&!d.active&&(d=null)}}catch(z){return d?d._promise(null,function(R,M){M(z)}):Jn(z)}var S=Qh.bind(null,this,y,p,d,c);return d?d._promise(y,S,"lock"):ln.trans?Za(ln.transless,function(){return f._whenReady(S)}):this._whenReady(S)},r.prototype.table=function(i){if(!b(this._allTables,i))throw new sn.InvalidTable("Table ".concat(i," does not exist"));return this._allTables[i]},r}(),Jg=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Fg=function(){function r(i){this._subscribe=i}return r.prototype.subscribe=function(i,o,c){return this._subscribe(!i||typeof i=="function"?{next:i,error:o,complete:c}:i)},r.prototype[Jg]=function(){return this},r}(),Si;try{Si={indexedDB:s.indexedDB||s.mozIndexedDB||s.webkitIndexedDB||s.msIndexedDB,IDBKeyRange:s.IDBKeyRange||s.webkitIDBKeyRange}}catch{Si={indexedDB:null,IDBKeyRange:null}}function kh(r){var i=!1,o,c=new Fg(function(f){var d=zl(r);function v(U){var G=Dl();try{d&&Ml();var Q=aa(r,U);return d&&(Q=Q.finally(la)),Q}finally{G&&Rl()}}var y=!1,p,S={},z={},R={get closed(){return y},unsubscribe:function(){y||(y=!0,p&&p.abort(),M&&ia.storagemutated.unsubscribe(D))}};f.start&&f.start(R);var M=!1,K=function(){return ws(H)};function x(){return Qs(z,S)}var D=function(U){pi(S,U),x()&&K()},H=function(){if(!(y||!Si.indexedDB)){S={};var U={};p&&p.abort(),p=new AbortController;var G={subscr:U,signal:p.signal,requery:K,querier:r,trans:null},Q=v(G);M||(ia.storagemutated.subscribe(D),M=!0),Promise.resolve(Q).then(function(j){i=!0,o=j,!(y||G.signal.aborted)&&(x()?K():(z=U,x()?K():(S={},ws(function(){return!y&&f.next&&f.next(j)}))))},function(j){y||G.signal.aborted||(i=!1,["DatabaseClosedError","AbortError"].includes(j==null?void 0:j.name)||y||ws(function(){y||f.error&&f.error(j)}))})}};return setTimeout(K,0),R});return c.hasValue=function(){return i},c.getValue=function(){return o},c}var ka=qt;T(ka,l(l({},kr),{delete:function(r){var i=new ka(r,{addons:[]});return i.delete()},exists:function(r){return new ka(r,{addons:[]}).open().then(function(i){return i.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(r){try{return Ag(ka.dependencies).then(r)}catch{return Jn(new sn.MissingAPI)}},defineClass:function(){function r(i){g(this,i)}return r},ignoreTransaction:function(r){return ln.trans?Za(ln.transless||Ht,r):r()},vip:Ys,async:function(r){return function(){try{var i=Xs(r.apply(this,arguments));return!i||typeof i.then!="function"?P.resolve(i):i}catch(o){return Jn(o)}}},spawn:function(r,i,o){try{var c=Xs(r.apply(o,i||[]));return!c||typeof c.then!="function"?P.resolve(c):c}catch(f){return Jn(f)}},currentTransaction:{get:function(){return ln.trans||null}},waitFor:function(r,i){var o=P.resolve(typeof r=="function"?ka.ignoreTransaction(r):r).timeout(i||6e4);return ln.trans?ln.trans.waitFor(o):o},Promise:P,debug:{get:function(){return Et},set:function(r){fh(r)}},derive:$,extend:g,props:T,override:X,Events:qu,on:ia,liveQuery:kh,extendObservabilitySet:pi,getByKeyPath:Cn,setByKeyPath:on,delByKeyPath:he,shallowClone:Me,deepClone:wn,getObjectDiff:$s,cmp:zn,asap:F,minKey:Os,addons:[],connections:{get:Gu.toArray},errnames:ds,dependencies:Si,cache:Ia,semVer:Eh,version:Eh.split(".").map(function(r){return parseInt(r)}).reduce(function(r,i,o){return r+i/Math.pow(10,o*2)})})),ka.maxKey=Ku(ka.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(ia(ci,function(r){if(!oa){var i;i=new CustomEvent(Ds,{detail:r}),oa=!0,dispatchEvent(i),oa=!1}}),addEventListener(Ds,function(r){var i=r.detail;oa||Ps(i)}));function Ps(r){var i=oa;try{oa=!0,ia.storagemutated.fire(r),Zs(r,!0)}finally{oa=i}}var oa=!1,sa,Js=function(){};typeof BroadcastChannel<"u"&&(Js=function(){sa=new BroadcastChannel(Ds),sa.onmessage=function(r){return r.data&&Ps(r.data)}},Js(),typeof sa.unref=="function"&&sa.unref(),ia(ci,function(r){oa||sa.postMessage(r)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(r){if(!qt.disableBfCache&&r.persisted){Et&&console.debug("Dexie: handling persisted pagehide"),sa==null||sa.close();for(var i=0,o=Gu.toArray();i<o.length;i++){var c=o[i];c.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(r){!qt.disableBfCache&&r.persisted&&(Et&&console.debug("Dexie: handling persisted pageshow"),Js(),Ps({all:new Se(-1/0,[[]])}))}));function Wg(r){return new ju({add:r})}function n2(r){return new ju({remove:r})}function e2(r,i){return new ju({replacePrefix:[r,i]})}P.rejectionMapper=Bp,fh(Et);var t2=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:Th,Dexie:qt,Entity:_h,PropModification:ju,RangeSet:Se,add:Wg,cmp:zn,default:qt,liveQuery:kh,mergeRanges:Zu,rangesOverlap:qh,remove:n2,replacePrefix:e2});return l(qt,t2,{default:qt}),qt})})(_p);var u5=_p.exports;const kf=r2(u5),Vm=Symbol.for("Dexie"),Lo=globalThis[Vm]||(globalThis[Vm]=kf);if(kf.semVer!==Lo.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${kf.semVer} and ${Lo.semVer}`);const{liveQuery:jT,mergeRanges:qT,rangesOverlap:YT,RangeSet:LT,cmp:KT,Entity:QT,PropModification:GT,replacePrefix:VT,add:ZT,remove:XT,DexieYProvider:$T}=Lo;class r5 extends Lo{constructor(){super("bpc");Ph(this,"plans");this.version(1).stores({plans:"id, updatedAt"})}}const fl=new r5;function ih(){return new Date().toISOString()}function Op(n,e=""){const t=ih();return{id:n,createdAt:t,updatedAt:t,name:e,values:{},scenarios:[],tutorialProgress:{}}}async function i5(){return(await fl.plans.toArray()).sort((e,t)=>t.updatedAt.localeCompare(e.updatedAt))}async function o5(n){const e=Op(f5(),n);return await fl.plans.put(e),e}async function s5(n,e){const t=await fl.plans.get(n);if(t===void 0)return;const a={...t,...e,updatedAt:ih()};return await fl.plans.put(a),a}function c5(){const n={};for(const e of wp){const t=e.default;n[e.id]=Array.isArray(t)?t[0]??0:t}return n}function f5(){return crypto.randomUUID()}const Cp="@session",h5="zh";function W(n,e){return n[e]}function zp(n){if(n!==null&&typeof n=="object")for(const e of Object.values(n))zp(e);return Object.freeze(n)}const en=zp({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{previous:{zh:"上一場",en:"Previous session"},next:{zh:"下一場",en:"Next session"},finish:{zh:"看結果",en:"See the result"},unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},why:{zh:"為什麼問這個",en:"Why we ask"},range:{zh:"可填範圍",en:"Allowed range"},benchmark:{zh:"業界參考",en:"Industry benchmark"},unverified:{zh:"未驗證",en:"Unverified"},leverage:{zh:"高槓桿",en:"High leverage"},leverageHint:{zh:"這個數字對結果影響很大，值得多花時間。",en:"This number moves the result a lot. Worth your time."},defaults:{zh:"預設",en:"Default"},reset:{zh:"還原預設",en:"Reset to default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});function Sl({children:n,onClick:e,type:t="button",disabled:a=!1,describedBy:l,className:u,hint:s}){const h=[a?l:void 0,s!==void 0?`${String(n)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return A.jsxs(A.Fragment,{children:[A.jsx("button",{type:t,className:["touch-target",u].filter(Boolean).join(" "),onClick:e,disabled:a,"aria-disabled":a||void 0,"aria-describedby":h===""?void 0:h,children:n}),s!==void 0&&A.jsx("span",{id:`${String(n)}-hint`,className:"hint",children:s})]})}const Kt=[1,2,3],d5={1:en.sessions.s1,2:en.sessions.s2,3:en.sessions.s3};function m5({current:n,lang:e,blocked:t,reached:a,onGo:l}){const u=t.has(n);return A.jsxs("nav",{className:"session-nav","aria-label":W(en.a11y.mainNav,e),children:[A.jsx("ol",{className:"session-list",children:Kt.filter(s=>s<=a).map(s=>A.jsx("li",{children:A.jsxs("button",{type:"button",className:["session-pill",s===n?"session-pill-current":"",t.has(s)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>l(s),"aria-current":s===n?"step":void 0,children:[W(d5[s],e),t.has(s)&&A.jsxs("span",{className:"session-flag",children:[" · ",W(en.nav.blocked,e)]})]})},s))}),A.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:u?W(en.nav.blocked,e):""})]})}function v5({lang:n,isFirst:e,isLast:t,nextBlocked:a,nextBlockedReason:l,onPrevious:u,onNext:s}){const h="next-blocked-reason";return A.jsxs("div",{className:"session-step",children:[A.jsx(Sl,{onClick:u,disabled:e,children:W(en.nav.previous,n)}),A.jsx(Sl,{onClick:s,disabled:a,describedBy:a?h:void 0,children:W(t?en.nav.finish:en.nav.next,n)}),A.jsx("span",{id:h,className:"nav-status",role:"status","aria-live":"polite",children:a?l??"":""})]})}function cs({children:n,labelledBy:e,className:t,as:a="section"}){const l=a;return A.jsx(l,{className:["card",t].filter(Boolean).join(" "),...e!==void 0?{"aria-labelledby":e}:{},children:n})}const Zm=n=>{let e;const t=new Set,a=(g,_)=>{const O=typeof g=="function"?g(e):g;if(!Object.is(O,e)){const b=e;e=_??(typeof O!="object"||O===null)?O:Object.assign({},e,O),t.forEach(T=>T(e,b))}},l=()=>e,h={setState:a,getState:l,getInitialState:()=>m,subscribe:g=>(t.add(g),()=>t.delete(g))},m=e=n(a,l,h);return h},y5=n=>n?Zm(n):Zm;function p5(n,e){for(const t of Object.keys(n))if(!(t in e)||n[t]!==e[t])return!0;for(const t of Object.keys(e))if(!(t in n))return!0;return!1}function g5(n){return p5(n.values,n.saved)}function b5(n){return y5()((t,a)=>({planId:n,values:{},saved:{},loading:!0,error:null,setValue(l,u){const s={...a().values,[l]:u};t({values:s})},reset(l){const{values:u,saved:s}=a();if(!(l in u))return;const h={...u};l in s?h[l]=s[l]:delete h[l],t({values:h})},async load(){try{const l=await fl.plans.get(n),u={...(l==null?void 0:l.values)??{}};t({values:u,saved:{...u},loading:!1,error:null})}catch(l){t({loading:!1,error:l instanceof Error?l.message:String(l)})}},async save(){const{planId:l,values:u}=a();try{const m={...await fl.plans.get(l)??Op(l),values:{...u},updatedAt:ih()};await fl.plans.put(m),t({saved:{...u},error:null})}catch(s){throw t({error:s instanceof Error?s.message:String(s)}),s}}}))}function E5(n){const e=bn.useMemo(()=>b5(n),[n]);bn.useEffect(()=>{e.getState().load()},[e]);const t=bn.useSyncExternalStore(e.subscribe,e.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,dirty:g5(t),loading:t.loading,error:t.error}}const S5="modulepreload",T5=function(n,e){return new URL(n,e).href},Xm={},w5=function(e,t,a){let l=Promise.resolve();if(t&&t.length>0){const s=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),m=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));l=Promise.allSettled(t.map(g=>{if(g=T5(g,a),g in Xm)return;Xm[g]=!0;const _=g.endsWith(".css"),O=_?'[rel="stylesheet"]':"";if(!!a)for(let B=s.length-1;B>=0;B--){const L=s[B];if(L.href===g&&(!_||L.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${g}"]${O}`))return;const T=document.createElement("link");if(T.rel=_?"stylesheet":S5,_||(T.as="script"),T.crossOrigin="",T.href=g,m&&T.setAttribute("nonce",m),document.head.appendChild(T),_)return new Promise((B,L)=>{T.addEventListener("load",B),T.addEventListener("error",()=>L(new Error(`Unable to preload CSS for ${g}`)))})}))}function u(s){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=s,window.dispatchEvent(h),!h.defaultPrevented)throw s}return l.then(s=>{for(const h of s||[])h.status==="rejected"&&u(h.reason);return e().catch(u)})},_5=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),O5=async n=>(await w5(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(n);function C5(n=_5,e=O5){let t=null,a=!1,l=!1,u=0,s=0;const h=new Map,m=T=>{l||(l=!0,console.warn(`[app/worker] engine worker unavailable (${T}); falling back to main-thread computation. The UI may stall on large projections.`))},g=T=>{a=!0,m(T)},_=()=>{if(a)return null;if(t!==null)return t;try{const T=n();return T.onmessage=B=>{const L=B.data;if(typeof(L==null?void 0:L.id)!="number")return;const $=h.get(L.id);$&&(h.delete(L.id),L.ok&&L.result!==void 0?$.resolve(L.result):$.reject(new Error(L.error??"engine.worker: unknown failure")))},T.onerror=B=>{g(typeof B=="object"&&B!==null&&"message"in B?String(B.message):"onerror");const L=[...h.values()];h.clear(),t=null;for(const $ of L)$.reject(new Error("engine.worker: worker terminated during computation"))},t=T,T}catch(T){return g(T instanceof Error?T.message:String(T)),null}};return{computeProjection:T=>{const B=++u,$=(async()=>{const w=_();return w!==null?new Promise((E,C)=>{h.set(B,{resolve:E,reject:C}),w.postMessage({id:B,inputs:T})}):e(T)})();return Object.defineProperty($,"requestId",{value:B,enumerable:!1}),$},terminateWorker(){const T=t;t=null;const B=[...h.values()];h.clear();for(const L of B)L.reject(new Error("engine.worker: client terminated"));try{T==null||T.terminate()}catch{}},get usingFallback(){return a},tryApply:T=>T<=s?!1:(s=T,!0)}}let Nc=null;function z5(){return Nc===null&&(Nc=C5()),Nc}const x5=250;function A5(n){const e=n.delayMs??x5;let t=null,a=0,l=0,u=!1;const s=()=>{t!==null&&(clearTimeout(t),t=null);const h=++a;l=h,Promise.resolve().then(()=>n.run(h)).then(m=>{!u&&l===h&&n.publish(m,h)},m=>{!u&&l===h&&n.fail(m,h)})};return{schedule(){u=!1,t!==null&&clearTimeout(t),t=setTimeout(s,e)},flush(){t!==null&&s()},cancel(){u=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const D5={result:null,loading:!1,error:null};function R5(n,e=z5()){let t=D5;const a=new Set;let l=null;const u=m=>{t=m;for(const g of a)g()},s=e,h=A5({delayMs:n,run:async()=>{const m=l;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const g=s.computeProjection(m);try{const _=await g;return s.tryApply(g.requestId)?_:null}catch(_){throw u({...t,loading:!1,error:M5(_)}),_}},publish:m=>{u(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{u({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){l=m,t.result===null&&u({...t,loading:!0}),h.schedule()},flush(){h.flush()},dispose(){h.cancel(),a.clear()}}}function M5(n){return n instanceof Error?n.message:String(n)}function N5(n){const e=bn.useMemo(()=>R5(),[]);bn.useEffect(()=>()=>e.dispose(),[e]);const t=bn.useMemo(()=>JSON.stringify(n),[n]);bn.useEffect(()=>{e.push(JSON.parse(t))},[e,t]);const a=bn.useCallback(u=>e.subscribe(u),[e]),l=bn.useSyncExternalStore(a,e.getSnapshot);return{result:l.result,loading:l.loading,error:l.error}}function B5({id:n,min:e,max:t,step:a,value:l,onChange:u,minLabel:s,maxLabel:h,disabled:m=!1}){return A.jsxs("div",{className:"slider-row",children:[A.jsx("input",{id:n,type:"range",className:"slider",min:e,max:t,step:a,value:Number.isFinite(l)?l:e,disabled:m,onChange:g=>u(Number(g.currentTarget.value)),"aria-valuetext":String(l)}),A.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[s,A.jsx("span",{className:"slider-bounds-sep",children:" → "}),h]})]})}function U5(n,e,t){const a=t-e;if(!(a>0))return 1;switch(n){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return H5(a/100);default:return 1}}function H5(n){if(!(n>0))return 1;const e=10**Math.floor(Math.log10(n));return Math.max(1,Math.round(n/e)*e)}function j5({label:n,children:e,tone:t="neutral"}){return A.jsxs("details",{className:["tooltip",t==="warn"?"tooltip-warn":""].filter(Boolean).join(" "),children:[A.jsx("summary",{className:"tooltip-trigger",children:n}),A.jsx("div",{className:"tooltip-body",children:e})]})}const q5=[1,3,6,12,24];function xp(n){var e;return((e=n.sanityRules)==null?void 0:e.some(t=>t.id==="termInteger"))??!1}function Y5(n,e){return xp(n)?`${e}-input-term1`:`${e}-input`}function L5({driver:n,value:e,lang:t,violations:a,onChange:l,onReset:u,dense:s=!1}){const h=bn.useId(),m=Y5(n,h),g=`${h}-why`,_=`${h}-hint`,O=`${h}-error`,b=a.filter(w=>w.level==="error"),T=a.filter(w=>w.level==="warning"),[B,L]=n.validRange??[void 0,void 0],$=B!==void 0&&L!==void 0&&typeof e=="number";return A.jsxs("div",{"data-driver-id":n.id,className:["field",s?"field-dense":"",n.leverage==="high"?"field-high-leverage":"",b.length>0?"field-error":""].filter(Boolean).join(" "),children:[A.jsxs("div",{className:"field-head",children:[A.jsx("label",{className:"field-label",htmlFor:m,children:W(n.label,t)}),n.leverage==="high"&&A.jsx("span",{className:"leverage-tag",title:W(en.form.leverageHint,t),children:W(en.form.leverage,t)})]}),A.jsx("p",{className:"field-question",children:W(n.question,t)}),n.why!==void 0&&A.jsx(j5,{label:W(en.form.why,t),children:A.jsx("p",{id:g,children:W(n.why,t)})}),A.jsx(K5,{driver:n,inputId:m,uid:h,value:e,lang:t,onChange:l,describedBy:[B!==void 0?_:"",b.length>0?O:""].filter(Boolean).join(" ")}),$&&A.jsx(B5,{id:`${h}-slider`,min:B,max:L,step:U5(n.unit,B,L),value:typeof e=="number"?e:B,onChange:l,minLabel:jl(B,n,t),maxLabel:jl(L,n,t)}),B!==void 0&&L!==void 0&&A.jsxs("p",{id:_,className:"hint",children:[W(en.form.range,t),": ",jl(B,n,t)," –"," ",jl(L,n,t)]}),n.benchmarks!==void 0&&n.benchmarks.length>0&&A.jsx("ul",{className:"benchmarks",children:n.benchmarks.map((w,E)=>{const C=w.asOf==="unverified";return A.jsxs("li",{className:C?"benchmark-unverified":"",children:[A.jsx("span",{className:"benchmark-segment",children:w.segment})," ",A.jsxs("span",{className:"benchmark-range",children:[jl(w.range[0],n,t)," – ",jl(w.range[1],n,t)]})," ",C&&A.jsx("span",{className:"unverified-tag",children:W(en.form.unverified,t)})]},`${w.segment}-${String(E)}`)})}),A.jsxs("div",{id:O,className:"field-messages",role:"status","aria-live":"polite",children:[b.map(w=>A.jsx("p",{className:"msg-error",children:W(w.message,t)},w.ruleId)),T.map(w=>A.jsx("p",{className:"msg-warning",children:W(w.message,t)},w.ruleId))]}),A.jsx(Sl,{onClick:u,className:"field-reset",children:W(en.form.reset,t)})]})}function K5({driver:n,inputId:e,uid:t,value:a,lang:l,onChange:u,describedBy:s}){var h,m;if(xp(n))return A.jsx(Q5,{driver:n,inputId:e,uid:t,value:a,lang:l,onChange:u,describedBy:s});switch(n.unit){case"enum":return A.jsx("select",{id:e,value:String(a),"aria-describedby":s||void 0,onChange:g=>u(g.currentTarget.value),children:(n.enumValues??[]).map(g=>A.jsx("option",{value:g,children:g},g))});case"boolean":return A.jsx("input",{id:e,type:"checkbox",checked:a===!0,"aria-describedby":s||void 0,onChange:g=>u(g.currentTarget.checked)});case"text":return A.jsx("input",{id:e,type:"text",value:typeof a=="string"?a:"","aria-describedby":s||void 0,onChange:g=>u(g.currentTarget.value)});default:return A.jsx("input",{id:e,type:"number",inputMode:"decimal",value:typeof a=="number"?a:"",min:(h=n.validRange)==null?void 0:h[0],max:(m=n.validRange)==null?void 0:m[1],step:n.unit==="percent"||n.unit==="ratio"?.01:1,"aria-describedby":s||void 0,onChange:g=>u(g.currentTarget.valueAsNumber)})}}function Q5({driver:n,inputId:e,uid:t,value:a,lang:l,onChange:u,describedBy:s}){const[h,m]=n.validRange??[1,60],g=typeof a=="number"?a:Number(a),_=Number.isFinite(g)?g:h,O=q5.filter(E=>E>=h&&E<=m),b=O.includes(_),T=`${t}-term`,B=`${t}-term-other`,[L,$]=bn.useState(!1),w=L||!b;return A.jsxs("div",{className:"term-control",children:[A.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":W(n.label,l),children:O.map((E,C)=>A.jsxs("label",{className:"term-choice",htmlFor:C===0?e:`${t}-term${E}`,children:[A.jsx("input",{id:C===0?e:`${t}-term${E}`,type:"radio",name:T,value:E,checked:!w&&_===E,onChange:()=>{$(!1),u(E)}}),A.jsx("span",{className:"term-choice-text",children:E})]},E))}),A.jsxs("div",{className:"term-escape",children:[A.jsxs("label",{className:"term-escape-label",htmlFor:B,children:[A.jsx("input",{id:B,type:"radio",name:T,checked:w,onChange:()=>$(!0)}),A.jsx("span",{children:W(en.form.other,l)})]}),A.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",min:h,max:m,step:1,value:w?_:"",disabled:!w,"aria-label":`${W(en.form.other,l)} — ${W(en.form.range,l)} ${h}–${m}`,"aria-describedby":s||void 0,onChange:E=>u(E.currentTarget.valueAsNumber)}),A.jsx("span",{className:"hint","aria-hidden":"true",children:W(en.form.monthsSuffix,l)})]})]})}function jl(n,e,t){if(!Number.isFinite(n))return String(n);const a=t==="zh"?"zh-TW":"en-US";return e.unit==="percent"||e.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(n):e.unit==="currency"||e.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(n):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(n)}function Ap({drivers:n,values:e,lang:t,violations:a,onChange:l,onReset:u,dense:s=!1}){return n.length===0?null:A.jsx(A.Fragment,{children:n.map(h=>A.jsx(L5,{driver:h,value:e[h.id]??G5(h),lang:t,violations:a.filter(m=>m.driverId===h.id),onChange:m=>l(h.id,m),onReset:()=>u(h.id),dense:s},h.id))})}function G5(n){const e=n.default;return Array.isArray(e)?e[0]??0:e}function V5(n,e,t){return e.filter(a=>a.session===n&&!t.has(a.id))}function Z5({drivers:n,values:e,lang:t,violations:a,onChange:l,onReset:u}){return n.length===0?null:A.jsxs("details",{className:"advanced",children:[A.jsxs("summary",{id:"advanced-heading",className:"advanced-summary",children:[W(en.form.advanced,t),A.jsx("span",{className:"advanced-count","aria-hidden":"true",children:n.length})]}),A.jsx("p",{className:"hint",children:W(en.form.advancedHint,t)}),A.jsx(Ap,{drivers:n,values:e,lang:t,violations:a,onChange:l,onReset:u,dense:!0})]})}function Fu(n,e){const t=[];return n.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((l,u)=>{const s=`${e}-${String(u)}`;if(l.startsWith("`")&&l.endsWith("`")&&l.length>2){t.push(A.jsx("code",{className:"md-code",children:l.slice(1,-1)},s));return}if(l.startsWith("**")&&l.endsWith("**")&&l.length>4){t.push(A.jsx("strong",{children:l.slice(2,-2)},s));return}l!==""&&t.push(l)}),t}function $m(n){return n.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(e=>e.trim())}function X5(n){return/^\|?[\s:|-]+\|?$/.test(n)&&n.includes("-")}function $5({source:n}){const e=n.split(`
`),t=[];let a=0;for(;a<e.length;){const u=e[a].trim();if(u===""){a+=1;continue}const s=/^(#{1,6})\s+(.*)$/.exec(u);if(s!==null){const g=Math.min(s[1].length+1,6),_=`h-${String(a)}`,O=Fu(s[2],_);t.push(g===2?A.jsx("h3",{children:O},_):g===3?A.jsx("h4",{children:O},_):A.jsx("h5",{children:O},_)),a+=1;continue}if(u.startsWith("|")&&a+1<e.length&&X5(e[a+1].trim())){const g=$m(u);a+=2;const _=[];for(;a<e.length&&e[a].trim().startsWith("|");)_.push($m(e[a].trim())),a+=1;const O=`t-${String(a)}`;t.push(A.jsx("div",{className:"wide-scroll",children:A.jsxs("table",{className:"md-table",children:[A.jsx("thead",{children:A.jsx("tr",{children:g.map((b,T)=>A.jsx("th",{scope:"col",children:Fu(b,`${O}-h${String(T)}`)},`${O}-h${String(T)}`))})}),A.jsx("tbody",{children:_.map((b,T)=>A.jsx("tr",{children:b.map((B,L)=>A.jsx("td",{children:Fu(B,`${O}-r${String(T)}c${String(L)}`)},`${O}-r${String(T)}c${String(L)}`))},`${O}-r${String(T)}`))})]})},O));continue}if(/^[-*]\s+/.test(u)){const g=[];for(;a<e.length&&/^[-*]\s+/.test(e[a].trim());)g.push(e[a].trim().replace(/^[-*]\s+/,"")),a+=1;const _=`l-${String(a)}`;t.push(A.jsx("ul",{children:g.map((O,b)=>A.jsx("li",{children:Fu(O,`${_}-${String(b)}`)},`${_}-${String(b)}`))},_));continue}const h=[u];for(a+=1;a<e.length&&e[a].trim()!==""&&!/^#{1,6}\s/.test(e[a].trim())&&!/^[-*]\s+/.test(e[a].trim())&&!e[a].trim().startsWith("|");)h.push(e[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(A.jsx("p",{children:Fu(h.join(" "),m)},m))}return A.jsx("div",{className:"prose",children:t})}const I5=`---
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
`,k5=`---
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
`,P5=`---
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
`,J5=`---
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
`,F5=`---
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
`,W5=`---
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
`,nT=`---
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
`,eT=`---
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
`,tT=`---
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
`,aT=`---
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
`,lT=`---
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
`,uT=`---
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
`,rT=`---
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
`,oT=`---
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
`,sT=`---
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
`,cT=`---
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
`,fT=`---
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
`,hT=`---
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
`,mT=`---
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
`,vT=`---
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
`,yT=`---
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
`,gT=`---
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
`,bT=`---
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
`;function ET(n){return n.split(`
`).map(e=>({indent:e.length-e.trimStart().length,text:e.trim()})).filter(e=>e.text.length>0&&!e.text.startsWith("#"))}function so(n){const e=n[0];return(e==='"'||e==="'")&&n.length>1&&n.endsWith(e)?n.slice(1,-1):n}const Pf=/^([^:]+):\s*(.*)$/;function Dp(n,e,t){return n[e].text.startsWith("- ")?TT(n,e,t):ST(n,e,t)}function ST(n,e,t){const a={};let l=e;for(;l<n.length&&n[l].indent===t&&!n[l].text.startsWith("- ");){const u=Pf.exec(n[l].text);if(!u)break;const s=u[1].trim();if(u[2]!==""){a[s]=so(u[2]),l+=1;continue}const h=n[l+1];if(h&&h.indent>t){const[m,g]=Dp(n,l+1,h.indent);a[s]=m,l=g}else a[s]="",l+=1}return[a,l]}function TT(n,e,t){const a=[];let l=e;for(;l<n.length&&n[l].indent===t&&n[l].text.startsWith("- ");){const u=n[l].text.slice(2).trim(),s=Pf.exec(u);if(!s){a.push(so(u)),l+=1;continue}const h={[s[1].trim()]:so(s[2])};l+=1;const m=t+2;for(;l<n.length&&n[l].indent===m&&!n[l].text.startsWith("- ");){const g=Pf.exec(n[l].text);if(!g)break;h[g[1].trim()]=so(g[2]),l+=1}a.push(h)}return[a,l]}function wT(n){const e=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(n);if(!e)throw new Error("tutorial unit has no frontmatter block");const[t]=Dp(ET(e[1]),0,0),a=h=>typeof h=="string"?h:"",l=h=>{const m=h??{};return{zh:a(m.zh),en:a(m.en)}},u=h=>{const m=a(h),g=Number(m);return m!==""&&Number.isFinite(g)?g:0},s=h=>Array.isArray(h)?h.map(a):[];return{id:a(t.id),session:u(t.session),order:u(t.order),title:l(t.title),drivers:s(t.drivers),runtimeMinutes:u(t.runtimeMinutes),learningOutcome:l(t.learningOutcome),body:e[2].trim()}}const _T=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":I5,"../../content/s1-product/s1.02-bundling.mdx":k5,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":P5,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":J5,"../../content/s1-product/s1.05-net-realization.mdx":F5,"../../content/s1-product/s1.06-renewal-math.mdx":W5,"../../content/s1-product/s1.07-renewal-leverage.mdx":nT,"../../content/s1-product/s1.08-rd-investment.mdx":eT,"../../content/s1-product/s1.09-team-and-span.mdx":tT,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":aT,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":lT,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":uT,"../../content/s2-gtm/s2.03-sales-ramp.mdx":rT,"../../content/s2-gtm/s2.04-channel-discount.mdx":iT,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":oT,"../../content/s2-gtm/s2.06-marketing-floor.mdx":sT,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":cT,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":fT,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":hT,"../../content/s3-mgmt/s3.02-span-of-control.mdx":dT,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":mT,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":vT,"../../content/s3-mgmt/s3.05-depreciation.mdx":yT,"../../content/s3-mgmt/s3.06-discount-rate.mdx":pT,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":gT,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":bT}),OT=Object.values(_T).map(wT).sort((n,e)=>n.session-e.session||n.order-e.order);function Im(n){return OT.filter(e=>e.session===n)}const km=new Map;function CT(n){const e=km.get(n.test);if(e!==void 0)return e;const t=new Function("value","plan",`return (${n.test});`);return km.set(n.test,t),t}function zT(n,e,t,a){if(a===void 0||a.length===0)return[];const l=[];for(const u of a){let s;try{s=CT(u)(e,t)}catch(h){l.push({ruleId:u.id,level:"error",driverId:n,message:{zh:`驗證規則 ${u.id} 無法執行：${h instanceof Error?h.message:String(h)}`,en:`Validation rule ${u.id} could not run: ${h instanceof Error?h.message:String(h)}`}});continue}s===!0&&l.push({ruleId:u.id,level:u.level,driverId:n,message:u.message})}return l}function xT(n,e,t){const a=[];for(const l of n)a.push(...zT(l,e[l],e,t.get(l)));return a}function Bc(n){return n.some(e=>e.level==="error")}function Gi(n,e){return new Intl.NumberFormat(e==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(n)}function Uc(n,e){return new Intl.NumberFormat(e==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(n)}function AT({planId:n,initialProgress:e={},initialSession:t=1,initialUnit:a=0}){const[l,u]=bn.useState(h5),[s,h]=bn.useState(t),[m,g]=bn.useState(t),[_,O]=bn.useState(e),[b,T]=bn.useState(!1),[B,L]=bn.useState(()=>{const pn=Im(t).length;return pn===0?0:Math.min(Math.max(a,0),pn-1)}),$=E5(n),w=bn.useMemo(()=>({...c5(),...$.values}),[$.values]),E=bn.useMemo(()=>Im(s),[s]),C=bn.useMemo(()=>l5(s),[s]),{perUnit:N,unitIds:X,advanced:cn}=bn.useMemo(()=>{const pn=new Map;for(const re of C)pn.set(re.id,re);const Mn=new Set,Oe=new Map;for(const re of E){const bt=[];for(const Le of re.drivers){const zl=pn.get(Le);zl!==void 0&&(Mn.add(Le),bt.some(fs=>fs.id===Le)||bt.push(zl))}Oe.set(re.id,bt)}return{perUnit:Oe,unitIds:[...Mn],advanced:V5(s,C,Mn)}},[E,C,s]),F=bn.useMemo(()=>{const pn=new Map;for(const Mn of C)pn.set(Mn.id,Mn.sanityRules);return pn},[C]),nn=bn.useMemo(()=>xT([...X,...cn.map(pn=>pn.id)],w,F),[X,cn,w,F]),Cn=bn.useMemo(()=>Bc(nn)?new Set([s]):new Set,[nn,s]),on=bn.useMemo(()=>({values:w}),[w]),he=N5(on),Me=bn.useRef(s);bn.useEffect(()=>{Me.current!==s&&(Me.current=s,L(0))},[s]);const gt=E[B],La=(gt!==void 0?N.get(gt.id):void 0)??[],{dirty:ea,save:J}=$;bn.useEffect(()=>{ea&&J()},[ea,J]);const vn=bn.useCallback(pn=>{O(Mn=>{const Oe={...Mn,...pn};return s5(n,{tutorialProgress:Oe}),Oe})},[n]),mn=bn.useCallback((pn,Mn)=>vn({[pn]:Mn}),[vn]),wn=bn.useCallback(pn=>{T(!1),h(pn),g(Mn=>pn>Mn?pn:Mn),vn({[Cp]:String(pn)})},[vn]),Zn=bn.useCallback(()=>{if(Bc(nn))return;if(B<E.length-1){L(Mn=>Mn+1);return}const pn=Kt[Kt.indexOf(s)+1];pn===void 0?T(!0):wn(pn)},[nn,B,E.length,s,wn]),ta=bn.useCallback(()=>{if(B>0){L(Mn=>Mn-1);return}const pn=Kt[Kt.indexOf(s)-1];pn!==void 0&&wn(pn)},[B,s,wn]);return A.jsxs("div",{className:"shell",children:[A.jsxs("header",{className:"shell-header",children:[A.jsx("span",{className:"shell-brand",children:W(en.brand,l)}),A.jsx("span",{className:"shell-brand-en",children:W(en.brandNote,l)}),A.jsx("span",{className:"header-spacer"}),A.jsxs("label",{className:"lang-switch",htmlFor:"wizard-lang",children:[W(en.language,l),A.jsxs("select",{id:"wizard-lang",value:l,onChange:pn=>u(pn.currentTarget.value),children:[A.jsx("option",{value:"zh",children:"中文"}),A.jsx("option",{value:"en",children:"English"})]})]})]}),A.jsx(m5,{current:s,lang:l,blocked:Cn,reached:m,onGo:wn}),A.jsxs("main",{className:"shell-main wizard-main",children:[b?A.jsx(NT,{lang:l,projection:he,onRestart:()=>wn(1)}):A.jsxs(A.Fragment,{children:[A.jsx("div",{className:"wizard-lesson",children:gt!==void 0&&A.jsx(DT,{unit:gt,lang:l,state:_[gt.id]??"todo",onMark:mn})}),A.jsxs("div",{className:"wizard-form",children:[A.jsxs(cs,{className:"wizard-card",children:[A.jsx(Ap,{drivers:La,values:w,lang:l,violations:nn,onChange:(pn,Mn)=>$.setValue(pn,Mn),onReset:pn=>$.reset(pn)}),La.length===0&&A.jsx("p",{className:"hint",children:W(en.form.noUnitDrivers,l)})]}),A.jsx(Z5,{drivers:cn,values:w,lang:l,violations:nn,onChange:(pn,Mn)=>$.setValue(pn,Mn),onReset:pn=>$.reset(pn)}),A.jsx(v5,{lang:l,isFirst:s===Kt[0]&&B===0,isLast:s===Kt[Kt.length-1]&&B===E.length-1,nextBlocked:Bc(nn),nextBlockedReason:W(en.nav.blocked,l),onPrevious:ta,onNext:Zn})]})]}),A.jsx("aside",{className:"wizard-summary","aria-label":W(en.a11y.summaryRegion,l),children:A.jsx(RT,{lang:l,projection:he})})]}),A.jsx("footer",{className:"shell-footer",children:A.jsx("span",{children:W(en.localFirst,l)})})]})}const Pm={todo:en.unit.todo,read:en.unit.read,done:en.unit.done};function DT({unit:n,lang:e,state:t,onMark:a}){const l=`${n.id}-title`,u=t in Pm?t:"todo";return A.jsxs(cs,{labelledBy:l,className:"wizard-card",children:[A.jsx("h2",{id:l,children:W(n.title,e)}),A.jsxs("p",{className:"hint",children:[n.runtimeMinutes," ",W(en.unit.runtime,e)," · ",W(Pm[u],e)]}),A.jsx("p",{className:"outcome-label",children:W(en.unit.outcome,e)}),A.jsx("p",{children:W(n.learningOutcome,e)}),A.jsx($5,{source:n.body}),A.jsxs("div",{className:"mark-row",children:[A.jsx(Sl,{onClick:()=>a(n.id,"read"),children:W(en.unit.markRead,e)}),A.jsx(Sl,{onClick:()=>a(n.id,"done"),children:W(en.unit.markDone,e)})]})]})}function RT({lang:n,projection:e}){const{result:t,loading:a,error:l}=e;return A.jsxs(cs,{className:"summary-card",children:[A.jsx("h2",{children:W(en.summary.title,n)}),l!==null&&A.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[W(en.summary.error,n),": ",l]}),l===null&&t===null&&a&&A.jsx("p",{role:"status","aria-live":"polite",children:W(en.summary.computing,n)}),l===null&&t===null&&!a&&A.jsx("p",{role:"status","aria-live":"polite",children:W(en.summary.waiting,n)}),t!==null&&A.jsx(MT,{lang:n,result:t})]})}function MT({lang:n,result:e}){const t=Math.min(...e.annual.cumCashflow),a=e.metrics.runwayMonths,l=[{label:W(en.summary.revenue,n),value:Gi(e.annual.revenue[0]??0,n)},{label:W(en.summary.grossProfit,n),value:Gi(e.annual.grossProfit[0]??0,n)},{label:W(en.summary.ebitda,n),value:Gi(e.annual.ebitda[0]??0,n)},{label:W(en.summary.cashTrough,n),value:Gi(t,n)},{label:W(en.summary.runway,n),value:a>0?W(en.summary.months,n).replace("{n}",String(a)):W(en.summary.never,n)}];return A.jsx("dl",{className:"summary-rows",children:l.map(u=>A.jsxs("div",{className:"summary-row",children:[A.jsx("dt",{children:u.label}),A.jsx("dd",{className:"tabular",children:u.value})]},u.label))})}function NT({lang:n,projection:e,onRestart:t}){const a="finish-title",l=e.result;return A.jsxs(cs,{labelledBy:a,className:"wizard-card finish-card",children:[A.jsx("h2",{id:a,children:W(en.finish.title,n)}),A.jsx("p",{children:W(en.finish.lede,n)}),l!==null&&A.jsx("div",{className:"wide-scroll",children:A.jsxs("table",{className:"md-table",children:[A.jsx("thead",{children:A.jsxs("tr",{children:[A.jsx("th",{scope:"col",children:W(en.summary.year,n)}),A.jsx("th",{scope:"col",children:W(en.summary.revenue,n)}),A.jsx("th",{scope:"col",children:W(en.summary.grossProfit,n)}),A.jsx("th",{scope:"col",children:W(en.summary.ebitda,n)})]})}),A.jsx("tbody",{children:l.annual.revenue.map((u,s)=>A.jsxs("tr",{children:[A.jsx("th",{scope:"row",children:W(en.summary.yearN,n).replace("{n}",String(s+1))}),A.jsx("td",{className:"tabular",children:Uc(l.annual.revenue[s]??0,n)}),A.jsx("td",{className:"tabular",children:Uc(l.annual.grossProfit[s]??0,n)}),A.jsx("td",{className:"tabular",children:Uc(l.annual.ebitda[s]??0,n)})]},s))})]})}),A.jsx("h3",{children:W(en.finish.nextSteps,n)}),A.jsxs("ul",{children:[A.jsx("li",{children:W(en.finish.step1,n)}),A.jsx("li",{children:W(en.finish.step2,n)}),A.jsx("li",{children:W(en.finish.step3,n)})]}),A.jsx(Sl,{disabled:!0,hint:W(en.finish.exportPlaceholder,n),children:W(en.finish.exportPlaceholder,n)}),A.jsx(Sl,{onClick:t,children:W(en.finish.restart,n)})]})}function BT(n){const e=Number(n==null?void 0:n[Cp]);return Kt.find(t=>t===e)??1}function UT(){const[n,e]=bn.useState(null),[t,a]=bn.useState(null);return bn.useEffect(()=>{let l=!1;return(async()=>{try{const s=(await i5())[0]??await o5(en.brand.zh);l||e(s)}catch(u){l||a(u instanceof Error?u.message:String(u))}})(),()=>{l=!0}},[]),t!==null?A.jsxs("div",{className:"shell",children:[A.jsx("main",{className:"shell-main",children:A.jsx("p",{className:"msg-error",role:"alert",children:t})}),A.jsx("footer",{className:"shell-footer",children:A.jsx("span",{children:en.localFirst.zh})})]}):n===null?A.jsx("div",{className:"shell",children:A.jsx("main",{className:"shell-main",children:A.jsx("p",{role:"status","aria-live":"polite",children:en.summary.computing.zh})})}):A.jsx(AT,{planId:n.id,initialProgress:n.tutorialProgress,initialSession:BT(n.tutorialProgress)})}typeof document<"u"&&KE(jE,document);const Rp=document.getElementById("root");if(Rp===null)throw new Error("main: #root is missing from index.html");HE.createRoot(Rp).render(A.jsx(bn.StrictMode,{children:A.jsx(UT,{})}));
