var Db=Object.defineProperty;var Ab=(e,n,t)=>n in e?Db(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Zr=(e,n,t)=>Ab(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const u of i.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var J0=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Rb(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var op={exports:{}},Oo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mb=Symbol.for("react.transitional.element"),Bb=Symbol.for("react.fragment");function cp(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:Mb,type:e,key:a,ref:n!==void 0?n:null,props:t}}Oo.Fragment=Bb;Oo.jsx=cp;Oo.jsxs=cp;op.exports=Oo;var c=op.exports,fp={exports:{}},Te={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fd=Symbol.for("react.transitional.element"),Ub=Symbol.for("react.portal"),Hb=Symbol.for("react.fragment"),Lb=Symbol.for("react.strict_mode"),Yb=Symbol.for("react.profiler"),qb=Symbol.for("react.consumer"),kb=Symbol.for("react.context"),Kb=Symbol.for("react.forward_ref"),Pb=Symbol.for("react.suspense"),Ib=Symbol.for("react.memo"),dp=Symbol.for("react.lazy"),Gb=Symbol.for("react.activity"),Vb=Symbol.for("react.view_transition"),W0=Symbol.iterator;function $b(e){return e===null||typeof e!="object"?null:(e=W0&&e[W0]||e["@@iterator"],typeof e=="function"?e:null)}var hp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},mp=Object.assign,vp={};function Pi(e,n,t){this.props=e,this.context=n,this.refs=vp,this.updater=t||hp}Pi.prototype.isReactComponent={};Pi.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Pi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function pp(){}pp.prototype=Pi.prototype;function Jd(e,n,t){this.props=e,this.context=n,this.refs=vp,this.updater=t||hp}var Wd=Jd.prototype=new pp;Wd.constructor=Jd;mp(Wd,Pi.prototype);Wd.isPureReactComponent=!0;var em=Array.isArray;function zf(){}var nn={H:null,A:null,T:null,S:null},yp=Object.prototype.hasOwnProperty;function eh(e,n,t){var a=t.ref;return{$$typeof:Fd,type:e,key:n,ref:a!==void 0?a:null,props:t}}function Qb(e,n){return eh(e.type,n,e.props)}function nh(e){return typeof e=="object"&&e!==null&&e.$$typeof===Fd}function Zb(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var nm=/\/+/g;function Bc(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Zb(""+e.key):n.toString(36)}function Xb(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(zf,zf):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Wr(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case Fd:case Ub:u=!0;break;case dp:return u=e._init,Wr(u(e._payload),n,t,a,r)}}if(u)return r=r(e),u=a===""?"."+Bc(e,0):a,em(r)?(t="",u!=null&&(t=u.replace(nm,"$&/")+"/"),Wr(r,n,t,"",function(y){return y})):r!=null&&(nh(r)&&(r=Qb(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(nm,"$&/")+"/")+u)),n.push(r)),1;u=0;var f=a===""?".":a+":";if(em(e))for(var m=0;m<e.length;m++)a=e[m],i=f+Bc(a,m),u+=Wr(a,n,t,i,r);else if(m=$b(e),typeof m=="function")for(e=m.call(e),m=0;!(a=e.next()).done;)a=a.value,i=f+Bc(a,m++),u+=Wr(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return Wr(Xb(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return u}function Js(e,n,t){if(e==null)return e;var a=[],r=0;return Wr(e,a,"","",function(i){return n.call(t,i,r++)}),a}function Fb(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var tm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function gp(e){var n=nn.T,t={};t.types=n!==null?n.types:null,nn.T=t;try{var a=e(),r=nn.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(zf,tm)}catch(i){tm(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),nn.T=n}}function bp(e){var n=nn.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else gp(bp.bind(null,e))}var Jb={map:Js,forEach:function(e,n,t){Js(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Js(e,function(){n++}),n},toArray:function(e){return Js(e,function(n){return n})||[]},only:function(e){if(!nh(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Te.Activity=Gb;Te.Children=Jb;Te.Component=Pi;Te.Fragment=Hb;Te.Profiler=Yb;Te.PureComponent=Jd;Te.StrictMode=Lb;Te.Suspense=Pb;Te.ViewTransition=Vb;Te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=nn;Te.__COMPILER_RUNTIME={__proto__:null,c:function(e){return nn.H.useMemoCache(e)}};Te.addTransitionType=bp;Te.cache=function(e){return function(){return e.apply(null,arguments)}};Te.cacheSignal=function(){return null};Te.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=mp({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!yp.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var u=Array(i),f=0;f<i;f++)u[f]=arguments[f+2];a.children=u}return eh(e.type,r,a)};Te.createContext=function(e){return e={$$typeof:kb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:qb,_context:e},e};Te.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)yp.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var u=arguments.length-2;if(u===1)r.children=t;else if(1<u){for(var f=Array(u),m=0;m<u;m++)f[m]=arguments[m+2];r.children=f}if(e&&e.defaultProps)for(a in u=e.defaultProps,u)r[a]===void 0&&(r[a]=u[a]);return eh(e,i,r)};Te.createRef=function(){return{current:null}};Te.forwardRef=function(e){return{$$typeof:Kb,render:e}};Te.isValidElement=nh;Te.lazy=function(e){return{$$typeof:dp,_payload:{_status:-1,_result:e},_init:Fb}};Te.memo=function(e,n){return{$$typeof:Ib,type:e,compare:n===void 0?null:n}};Te.startTransition=gp;Te.unstable_useCacheRefresh=function(){return nn.H.useCacheRefresh()};Te.use=function(e){return nn.H.use(e)};Te.useActionState=function(e,n,t){return nn.H.useActionState(e,n,t)};Te.useCallback=function(e,n){return nn.H.useCallback(e,n)};Te.useContext=function(e){return nn.H.useContext(e)};Te.useDebugValue=function(){};Te.useDeferredValue=function(e,n){return nn.H.useDeferredValue(e,n)};Te.useEffect=function(e,n){return nn.H.useEffect(e,n)};Te.useEffectEvent=function(e){return nn.H.useEffectEvent(e)};Te.useId=function(){return nn.H.useId()};Te.useImperativeHandle=function(e,n,t){return nn.H.useImperativeHandle(e,n,t)};Te.useInsertionEffect=function(e,n){return nn.H.useInsertionEffect(e,n)};Te.useLayoutEffect=function(e,n){return nn.H.useLayoutEffect(e,n)};Te.useMemo=function(e,n){return nn.H.useMemo(e,n)};Te.useOptimistic=function(e,n){return nn.H.useOptimistic(e,n)};Te.useReducer=function(e,n,t){return nn.H.useReducer(e,n,t)};Te.useRef=function(e){return nn.H.useRef(e)};Te.useState=function(e){return nn.H.useState(e)};Te.useSyncExternalStore=function(e,n,t){return nn.H.useSyncExternalStore(e,n,t)};Te.useTransition=function(){return nn.H.useTransition()};Te.version="19.3.1";fp.exports=Te;var G=fp.exports,xp={exports:{}},No={},Sp={exports:{}},wp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(ee,me){var ge=ee.length;ee.push(me);e:for(;0<ge;){var Ce=ge-1>>>1,Q=ee[Ce];if(0<r(Q,me))ee[Ce]=me,ee[ge]=Q,ge=Ce;else break e}}function t(ee){return ee.length===0?null:ee[0]}function a(ee){if(ee.length===0)return null;var me=ee[0],ge=ee.pop();if(ge!==me){ee[0]=ge;e:for(var Ce=0,Q=ee.length,ie=Q>>>1;Ce<ie;){var be=2*(Ce+1)-1,Ye=ee[be],cn=be+1,Ze=ee[cn];if(0>r(Ye,ge))cn<Q&&0>r(Ze,Ye)?(ee[Ce]=Ze,ee[cn]=ge,Ce=cn):(ee[Ce]=Ye,ee[be]=ge,Ce=be);else if(cn<Q&&0>r(Ze,ge))ee[Ce]=Ze,ee[cn]=ge,Ce=cn;else break e}}return me}function r(ee,me){var ge=ee.sortIndex-me.sortIndex;return ge!==0?ge:ee.id-me.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var u=Date,f=u.now();e.unstable_now=function(){return u.now()-f}}var m=[],y=[],w=1,z=null,p=3,S=!1,D=!1,j=!1,V=!1,C=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function M(ee){for(var me=t(y);me!==null;){if(me.callback===null)a(y);else if(me.startTime<=ee)a(y),me.sortIndex=me.expirationTime,n(m,me);else break;me=t(y)}}function Z(ee){if(j=!1,M(ee),!D)if(t(m)!==null)D=!0,J||(J=!0,an());else{var me=t(y);me!==null&&Ue(Z,me.startTime-ee)}}var J=!1,X=-1,F=5,oe=-1;function ue(){return V?!0:!(e.unstable_now()-oe<F)}function Ne(){if(V=!1,J){var ee=e.unstable_now();oe=ee;var me=!0;try{e:{D=!1,j&&(j=!1,_(X),X=-1),S=!0;var ge=p;try{n:{for(M(ee),z=t(m);z!==null&&!(z.expirationTime>ee&&ue());){var Ce=z.callback;if(typeof Ce=="function"){z.callback=null,p=z.priorityLevel;var Q=Ce(z.expirationTime<=ee);if(ee=e.unstable_now(),typeof Q=="function"){z.callback=Q,M(ee),me=!0;break n}z===t(m)&&a(m),M(ee)}else a(m);z=t(m)}if(z!==null)me=!0;else{var ie=t(y);ie!==null&&Ue(Z,ie.startTime-ee),me=!1}}break e}finally{z=null,p=ge,S=!1}me=void 0}}finally{me?an():J=!1}}}var an;if(typeof N=="function")an=function(){N(Ne)};else if(typeof MessageChannel<"u"){var Le=new MessageChannel,ze=Le.port2;Le.port1.onmessage=Ne,an=function(){ze.postMessage(null)}}else an=function(){C(Ne,0)};function Ue(ee,me){X=C(function(){ee(e.unstable_now())},me)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(ee){ee.callback=null},e.unstable_forceFrameRate=function(ee){0>ee||125<ee?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<ee?Math.floor(1e3/ee):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_next=function(ee){switch(p){case 1:case 2:case 3:var me=3;break;default:me=p}var ge=p;p=me;try{return ee()}finally{p=ge}},e.unstable_requestPaint=function(){V=!0},e.unstable_runWithPriority=function(ee,me){switch(ee){case 1:case 2:case 3:case 4:case 5:break;default:ee=3}var ge=p;p=ee;try{return me()}finally{p=ge}},e.unstable_scheduleCallback=function(ee,me,ge){var Ce=e.unstable_now();switch(typeof ge=="object"&&ge!==null?(ge=ge.delay,ge=typeof ge=="number"&&0<ge?Ce+ge:Ce):ge=Ce,ee){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=ge+Q,ee={id:w++,callback:me,priorityLevel:ee,startTime:ge,expirationTime:Q,sortIndex:-1},ge>Ce?(ee.sortIndex=ge,n(y,ee),t(m)===null&&ee===t(y)&&(j?(_(X),X=-1):j=!0,Ue(Z,ge-Ce))):(ee.sortIndex=Q,n(m,ee),D||S||(D=!0,J||(J=!0,an()))),ee},e.unstable_shouldYield=ue,e.unstable_wrapCallback=function(ee){var me=p;return function(){var ge=p;p=me;try{return ee.apply(this,arguments)}finally{p=ge}}}})(wp);Sp.exports=wp;var Wb=Sp.exports,Ep={exports:{}},qn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ex=G;function Tp(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ea(){}var Vn={d:{f:Ea,r:function(){throw Error(Tp(522))},D:Ea,C:Ea,L:Ea,m:Ea,X:Ea,S:Ea,M:Ea},p:0,findDOMNode:null},nx=Symbol.for("react.portal"),tx=Symbol.for("react.recoverable"),am=Symbol.for("react.optimistic_key");function ax(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:nx,key:a==null?null:a===am?am:""+a,children:e,containerInfo:n,implementation:t}}var _l=ex.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function jo(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}qn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Vn;qn.browser=function(e){return{$$typeof:tx,_reason:e}};qn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Tp(299));return ax(e,n,null,t)};qn.flushSync=function(e){var n=_l.T,t=Vn.p;try{if(_l.T=null,Vn.p=2,e)return e()}finally{_l.T=n,Vn.p=t,Vn.d.f()}};qn.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,Vn.d.C(e,n))};qn.prefetchDNS=function(e){typeof e=="string"&&Vn.d.D(e)};qn.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=jo(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?Vn.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&Vn.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};qn.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=jo(n.as,n.crossOrigin);Vn.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&Vn.d.M(e)};qn.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=jo(t,n.crossOrigin);Vn.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};qn.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=jo(n.as,n.crossOrigin);Vn.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else Vn.d.m(e)};qn.requestFormReset=function(e){Vn.d.r(e)};qn.unstable_batchedUpdates=function(e,n){return e(n)};qn.useFormState=function(e,n,t){return _l.H.useFormState(e,n,t)};qn.useFormStatus=function(){return _l.H.useHostTransitionStatus()};qn.version="19.3.1";function zp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zp)}catch(e){console.error(e)}}zp(),Ep.exports=qn;var rx=Ep.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wn=Wb,Cp=G,ix=rx;function k(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function _p(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function os(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function Op(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Np(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function rm(e){if(os(e)!==e)throw Error(k(188))}function lx(e){var n=e.alternate;if(!n){if(n=os(e),n===null)throw Error(k(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return rm(r),e;if(i===a)return rm(r),n;i=i.sibling}throw Error(k(188))}if(t.return!==a.return)t=r,a=i;else{for(var u=!1,f=r.child;f;){if(f===t){u=!0,t=r,a=i;break}if(f===a){u=!0,a=r,t=i;break}f=f.sibling}if(!u){for(f=i.child;f;){if(f===t){u=!0,t=i,a=r;break}if(f===a){u=!0,a=i,t=r;break}f=f.sibling}if(!u)throw Error(k(189))}}if(t.alternate!==a)throw Error(k(190))}if(t.tag!==3)throw Error(k(188));return t.stateNode.current===t?e:n}function jp(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=jp(e),n!==null)return n;e=e.sibling}return null}function Wn(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&Wn(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function Yr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function im(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Dp(e){var n=[null,null],t=Yr(e);return t===null||Ap(n,e,t.child,{foundSelf:!1}),n}function Ap(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&Ap(e,n,t.child,a))return!0;t=t.sibling}return!1}function Sn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(k(559))}}var ri=null,Cf=null;function sx(e,n,t){return e===t?!0:e===n?(ri=e,!0):!1}function ux(e,n,t){return e===t?(Cf=e,!1):e===n?(Cf!==null&&(ri=e),!0):!1}function lm(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function _f(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var Fe=Object.assign,ox=Symbol.for("react.element"),Ws=Symbol.for("react.transitional.element"),xl=Symbol.for("react.portal"),ii=Symbol.for("react.fragment"),Rp=Symbol.for("react.strict_mode"),Of=Symbol.for("react.profiler"),Mp=Symbol.for("react.consumer"),kt=Symbol.for("react.context"),th=Symbol.for("react.forward_ref"),Nf=Symbol.for("react.suspense"),jf=Symbol.for("react.suspense_list"),ah=Symbol.for("react.memo"),Oa=Symbol.for("react.lazy"),Df=Symbol.for("react.activity"),cx=Symbol.for("react.legacy_hidden"),fx=Symbol.for("react.memo_cache_sentinel"),Af=Symbol.for("react.view_transition"),dx=Symbol.for("react.recoverable"),sm=Symbol.iterator;function fl(e){return e===null||typeof e!="object"?null:(e=sm&&e[sm]||e["@@iterator"],typeof e=="function"?e:null)}var hx=Symbol.for("react.client.reference");function Rf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===hx?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ii:return"Fragment";case Of:return"Profiler";case Rp:return"StrictMode";case Nf:return"Suspense";case jf:return"SuspenseList";case Df:return"Activity";case Af:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case xl:return"Portal";case kt:return e.displayName||"Context";case Mp:return(e._context.displayName||"Context")+".Consumer";case th:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ah:return n=e.displayName||null,n!==null?n:Rf(e.type)||"Memo";case Oa:n=e._payload,e=e._init;try{return Rf(e(n))}catch{}}return null}var Sl=Array.isArray,Se=Cp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ke=ix.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Er={pending:!1,data:null,method:null,action:null},Mf=[],li=-1;function Zt(e){return{current:e}}function Rn(e){0>li||(e.current=Mf[li],Mf[li]=null,li--)}function tn(e,n){li++,Mf[li]=e.current,e.current=n}var Gt=Zt(null),Gl=Zt(null),La=Zt(null),Gu=Zt(null);function Vu(e,n){switch(tn(La,n),tn(Gl,e),tn(Gt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?xv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=xv(n),e=tg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Rn(Gt),tn(Gt,e)}function _i(){Rn(Gt),Rn(Gl),Rn(La)}function Bf(e){var n=e.memoizedState;n!==null&&(Hi._currentValue=n.memoizedState,tn(Gu,e)),n=Gt.current;var t=tg(n,e.type);n!==t&&(tn(Gl,e),tn(Gt,t))}function $u(e){Gl.current===e&&(Rn(Gt),Rn(Gl)),Gu.current===e&&(Rn(Gu),Hi._currentValue=Er)}var Uc,um;function za(e){if(Uc===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Uc=n&&n[1]||"",um=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Uc+e+um}var Hc=!1;function Lc(e,n){if(!e||Hc)return"";Hc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(D){var p=D}Reflect.construct(e,[],z)}else{try{z.call()}catch(D){p=D}z=!1;try{var S=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),z=!0,new e}finally{z&&(S!==void 0?Object.defineProperty(e.prototype,"props",S):delete e.prototype.props)}}}else{try{throw Error()}catch(D){p=D}(z=e())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(D){if(D&&p&&typeof D.stack=="string")return[D.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],f=i[1];if(u&&f){var m=u.split(`
`),y=f.split(`
`);for(r=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;r<y.length&&!y[r].includes("DetermineComponentFrameRoot");)r++;if(a===m.length||r===y.length)for(a=m.length-1,r=y.length-1;1<=a&&0<=r&&m[a]!==y[r];)r--;for(;1<=a&&0<=r;a--,r--)if(m[a]!==y[r]){if(a!==1||r!==1)do if(a--,r--,0>r||m[a]!==y[r]){var w=`
`+m[a].replace(" at new "," at ");return e.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",e.displayName)),w}while(1<=a&&0<=r);break}}}finally{Hc=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?za(t):""}function mx(e,n){switch(e.tag){case 26:case 27:case 5:return za(e.type);case 16:return za("Lazy");case 13:return e.child!==n&&n!==null?za("Suspense Fallback"):za("Suspense");case 19:return za("SuspenseList");case 0:case 15:return Lc(e.type,!1);case 11:return Lc(e.type.render,!1);case 1:return Lc(e.type,!0);case 31:return za("Activity");case 30:return za("ViewTransition");default:return""}}function om(e){try{var n="",t=null;do n+=mx(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Uf=Object.prototype.hasOwnProperty,rh=wn.unstable_scheduleCallback,Yc=wn.unstable_cancelCallback,vx=wn.unstable_shouldYield,px=wn.unstable_requestPaint,ut=wn.unstable_now,yx=wn.unstable_getCurrentPriorityLevel,Bp=wn.unstable_ImmediatePriority,Up=wn.unstable_UserBlockingPriority,Qu=wn.unstable_NormalPriority,gx=wn.unstable_LowPriority,Hp=wn.unstable_IdlePriority,bx=wn.log,xx=wn.unstable_setDisableYieldValue,cs=null,ot=null;function Aa(e){if(typeof bx=="function"&&xx(e),ot&&typeof ot.setStrictMode=="function")try{ot.setStrictMode(cs,e)}catch{}}var ct=Math.clz32?Math.clz32:Ex,Sx=Math.log,wx=Math.LN2;function Ex(e){return e>>>=0,e===0?32:31-(Sx(e)/wx|0)|0}var eu=256,nu=262144,tu=4194304;function yr(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Do(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var f=a&134217727;return f!==0?(a=f&~i,a!==0?r=yr(a):(u&=f,u!==0?r=yr(u):t||(t=f&~e,t!==0&&(r=yr(t))))):(f=a&~i,f!==0?r=yr(f):u!==0?r=yr(u):t||(t=a&~e,t!==0&&(r=yr(t)))),r===0?0:n!==0&&n!==r&&!(n&i)&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function fs(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Lp(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-ct(t),r=1<<a;n|=e[a],t&=~r}return n}function Tx(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Yp(){var e=tu;return tu<<=1,!(tu&62914560)&&(tu=4194304),e}function qc(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function ds(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function zx(e,n,t,a,r,i){var u=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,m=e.expirationTimes,y=e.hiddenUpdates;for(t=u&~t;0<t;){var w=31-ct(t),z=1<<w;f[w]=0,m[w]=-1;var p=y[w];if(p!==null)for(y[w]=null,w=0;w<p.length;w++){var S=p[w];S!==null&&(S.lane&=-536870913)}t&=~z}a!==0&&qp(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~n))}function qp(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-ct(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function kp(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-ct(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function Kp(e,n){var t=n&-n;return t=t&42?1:ih(t),t&(e.suspendedLanes|n)?0:t}function ih(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function lh(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Pp(){var e=ke.p;return e!==0?e:(e=window.event,e===void 0?32:Eg(e.type))}function cm(e,n){var t=ke.p;try{return ke.p=e,n()}finally{ke.p=t}}var ha=Math.random().toString(36).slice(2),Dn="__reactFiber$"+ha,et="__reactProps$"+ha,Ii="__reactContainer$"+ha,fm="__reactEvents$"+ha,Cx="__reactListeners$"+ha,_x="__reactHandles$"+ha,dm="__reactResources$"+ha,hs="__reactMarker$"+ha,Zu="__reactLoad$"+ha;function Ao(e){delete e[Dn],delete e[et],delete e[Cx],delete e[_x]}function xr(e){var n;if(n=e[Dn])return n;for(var t=e.parentNode;t;){if(n=t[Ii]||t[Dn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Ov(e);e!==null;){if(t=e[Dn])return t;e=Ov(e)}return n}e=t,t=e.parentNode}return null}function Gi(e){if(e=e[Dn]||e[Ii]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function wl(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(k(33))}function yi(e){var n=e[dm];return n||(n=e[dm]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function _n(e){e[hs]=!0}function Ip(e){e[Zu]=void 0}var Gp=new Set,Vp={};function qr(e,n){Oi(e,n),Oi(e+"Capture",n)}function Oi(e,n){for(Vp[e]=n,e=0;e<n.length;e++)Gp.add(n[e])}var Ox=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),hm={},mm={};function Nx(e){return Uf.call(mm,e)?!0:Uf.call(hm,e)?!1:Ox.test(e)?mm[e]=!0:(hm[e]=!0,!1)}var He=!1;function vm(){var e=He;return He=!1,e}function Eu(e,n,t){if(Nx(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function au(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function ea(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function rt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $p(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function jx(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(u){t=""+u,i.call(this,u)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(u){t=""+u},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Hf(e){if(!e._valueTracker){var n=$p(e)?"checked":"value";e._valueTracker=jx(e,n,""+e[n])}}function Qp(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=$p(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Dx=/[\n"\\]/g;function xt(e){return e.replace(Dx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Lf(e,n,t,a,r,i,u,f){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),n!=null?u==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+rt(n)):e.value!==""+rt(n)&&(e.value=""+rt(n)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),n!=null?u==="number"&&e.value==n?kc(e,rt(e.value)):kc(e,rt(n)):t!=null?kc(e,rt(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+rt(f):e.removeAttribute("name")}function Zp(e,n,t,a,r,i,u,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){Hf(e);return}t=t!=null?""+rt(t):"",n=n!=null?""+rt(n):t,f||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=f?e.checked:!!a,e.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),Hf(e)}function kc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function gi(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+rt(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function Xp(e,n,t){if(n!=null&&(n=""+rt(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+rt(t):""}function Fp(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(k(92));if(Sl(a)){if(1<a.length)throw Error(k(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=rt(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Hf(e)}function Ni(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Ax=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function pm(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||Ax.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function Jp(e,n,t){if(n!=null&&typeof n!="object")throw Error(k(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",He=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(pm(e,r,a),He=!0)}else for(var i in n)n.hasOwnProperty(i)&&pm(e,i,n[i])}function sh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Mx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Tu(e){return Mx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Kt(){}var Yf=null;function uh(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var si=null,bi=null;function ym(e){var n=Gi(e);if(n&&(e=n.stateNode)){var t=e[et]||null;e:switch(e=n.stateNode,n.type){case"input":if(Lf(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+xt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[et]||null;if(!r)throw Error(k(90));Lf(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&Qp(a)}break e;case"textarea":Xp(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&gi(e,!!t.multiple,n,!1)}}}var Kc=!1;function Wp(e,n,t){if(Kc)return e(n,t);Kc=!0;try{var a=e(n);return a}finally{if(Kc=!1,(si!==null||bi!==null)&&(Vo(),si&&(n=si,e=bi,bi=si=null,ym(n),e)))for(n=0;n<e.length;n++)ym(e[n])}}function Vl(e,n){var t=e.stateNode;if(t===null)return null;var a=t[et]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(k(231,n,typeof t));return t}var sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qf=!1;if(sa)try{var dl={};Object.defineProperty(dl,"passive",{get:function(){qf=!0}}),window.addEventListener("test",dl,dl),window.removeEventListener("test",dl,dl)}catch{qf=!1}var Ra=null,oh=null,zu=null;function ey(){if(zu)return zu;var e,n=oh,t=n.length,a,r="value"in Ra?Ra.value:Ra.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var u=t-e;for(a=1;a<=u&&n[t-a]===r[i-a];a++);return zu=r.slice(e,1<a?1-a:void 0)}function Cu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ru(){return!0}function gm(){return!1}function $n(e){function n(t,a,r,i,u){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ru:gm,this.isPropagationStopped=gm,this}return Fe(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ru)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ru)},persist:function(){},isPersistent:ru}),n}var er={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ro=$n(er),ms=Fe({},er,{view:0,detail:0}),Bx=$n(ms),Pc,Ic,hl,Mo=Fe({},ms,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ch,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==hl&&(hl&&e.type==="mousemove"?(Pc=e.screenX-hl.screenX,Ic=e.screenY-hl.screenY):Ic=Pc=0,hl=e),Pc)},movementY:function(e){return"movementY"in e?e.movementY:Ic}}),bm=$n(Mo),Ux=Fe({},Mo,{dataTransfer:0}),Hx=$n(Ux),Lx=Fe({},ms,{relatedTarget:0}),Gc=$n(Lx),Yx=Fe({},er,{animationName:0,elapsedTime:0,pseudoElement:0}),qx=$n(Yx),kx=Fe({},er,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Kx=$n(kx),Px=Fe({},er,{data:0}),xm=$n(Px),Ix={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $x(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Vx[e])?!!n[e]:!1}function ch(){return $x}var Qx=Fe({},ms,{key:function(e){if(e.key){var n=Ix[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Cu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ch,charCode:function(e){return e.type==="keypress"?Cu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Cu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Zx=$n(Qx),Xx=Fe({},Mo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sm=$n(Xx),Fx=Fe({},er,{submitter:0}),Jx=$n(Fx),Wx=Fe({},ms,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ch}),eS=$n(Wx),nS=Fe({},er,{propertyName:0,elapsedTime:0,pseudoElement:0}),tS=$n(nS),aS=Fe({},Mo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),rS=$n(aS),iS=Fe({},er,{newState:0,oldState:0,source:0}),lS=$n(iS),sS=[9,13,27,32],fh=sa&&"CompositionEvent"in window,Ol=null;sa&&"documentMode"in document&&(Ol=document.documentMode);var uS=sa&&"TextEvent"in window&&!Ol,ny=sa&&(!fh||Ol&&8<Ol&&11>=Ol),wm=" ",Em=!1;function ty(e,n){switch(e){case"keyup":return sS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ay(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ui=!1;function oS(e,n){switch(e){case"compositionend":return ay(n);case"keypress":return n.which!==32?null:(Em=!0,wm);case"textInput":return e=n.data,e===wm&&Em?null:e;default:return null}}function cS(e,n){if(ui)return e==="compositionend"||!fh&&ty(e,n)?(e=ey(),zu=oh=Ra=null,ui=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ny&&n.locale!=="ko"?null:n.data;default:return null}}var fS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!fS[e.type]:n==="textarea"}function ry(e,n,t,a){si?bi?bi.push(a):bi=[a]:si=a,n=go(n,"onChange"),0<n.length&&(t=new Ro("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Nl=null,$l=null;function dS(e){W1(e,0)}function Bo(e){var n=wl(e);if(Qp(n))return e}function zm(e,n){if(e==="change")return n}var iy=!1;if(sa){var Vc;if(sa){var $c="oninput"in document;if(!$c){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),$c=typeof Cm.oninput=="function"}Vc=$c}else Vc=!1;iy=Vc&&(!document.documentMode||9<document.documentMode)}function _m(){Nl&&(Nl.detachEvent("onpropertychange",ly),$l=Nl=null)}function ly(e){if(e.propertyName==="value"&&Bo($l)){var n=[];ry(n,$l,e,uh(e)),Wp(dS,n)}}function hS(e,n,t){e==="focusin"?(_m(),Nl=n,$l=t,Nl.attachEvent("onpropertychange",ly)):e==="focusout"&&_m()}function mS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bo($l)}function vS(e,n){if(e==="click")return Bo(n)}function pS(e,n){if(e==="input"||e==="change")return Bo(n)}function yS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var dt=typeof Object.is=="function"?Object.is:yS;function Ql(e,n){if(dt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!Uf.call(n,r)||!dt(e[r],n[r]))return!1}return!0}function kf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Om(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Nm(e,n){var t=Om(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Om(t)}}function sy(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?sy(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function uy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=kf(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=kf(e.document)}return n}function dh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var gS=sa&&"documentMode"in document&&11>=document.documentMode,oi=null,Kf=null,jl=null,Pf=!1;function jm(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Pf||oi==null||oi!==kf(a)||(a=oi,"selectionStart"in a&&dh(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),jl&&Ql(jl,a)||(jl=a,a=go(Kf,"onSelect"),0<a.length&&(n=new Ro("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=oi)))}function vr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var ci={animationend:vr("Animation","AnimationEnd"),animationiteration:vr("Animation","AnimationIteration"),animationstart:vr("Animation","AnimationStart"),transitionrun:vr("Transition","TransitionRun"),transitionstart:vr("Transition","TransitionStart"),transitioncancel:vr("Transition","TransitionCancel"),transitionend:vr("Transition","TransitionEnd")},Qc={},oy={};sa&&(oy=document.createElement("div").style,"AnimationEvent"in window||(delete ci.animationend.animation,delete ci.animationiteration.animation,delete ci.animationstart.animation),"TransitionEvent"in window||delete ci.transitionend.transition);function kr(e){if(Qc[e])return Qc[e];if(!ci[e])return e;var n=ci[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in oy)return Qc[e]=n[t];return e}var cy=kr("animationend"),fy=kr("animationiteration"),dy=kr("animationstart"),bS=kr("transitionrun"),xS=kr("transitionstart"),SS=kr("transitioncancel"),hy=kr("transitionend"),my=new Map,If="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");If.push("scrollEnd");function At(e,n){my.set(e,n),qr(n,[e])}var wS=0;function ua(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Dt.identifierPrefix;var t=wS++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Dm(e){if(e==null||typeof e=="string")return e;var n=null,t=Ci;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function ma(e,n){return e=Dm(e),n=Dm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Xu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},yt=[],fi=0,hh=0;function Uo(){for(var e=fi,n=hh=fi=0;n<e;){var t=yt[n];yt[n++]=null;var a=yt[n];yt[n++]=null;var r=yt[n];yt[n++]=null;var i=yt[n];if(yt[n++]=null,a!==null&&r!==null){var u=a.pending;u===null?r.next=r:(r.next=u.next,u.next=r),a.pending=r}i!==0&&vy(t,r,i)}}function Ho(e,n,t,a){yt[fi++]=e,yt[fi++]=n,yt[fi++]=t,yt[fi++]=a,hh|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function mh(e,n,t,a){return Ho(e,n,t,a),Fu(e)}function Kr(e,n){return Ho(e,null,null,n),Fu(e)}function vy(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-ct(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function Fu(e){if(50<ql)throw ql=0,Uu=null,Error(k(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var di={};function ES(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fn(e,n,t,a){return new ES(e,n,t,a)}function vh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ia(e,n){var t=e.alternate;return t===null?(t=Fn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function py(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function _u(e,n,t,a,r,i){var u=0;if(a=e,typeof a=="function")vh(a)&&(u=1);else if(typeof a=="string")u=Fw(e,t,Gt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Df:return e=Fn(31,t,n,r),e.elementType=Df,e.lanes=i,e;case ii:return Tr(t.children,r,i,n);case Rp:u=8,r|=24;break;case Of:return e=Fn(12,t,n,r|2),e.elementType=Of,e.lanes=i,e;case Nf:return e=Fn(13,t,n,r),e.elementType=Nf,e.lanes=i,e;case jf:return e=Fn(19,t,n,r),e.elementType=jf,e.lanes=i,e;case cx:case Af:return e=r|32,e=Fn(30,t,n,e),e.elementType=Af,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case kt:u=10;break e;case Mp:u=9;break e;case th:u=11;break e;case ah:u=14;break e;case Oa:u=16,a=null;break e}u=29,t=Error(k(130,e===null?"null":typeof e,"")),a=null}return n=Fn(u,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function Tr(e,n,t,a){return e=Fn(7,e,a,n),e.lanes=t,e}function Zc(e,n,t){return e=Fn(6,e,null,n),e.lanes=t,e}function yy(e){var n=Fn(18,null,null,0);return n.stateNode=e,n}function Xc(e,n,t){return n=Fn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Am=new WeakMap;function St(e,n){if(typeof e=="object"&&e!==null){var t=Am.get(e);return t!==void 0?t:(n={value:e,source:n,stack:om(n)},Am.set(e,n),n)}return{value:e,source:n,stack:om(n)}}var hi=[],mi=0,Ju=null,Zl=0,gt=[],bt=0,Qa=null,Pt=1,It="";function ta(e,n){hi[mi++]=Zl,hi[mi++]=Ju,Ju=e,Zl=n}function gy(e,n,t){gt[bt++]=Pt,gt[bt++]=It,gt[bt++]=Qa,Qa=e;var a=Pt;e=It;var r=32-ct(a)-1;a&=~(1<<r),t+=1;var i=32-ct(n)+r;if(30<i){var u=r-r%5;i=(a&(1<<u)-1).toString(32),a>>=u,r-=u,Pt=1<<32-ct(n)+r|t<<r|a,It=i+e}else Pt=1<<i|t<<r|a,It=e}function Lo(e){e.return!==null&&(ta(e,1),gy(e,1,0))}function ph(e){for(;e===Ju;)Ju=hi[--mi],hi[mi]=null,Zl=hi[--mi],hi[mi]=null;for(;e===Qa;)Qa=gt[--bt],gt[bt]=null,It=gt[--bt],gt[bt]=null,Pt=gt[--bt],gt[bt]=null}function by(e,n){gt[bt++]=Pt,gt[bt++]=It,gt[bt++]=Qa,Pt=n.id,It=n.overflow,Qa=e}var On=null,en=null,Oe=!1,Ya=null,wt=!1,Gf=Error(k(519));function Za(e){var n=Error(k(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xl(St(n,e)),Gf}function Rm(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Dn]=e,n[et]=a,t){case"dialog":je("cancel",n),je("close",n);break;case"iframe":case"object":case"embed":je("load",n);break;case"video":case"audio":for(t=0;t<es.length;t++)je(es[t],n);break;case"source":je("error",n);break;case"img":case"image":case"link":je("error",n),je("load",n);break;case"details":je("toggle",n);break;case"input":je("invalid",n),Zp(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":je("invalid",n);break;case"textarea":je("invalid",n),Fp(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||ng(n.textContent,t)?(a.popover!=null&&(je("beforetoggle",n),je("toggle",n)),a.onScroll!=null&&je("scroll",n),a.onScrollEnd!=null&&je("scrollend",n),a.onClick!=null&&(n.onclick=Kt),n=!0):n=!1,n||Za(e,!0)}function Wu(e){for(On=e.return;On;)switch(On.tag){case 5:case 31:case 13:wt=!1;return;case 27:case 3:wt=!0;return;default:On=On.return}}function Xr(e){if(e!==On)return!1;if(!Oe)return Wu(e),Oe=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Nd(e.type,e.memoizedProps)),t=!t),t&&en&&Za(e),Wu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));en=_v(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));en=_v(e)}else n===27?(n=en,nr(e.type)?(e=Rd,Rd=null,en=e):en=n):en=On?Et(e.stateNode.nextSibling):null;return!0}function jr(){en=On=null,Oe=!1}function Fc(){var e=Ya;return e!==null&&(Zn===null?Zn=e:Zn.push.apply(Zn,e),Ya=null),e}function Xl(e){Ya===null?Ya=[e]:Ya.push(e)}var Vf=Zt(null),Pr=null,ra=null;function Ma(e,n,t){tn(Vf,n._currentValue),n._currentValue=t}function la(e){e._currentValue=Vf.current,Rn(Vf)}function Ou(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function $f(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var u=r.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=r;for(var m=0;m<n.length;m++)if(f.context===n[m]){i.lanes|=t,f=i.alternate,f!==null&&(f.lanes|=t),Ou(i.return,t,e),a||(u=null);break e}i=f.next}}else if(r.tag===18){if(u=r.return,u===null)throw Error(k(341));u.lanes|=t,i=u.alternate,i!==null&&(i.lanes|=t),Ou(u,t,e),u=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,u=r.alternate,u!==null&&(u.lanes|=t),Ou(r.return,t,e),u=r.child,u=u!==null?u.sibling:null):u=r.child;if(u!==null)u.return=r;else for(u=r;u!==null;){if(u===e){u=null;break}if(r=u.sibling,r!==null){r.return=u.return,u=r;break}u=u.return}r=u}}function Dr(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var u=r.alternate;if(u===null)throw Error(k(387));if(u=u.memoizedProps,u!==null){var f=r.type;dt(r.pendingProps.value,u.value)||(e!==null?e.push(f):e=[f])}}else if(r===Gu.current){if(u=r.alternate,u===null)throw Error(k(387));u.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Hi):e=[Hi])}r=r.return}return e!==null&&$f(n,e,t,a),n.flags|=262144,e!==null}function eo(e){for(e=e.firstContext;e!==null;){if(!dt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ar(e){Pr=e,ra=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function An(e){return xy(Pr,e)}function iu(e,n){return Pr===null&&Ar(e),xy(e,n)}function xy(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},ra===null){if(e===null)throw Error(k(308));ra=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ra=ra.next=n;return t}var TS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},zS=wn.unstable_scheduleCallback,CS=wn.unstable_NormalPriority,pn={$$typeof:kt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yh(){return{controller:new TS,data:new Map,refCount:0}}function vs(e){e.refCount--,e.refCount===0&&zS(CS,function(){e.controller.abort()})}function Mm(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var El=null;function _S(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Dl=null,Qf=0,Rr=0,xi=null;function OS(e,n){if(Dl===null){var t=Dl=[];Qf=0,Rr=Gh(),xi={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Qf++,n.then(Bm,Bm),n}function Bm(){if(--Qf===0&&(El=null,Dl!==null)){xi!==null&&(xi.status="fulfilled");var e=Dl;Dl=null,Rr=0,xi=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function NS(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var Um=Se.S;Se.S=function(e,n){if(L1=ut(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&OS(e,n),El!==null)for(var t=Mi;t!==null;)Mm(t,El),t=t.next;if(t=e.types,t!==null){for(var a=Mi;a!==null;)Mm(a,t),a=a.next;if(Rr!==0){a=El,a===null&&(a=El=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}Um!==null&&Um(e,n)};var zr=Zt(null);function gh(){var e=zr.current;return e!==null?e:Xe.pooledCache}function Nu(e,n){n===null?tn(zr,zr.current):tn(zr,n.pool)}function Sy(){var e=gh();return e===null?null:{parent:pn._currentValue,pool:e}}var Vi=Error(k(460)),bh=Error(k(474)),Yo=Error(k(542)),no={then:function(){}};function Hm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function wy(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(Kt,Kt),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Ym(e),e===void 0&&!("reason"in n)?Error(k(600)):e;default:if(typeof n.status=="string")n.then(Kt,Kt);else{if(e=Xe,e!==null&&100<e.shellSuspendCounter)throw Error(k(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Ym(e),e}throw Cr=n,Vi}}function gr(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Cr=t,Vi):t}}var Cr=null;function Lm(){if(Cr===null)throw Error(k(459));var e=Cr;return Cr=null,e}function Ym(e){if(e===Vi||e===Yo)throw Error(k(483))}var Si=null,Fl=0;function lu(e){var n=Fl;return Fl+=1,Si===null&&(Si=[]),wy(Si,e,n)}function Ta(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function su(e,n){throw n.$$typeof===ox?Error(k(525)):(e=Object.prototype.toString.call(n),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Ey(e){function n(C,_){if(e){var N=C.deletions;N===null?(C.deletions=[_],C.flags|=16):N.push(_)}}function t(C,_){if(!e)return null;for(;_!==null;)n(C,_),_=_.sibling;return null}function a(C){for(var _=new Map;C!==null;)C.key===null?_.set(C.index,C):_.set(C.key,C),C=C.sibling;return _}function r(C,_){return C=ia(C,_),C.index=0,C.sibling=null,C}function i(C,_,N){return C.index=N,e?(N=C.alternate,N!==null?(N=N.index,N<_?(C.flags|=2,_):N):(C.flags|=134217730,_)):(C.flags|=1048576,_)}function u(C){return e&&C.alternate===null&&(C.flags|=134217730),C}function f(C,_,N,M){return _===null||_.tag!==6?(_=Zc(N,C.mode,M),_.return=C,_):(_=r(_,N),_.return=C,_)}function m(C,_,N,M){var Z=N.type;return Z===ii?(C=w(C,_,N.props.children,M,N.key),Ta(C,N),C):_!==null&&(_.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===Oa&&gr(Z)===_.type)?(_=r(_,N.props),Ta(_,N),_.return=C,_):(_=_u(N.type,N.key,N.props,null,C.mode,M),Ta(_,N),_.return=C,_)}function y(C,_,N,M){return _===null||_.tag!==4||_.stateNode.containerInfo!==N.containerInfo||_.stateNode.implementation!==N.implementation?(_=Xc(N,C.mode,M),_.return=C,_):(_=r(_,N.children||[]),_.return=C,_)}function w(C,_,N,M,Z){return _===null||_.tag!==7?(_=Tr(N,C.mode,M,Z),_.return=C,_):(_=r(_,N),_.return=C,_)}function z(C,_,N){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return _=Zc(""+_,C.mode,N),_.return=C,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Ws:return N=_u(_.type,_.key,_.props,null,C.mode,N),Ta(N,_),N.return=C,N;case xl:return _=Xc(_,C.mode,N),_.return=C,_;case Oa:return _=gr(_),z(C,_,N)}if(Sl(_)||fl(_))return _=Tr(_,C.mode,N,null),_.return=C,_;if(typeof _.then=="function")return z(C,lu(_),N);if(_.$$typeof===kt)return z(C,iu(C,_),N);su(C,_)}return null}function p(C,_,N,M){var Z=_!==null?_.key:null;if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return Z!==null?null:f(C,_,""+N,M);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case Ws:return N.key===Z?m(C,_,N,M):null;case xl:return N.key===Z?y(C,_,N,M):null;case Oa:return N=gr(N),p(C,_,N,M)}if(Sl(N)||fl(N))return Z!==null?null:w(C,_,N,M,null);if(typeof N.then=="function")return p(C,_,lu(N),M);if(N.$$typeof===kt)return p(C,_,iu(C,N),M);su(C,N)}return null}function S(C,_,N,M,Z){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return C=C.get(N)||null,f(_,C,""+M,Z);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Ws:return C=C.get(M.key===null?N:M.key)||null,m(_,C,M,Z);case xl:return C=C.get(M.key===null?N:M.key)||null,y(_,C,M,Z);case Oa:return M=gr(M),S(C,_,N,M,Z)}if(Sl(M)||fl(M))return C=C.get(N)||null,w(_,C,M,Z,null);if(typeof M.then=="function")return S(C,_,N,lu(M),Z);if(M.$$typeof===kt)return S(C,_,N,iu(_,M),Z);su(_,M)}return null}function D(C,_,N,M){for(var Z=null,J=null,X=_,F=_=0,oe=null;X!==null&&F<N.length;F++){X.index>F?(oe=X,X=null):oe=X.sibling;var ue=p(C,X,N[F],M);if(ue===null){X===null&&(X=oe);break}e&&X&&ue.alternate===null&&n(C,X),_=i(ue,_,F),J===null?Z=ue:J.sibling=ue,J=ue,X=oe}if(F===N.length)return t(C,X),Oe&&ta(C,F),Z;if(X===null){for(;F<N.length;F++)X=z(C,N[F],M),X!==null&&(_=i(X,_,F),J===null?Z=X:J.sibling=X,J=X);return Oe&&ta(C,F),Z}for(X=a(X);F<N.length;F++)oe=S(X,C,F,N[F],M),oe!==null&&(e&&(ue=oe.alternate,ue!==null&&X.delete(ue.key===null?F:ue.key)),_=i(oe,_,F),J===null?Z=oe:J.sibling=oe,J=oe);return e&&X.forEach(function(Ne){return n(C,Ne)}),Oe&&ta(C,F),Z}function j(C,_,N,M){if(N==null)throw Error(k(151));for(var Z=null,J=null,X=_,F=_=0,oe=null,ue=N.next();X!==null&&!ue.done;F++,ue=N.next()){X.index>F?(oe=X,X=null):oe=X.sibling;var Ne=p(C,X,ue.value,M);if(Ne===null){X===null&&(X=oe);break}e&&X&&Ne.alternate===null&&n(C,X),_=i(Ne,_,F),J===null?Z=Ne:J.sibling=Ne,J=Ne,X=oe}if(ue.done)return t(C,X),Oe&&ta(C,F),Z;if(X===null){for(;!ue.done;F++,ue=N.next())ue=z(C,ue.value,M),ue!==null&&(_=i(ue,_,F),J===null?Z=ue:J.sibling=ue,J=ue);return Oe&&ta(C,F),Z}for(X=a(X);!ue.done;F++,ue=N.next())ue=S(X,C,F,ue.value,M),ue!==null&&(e&&(oe=ue.alternate,oe!==null&&X.delete(oe.key===null?F:oe.key)),_=i(ue,_,F),J===null?Z=ue:J.sibling=ue,J=ue);return e&&X.forEach(function(an){return n(C,an)}),Oe&&ta(C,F),Z}function V(C,_,N,M){if(typeof N=="object"&&N!==null&&N.type===ii&&N.key===null&&N.props.ref===void 0&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case Ws:e:{for(var Z=N.key;_!==null;){if(_.key===Z){if(Z=N.type,Z===ii){if(_.tag===7){t(C,_.sibling),M=r(_,N.props.children),Ta(M,N),M.return=C,C=M;break e}}else if(_.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===Oa&&gr(Z)===_.type){t(C,_.sibling),M=r(_,N.props),Ta(M,N),M.return=C,C=M;break e}t(C,_);break}else n(C,_);_=_.sibling}N.type===ii?(M=Tr(N.props.children,C.mode,M,N.key),Ta(M,N),M.return=C,C=M):(M=_u(N.type,N.key,N.props,null,C.mode,M),Ta(M,N),M.return=C,C=M)}return u(C);case xl:e:{for(Z=N.key;_!==null;){if(_.key===Z)if(_.tag===4&&_.stateNode.containerInfo===N.containerInfo&&_.stateNode.implementation===N.implementation){t(C,_.sibling),M=r(_,N.children||[]),M.return=C,C=M;break e}else{t(C,_);break}else n(C,_);_=_.sibling}M=Xc(N,C.mode,M),M.return=C,C=M}return u(C);case Oa:return N=gr(N),V(C,_,N,M)}if(Sl(N))return D(C,_,N,M);if(fl(N)){if(Z=fl(N),typeof Z!="function")throw Error(k(150));return N=Z.call(N),j(C,_,N,M)}if(typeof N.then=="function")return V(C,_,lu(N),M);if(N.$$typeof===kt)return V(C,_,iu(C,N),M);su(C,N)}return typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint"?(N=""+N,_!==null&&_.tag===6?(t(C,_.sibling),M=r(_,N),M.return=C,C=M):(t(C,_),M=Zc(N,C.mode,M),M.return=C,C=M),u(C)):t(C,_)}return function(C,_,N,M){try{Fl=0;var Z=V(C,_,N,M);return Si=null,Z}catch(X){if(X===Vi||X===Yo)throw X;var J=Fn(29,X,null,C.mode);return J.lanes=M,J.return=C,J}finally{}}}var Mr=Ey(!0),Ty=Ey(!1),Na=!1;function xh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Zf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function qa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ka(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,qe&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=Fu(e),vy(e,null,t),n}return Ho(e,a,n,t),Fu(e)}function Al(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,kp(e,t)}}function Jc(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var u={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=u:i=i.next=u,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Xf=!1;function Rl(){if(Xf){var e=xi;if(e!==null)throw e}}function Ml(e,n,t,a){Xf=!1;var r=e.updateQueue;Na=!1;var i=r.firstBaseUpdate,u=r.lastBaseUpdate,f=r.shared.pending;if(f!==null){r.shared.pending=null;var m=f,y=m.next;m.next=null,u===null?i=y:u.next=y,u=m;var w=e.alternate;w!==null&&(w=w.updateQueue,f=w.lastBaseUpdate,f!==u&&(f===null?w.firstBaseUpdate=y:f.next=y,w.lastBaseUpdate=m))}if(i!==null){var z=r.baseState;u=0,w=y=m=null,f=i;do{var p=f.lane&-536870913,S=p!==f.lane;if(S?(Re&p)===p:(a&p)===p){p!==0&&p===Rr&&(Xf=!0),w!==null&&(w=w.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var D=e,j=f;p=n;var V=t;switch(j.tag){case 1:if(D=j.payload,typeof D=="function"){z=D.call(V,z,p);break e}z=D;break e;case 3:D.flags=D.flags&-65537|128;case 0:if(D=j.payload,p=typeof D=="function"?D.call(V,z,p):D,p==null)break e;z=Fe({},z,p);break e;case 2:Na=!0}}p=f.callback,p!==null&&(e.flags|=64,S&&(e.flags|=8192),S=r.callbacks,S===null?r.callbacks=[p]:S.push(p))}else S={lane:p,tag:f.tag,payload:f.payload,callback:f.callback,next:null},w===null?(y=w=S,m=z):w=w.next=S,u|=p;if(f=f.next,f===null){if(f=r.shared.pending,f===null)break;S=f,f=S.next,S.next=null,r.lastBaseUpdate=S,r.shared.pending=null}}while(!0);w===null&&(m=z),r.baseState=m,r.firstBaseUpdate=y,r.lastBaseUpdate=w,i===null&&(r.shared.lanes=0),Ja|=u,e.lanes=u,e.memoizedState=z}}function zy(e,n){if(typeof e!="function")throw Error(k(191,e));e.call(n)}function Cy(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)zy(t[e],n)}var Xa=Zt(null),to=Zt(0);function qm(e,n){e=da,tn(to,e),tn(Xa,n),da=e|n.baseLanes}function Ff(){tn(to,da),tn(Xa,Xa.current)}function Sh(){da=to.current,Rn(Xa),Rn(to)}var Un=Zt(null),Yn=null;function Ka(e){var n=e.alternate;tn(Mn,Mn.current&1),tn(Un,e),Yn===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(Yn=e)}function Jf(e){tn(Mn,Mn.current),tn(Un,e),Yn===null&&(Yn=e)}function _y(e){e.tag===22?(tn(Mn,Mn.current),tn(Un,e),Yn===null&&(Yn=e)):Pa()}function Pa(){tn(Mn,Mn.current),tn(Un,Un.current)}function it(e){Rn(Un),Yn===e&&(Yn=null),Rn(Mn)}var Mn=Zt(0);function Jl(e,n){tn(Un,Un.current),tn(Mn,n)}function wh(e){Rn(Mn),Rn(Un),Yn===e&&(Yn=null)}function ao(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Ad(t)||Zh(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var oa=0,_e=null,Qe=null,vn=null,ro=!1,wi=!1,Br=!1,io=0,Wl=0,Ei=null,jS=0;function fn(){throw Error(k(321))}function Eh(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!dt(e[t],n[t]))return!1;return!0}function Th(e,n,t,a,r,i){return oa=i,_e=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Se.H=e===null||e.memoizedState===null?r1:i1,Br=!1,i=t(a,r),Br=!1,wi&&(i=Ny(n,t,a,r)),Oy(e),i}function Oy(e){Se.H=lo;var n=Qe!==null&&Qe.next!==null;if(oa=0,vn=Qe=_e=null,ro=!1,Wl=0,Ei=null,n)throw Error(k(300));e===null||yn||(e=e.dependencies,e!==null&&eo(e)&&(yn=!0))}function Ny(e,n,t,a){_e=e;var r=0;do{if(wi&&(Ei=null),Wl=0,wi=!1,25<=r)throw Error(k(301));if(r+=1,vn=Qe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Se.H=LS,i=n(t,a)}while(wi);return i}function DS(){var e=Se.H,n=e.useState()[0];return n=typeof n.then=="function"?ps(n):n,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(_e.flags|=1024),n}function zh(){var e=io!==0;return io=0,e}function Ch(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function _h(e){if(ro){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ro=!1}oa=0,vn=Qe=_e=null,wi=!1,Wl=io=0,Ei=null}function Gn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?_e.memoizedState=vn=e:vn=vn.next=e,vn}function mn(){if(Qe===null){var e=_e.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var n=vn===null?_e.memoizedState:vn.next;if(n!==null)vn=n,Qe=e;else{if(e===null)throw _e.alternate===null?Error(k(467)):Error(k(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},vn===null?_e.memoizedState=vn=e:vn=vn.next=e}return vn}function qo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ps(e){var n=Wl;return Wl+=1,Ei===null&&(Ei=[]),e=wy(Ei,e,n),n=_e,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,Se.H=n===null||n.memoizedState===null?r1:i1),e}function ko(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ps(e);if(e.$$typeof===dx)return;if(e.$$typeof===kt)return An(e)}throw Error(k(438,String(e)))}function Oh(e){var n=null,t=_e.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=_e.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=qo(),_e.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=fx;return n.index++,t}function ca(e,n){return typeof n=="function"?n(e):n}function ju(e){var n=mn();return Nh(n,Qe,e)}function Nh(e,n,t){var a=e.queue;if(a===null)throw Error(k(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var u=r.next;r.next=i.next,i.next=u}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var f=u=null,m=null,y=n,w=!1;do{var z=y.lane&-536870913;if(z!==y.lane?(Re&z)===z:(oa&z)===z){var p=y.revertLane;if(p===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),z===Rr&&(w=!0);else if((oa&p)===p){y=y.next,p===Rr&&(w=!0);continue}else z={lane:0,revertLane:y.revertLane,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},m===null?(f=m=z,u=i):m=m.next=z,_e.lanes|=p,Ja|=p;z=y.action,Br&&t(i,z),i=y.hasEagerState?y.eagerState:t(i,z)}else p={lane:z,revertLane:y.revertLane,gesture:y.gesture,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},m===null?(f=m=p,u=i):m=m.next=p,_e.lanes|=z,Ja|=z;y=y.next}while(y!==null&&y!==n);if(m===null?u=i:m.next=f,!dt(i,e.memoizedState)&&(yn=!0,w&&(t=xi,t!==null)))throw t;e.memoizedState=i,e.baseState=u,e.baseQueue=m,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Wc(e){var n=mn(),t=n.queue;if(t===null)throw Error(k(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var u=r=r.next;do i=e(i,u.action),u=u.next;while(u!==r);dt(i,n.memoizedState)||(yn=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function jy(e,n,t){var a=_e,r=mn(),i=Oe;if(i){if(t===void 0)throw Error(k(407));t=t()}else t=n();var u=!dt((Qe||r).memoizedState,t);if(u&&(r.memoizedState=t,yn=!0),r=r.queue,jh(Ry.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||u||vn!==null&&(vn.memoizedState.tag&1)!==0,ji(e?9:8,{destroy:void 0},Ay.bind(null,a,r,t,n),null),e){if(a.flags|=2048,Xe===null)throw Error(k(349));i||oa&127||Dy(a,n,t)}return t}function Dy(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=_e.updateQueue,n===null?(n=qo(),_e.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Ay(e,n,t,a){n.value=t,n.getSnapshot=a,My(n)&&By(e)}function Ry(e,n,t){return t(function(){My(n)&&By(e)})}function My(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!dt(e,t)}catch{return!0}}function By(e){var n=Kr(e,2);n!==null&&Jn(n,e,2)}function Wf(e){var n=Gn();if(typeof e=="function"){var t=e;if(e=t(),Br){Aa(!0);try{t()}finally{Aa(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:e},n}function Uy(e,n,t,a){return e.baseState=t,Nh(e,Qe,typeof a=="function"?a:ca)}function AS(e,n,t,a,r){if(Po(e))throw Error(k(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};Se.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,Hy(n,i)):(i.next=t.next,n.pending=t.next=i)}}function Hy(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=Se.T,u={};u.types=i!==null?i.types:null,Se.T=u;try{var f=t(r,a),m=Se.S;m!==null&&m(u,f),km(e,n,f)}catch(y){ed(e,n,y)}finally{i!==null&&u.types!==null&&(i.types=u.types),Se.T=i}}else try{i=t(r,a),km(e,n,i)}catch(y){ed(e,n,y)}}function km(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Km(e,n,a)},function(a){return ed(e,n,a)}):Km(e,n,t)}function Km(e,n,t){n.status="fulfilled",n.value=t,Ly(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,Hy(e,t)))}function ed(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,Ly(n),n=n.next;while(n!==a)}e.action=null}function Ly(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Yy(e,n){return n}function Pm(e,n){if(Oe){var t=Xe.formState;if(t!==null){e:{var a=_e;if(Oe){if(en){n:{for(var r=en,i=wt;r.nodeType!==8;){if(!i){r=null;break n}if(r=Et(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){en=Et(r.nextSibling),a=r.data==="F!";break e}}Za(a)}a=!1}a&&(n=t[0])}}return t=Gn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yy,lastRenderedState:n},t.queue=a,t=n1.bind(null,_e,a),a.dispatch=t,a=Wf(!1),i=Mh.bind(null,_e,!1,a.queue),a=Gn(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=AS.bind(null,_e,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function Im(e){var n=mn();return qy(n,Qe,e)}function qy(e,n,t){if(n=Nh(e,n,Yy)[0],e=ju(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=ps(n)}catch(u){throw u===Vi?Yo:u}else a=n;n=mn();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(_e.flags|=2048,ji(9,{destroy:void 0},RS.bind(null,r,t),null)),[a,i,e]}function RS(e,n){e.action=n}function Gm(e){var n=mn(),t=Qe;if(t!==null)return qy(n,t,e);mn(),n=n.memoizedState,t=mn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function ji(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=_e.updateQueue,n===null&&(n=qo(),_e.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function ky(){return mn().memoizedState}function Du(e,n,t,a){var r=Gn();_e.flags|=e,r.memoizedState=ji(1|n,{destroy:void 0},t,a===void 0?null:a)}function Ko(e,n,t,a){var r=mn();a=a===void 0?null:a;var i=r.memoizedState.inst;Qe!==null&&a!==null&&Eh(a,Qe.memoizedState.deps)?r.memoizedState=ji(n,i,t,a):(_e.flags|=e,r.memoizedState=ji(1|n,i,t,a))}function Vm(e,n){Du(8390656,8,e,n)}function jh(e,n){Ko(2048,8,e,n)}function MS(e){_e.flags|=4;var n=_e.updateQueue;if(n===null)n=qo(),_e.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function Ky(e){var n=mn().memoizedState;return MS({ref:n,nextImpl:e}),function(){if(qe&2)throw Error(k(440));return n.impl.apply(void 0,arguments)}}function Py(e,n){return Ko(4,2,e,n)}function Iy(e,n){return Ko(4,4,e,n)}function Gy(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Vy(e,n,t){t=t!=null?t.concat([e]):null,Ko(4,4,Gy.bind(null,n,e),t)}function Dh(){}function $y(e,n){var t=mn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&Eh(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function Qy(e,n){var t=mn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&Eh(n,a[1]))return a[0];if(a=e(),Br){Aa(!0);try{e()}finally{Aa(!1)}}return t.memoizedState=[a,n],a}function Ah(e,n,t){return t===void 0||oa&1073741824&&!(Re&261930)?e.memoizedState=n:(e.memoizedState=t,e=q1(),_e.lanes|=e,Ja|=e,t)}function Zy(e,n,t,a){return dt(t,n)?t:Xa.current!==null?(e=Ah(e,t,a),dt(e,n)||(yn=!0),e):!(oa&106)||oa&1073741824&&!(Re&261930)?(yn=!0,e.memoizedState=t):(e=q1(),_e.lanes|=e,Ja|=e,n)}function Xy(e,n,t,a,r){var i=ke.p;ke.p=i!==0&&8>i?i:8;var u=Se.T,f={};f.types=u!==null?u.types:null,Se.T=f,Mh(e,!1,n,t);try{var m=r(),y=Se.S;if(y!==null&&y(f,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var w=NS(m,a);Bl(e,n,w,ft(e))}else Bl(e,n,a,ft(e))}catch(z){Bl(e,n,{then:function(){},status:"rejected",reason:z},ft())}finally{ke.p=i,u!==null&&f.types!==null&&(u.types=f.types),Se.T=u}}function BS(){}function nd(e,n,t,a){if(e.tag!==5)throw Error(k(476));var r=Fy(e).queue;Xy(e,r,n,Er,t===null?BS:function(){return Jy(e),t(a)})}function Fy(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Er,baseState:Er,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:Er},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Jy(e){var n=Fy(e);n.next===null&&(n=e.alternate.memoizedState),Bl(e,n.next.queue,{},ft())}function Rh(){return An(Hi)}function Wy(){return mn().memoizedState}function e1(){return mn().memoizedState}function US(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=ft();e=qa(t);var a=ka(n,e,t);a!==null&&(Jn(a,n,t),Al(a,n,t)),n={cache:yh()},e.payload=n;return}n=n.return}}function HS(e,n,t){var a=ft();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Po(e)?t1(n,t):(t=mh(e,n,t,a),t!==null&&(Jn(t,e,a),a1(t,n,a)))}function n1(e,n,t){var a=ft();Bl(e,n,t,a)}function Bl(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Po(e))t1(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var u=n.lastRenderedState,f=i(u,t);if(r.hasEagerState=!0,r.eagerState=f,dt(f,u))return Ho(e,n,r,0),Xe===null&&Uo(),!1}catch{}finally{}if(t=mh(e,n,r,a),t!==null)return Jn(t,e,a),a1(t,n,a),!0}return!1}function Mh(e,n,t,a){if(a={lane:2,revertLane:Gh(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Po(e)){if(n)throw Error(k(479))}else n=mh(e,t,a,2),n!==null&&Jn(n,e,2)}function Po(e){var n=e.alternate;return e===_e||n!==null&&n===_e}function t1(e,n){wi=ro=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function a1(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,kp(e,t)}}var lo={readContext:An,use:ko,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useLayoutEffect:fn,useInsertionEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useSyncExternalStore:fn,useId:fn,useHostTransitionStatus:fn,useFormState:fn,useActionState:fn,useOptimistic:fn,useMemoCache:fn,useCacheRefresh:fn,useEffectEvent:fn},r1={readContext:An,use:ko,useCallback:function(e,n){return Gn().memoizedState=[e,n===void 0?null:n],e},useContext:An,useEffect:Vm,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,Du(4194308,4,Gy.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Du(4194308,4,e,n)},useInsertionEffect:function(e,n){Du(4,2,e,n)},useMemo:function(e,n){var t=Gn();n=n===void 0?null:n;var a=e();if(Br){Aa(!0);try{e()}finally{Aa(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=Gn();if(t!==void 0){var r=t(n);if(Br){Aa(!0);try{t(n)}finally{Aa(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=HS.bind(null,_e,e),[a.memoizedState,e]},useRef:function(e){var n=Gn();return e={current:e},n.memoizedState=e},useState:function(e){e=Wf(e);var n=e.queue,t=n1.bind(null,_e,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:Dh,useDeferredValue:function(e,n){var t=Gn();return Ah(t,e,n)},useTransition:function(){var e=Wf(!1);return e=Xy.bind(null,_e,e.queue,!0,!1),Gn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=_e,r=Gn();if(Oe){if(t===void 0)throw Error(k(407));t=t()}else{if(t=n(),Xe===null)throw Error(k(349));Re&127||Dy(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,Vm(Ry.bind(null,a,i,e),[e]),a.flags|=2048,ji(9,{destroy:void 0},Ay.bind(null,a,i,t,n),null),t},useId:function(){var e=Gn(),n=Xe.identifierPrefix;if(Oe){var t=It,a=Pt;t=(a&~(1<<32-ct(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=io++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=jS++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Rh,useFormState:Pm,useActionState:Pm,useOptimistic:function(e){var n=Gn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=Mh.bind(null,_e,!0,t),t.dispatch=n,[e,n]},useMemoCache:Oh,useCacheRefresh:function(){return Gn().memoizedState=US.bind(null,_e)},useEffectEvent:function(e){var n=Gn(),t={impl:e};return n.memoizedState=t,function(){if(qe&2)throw Error(k(440));return t.impl.apply(void 0,arguments)}}},i1={readContext:An,use:ko,useCallback:$y,useContext:An,useEffect:jh,useImperativeHandle:Vy,useInsertionEffect:Py,useLayoutEffect:Iy,useMemo:Qy,useReducer:ju,useRef:ky,useState:function(){return ju(ca)},useDebugValue:Dh,useDeferredValue:function(e,n){var t=mn();return Zy(t,Qe.memoizedState,e,n)},useTransition:function(){var e=ju(ca)[0],n=mn().memoizedState;return[typeof e=="boolean"?e:ps(e),n]},useSyncExternalStore:jy,useId:Wy,useHostTransitionStatus:Rh,useFormState:Im,useActionState:Im,useOptimistic:function(e,n){var t=mn();return Uy(t,Qe,e,n)},useMemoCache:Oh,useCacheRefresh:e1,useEffectEvent:Ky},LS={readContext:An,use:ko,useCallback:$y,useContext:An,useEffect:jh,useImperativeHandle:Vy,useInsertionEffect:Py,useLayoutEffect:Iy,useMemo:Qy,useReducer:Wc,useRef:ky,useState:function(){return Wc(ca)},useDebugValue:Dh,useDeferredValue:function(e,n){var t=mn();return Qe===null?Ah(t,e,n):Zy(t,Qe.memoizedState,e,n)},useTransition:function(){var e=Wc(ca)[0],n=mn().memoizedState;return[typeof e=="boolean"?e:ps(e),n]},useSyncExternalStore:jy,useId:Wy,useHostTransitionStatus:Rh,useFormState:Gm,useActionState:Gm,useOptimistic:function(e,n){var t=mn();return Qe!==null?Uy(t,Qe,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Oh,useCacheRefresh:e1,useEffectEvent:Ky};function ef(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:Fe({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var td={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=ft(),r=qa(a);r.payload=n,t!=null&&(r.callback=t),n=ka(e,r,a),n!==null&&(Jn(n,e,a),Al(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=ft(),r=qa(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=ka(e,r,a),n!==null&&(Jn(n,e,a),Al(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ft(),a=qa(t);a.tag=2,n!=null&&(a.callback=n),n=ka(e,a,t),n!==null&&(Jn(n,e,t),Al(n,e,t))}};function $m(e,n,t,a,r,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,u):n.prototype&&n.prototype.isPureReactComponent?!Ql(t,a)||!Ql(r,i):!0}function Qm(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&td.enqueueReplaceState(n,n.state,null)}function Ur(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=Fe({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function l1(e){Xu(e)}function s1(e){console.error(e)}function u1(e){Xu(e)}function so(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Zm(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function ad(e,n,t){return t=qa(t),t.tag=3,t.payload={element:null},t.callback=function(){so(e,n)},t}function o1(e){return e=qa(e),e.tag=3,e}function c1(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){Zm(n,t,a)}}var u=t.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Zm(n,t,a),typeof r!="function"&&(Ia===null?Ia=new Set([this]):Ia.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function YS(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&Dr(n,t,r,!0),t=Un.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Yn===null?po():t.alternate===null&&dn===0&&(dn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===no?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),uf(e,a,r)),!1;case 22:return t.flags|=65536,a===no?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),uf(e,a,r)),!1}throw Error(k(435,t.tag))}return uf(e,a,r),po(),!1}if(Oe)return n=Un.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==Gf&&(e=Error(k(422),{cause:a}),Xl(St(e,t)))):(a!==Gf&&(n=Error(k(423),{cause:a}),Xl(St(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=St(a,t),r=ad(e.stateNode,a,r),Jc(e,r),dn!==4&&(dn=2)),!1;var i=Error(k(520),{cause:a});if(i=St(i,t),Yl===null?Yl=[i]:Yl.push(i),dn!==4&&(dn=2),n===null)return!0;a=St(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=ad(t.stateNode,a,e),Jc(t,e),!1;case 1:if(n=t.type,i=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Ia===null||!Ia.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=o1(r),c1(r,e,t,a),Jc(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Bh=Error(k(461)),yn=!1;function xn(e,n,t,a){n.child=e===null?Ty(n,null,t,a):Mr(n,e.child,t,a)}function Xm(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var u={};for(var f in a)f!=="ref"&&(u[f]=a[f])}else u=a;return Ar(n),a=Th(e,n,t,u,i,r),f=zh(),e!==null&&!yn?(Ch(e,n,r),fa(e,n,r)):(Oe&&f&&Lo(n),n.flags|=1,xn(e,n,a,r),n.child)}function Fm(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!vh(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,f1(e,n,i,a,r)):(e=_u(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!Hh(e,r)){var u=i.memoizedProps;if(t=t.compare,t=t!==null?t:Ql,t(u,a)&&e.ref===n.ref)return fa(e,n,r)}return n.flags|=1,e=ia(i,a),e.ref=n.ref,e.return=n,n.child=e}function f1(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(Ql(i,a)&&e.ref===n.ref)if(yn=!1,n.pendingProps=a=i,Hh(e,r))e.flags&131072&&(yn=!0);else return n.lanes=e.lanes,fa(e,n,r)}return rd(e,n,t,a,r)}function d1(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return Jm(e,n,i,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Nu(n,i!==null?i.cachePool:null),i!==null?qm(n,i):Ff(),_y(n);else return a=n.lanes=536870912,Jm(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(Nu(n,i.cachePool),qm(n,i),Pa(),n.memoizedState=null):(e!==null&&Nu(n,null),Ff(),Pa());return xn(e,n,r,t),n.child}function Ul(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Jm(e,n,t,a,r){var i=gh();return i=i===null?null:{parent:pn._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&Nu(n,null),Ff(),_y(n),e!==null&&Dr(e,n,a,!0),n.childLanes=r,null}function Au(e,n){return n=Io({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Wm(e,n,t){return Mr(n,e.child,null,t),e=Au(n,n.pendingProps),e.flags|=2,it(n),n.memoizedState=null,e}function qS(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Oe){if(a.mode==="hidden")return e=Au(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ul(null,e);if(Jf(n),(e=en)?(e=fg(e,wt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Qa!==null?{id:Pt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},t=yy(e),t.return=n,n.child=t,On=n,en=null)):e=null,e===null)throw Za(n);return n.lanes=536870912,null}return Au(n,a)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(Jf(n),r)if(n.flags&256)n.flags&=-257,n=Wm(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(k(558));else if(yn||Dr(e,n,t,!1),r=(t&e.childLanes)!==0,yn||r){if(Xa.current===null){if(a=Xe,a!==null&&(u=Kp(a,t),u!==0&&u!==i.retryLane))throw i.retryLane=u,Kr(e,u),Jn(a,e,u),Bh;po()}n=Wm(e,n,t)}else e=i.treeContext,en=Et(u.nextSibling),On=n,Oe=!0,Ya=null,wt=!1,e!==null&&by(n,e),n=Au(n,a),n.flags|=134221824;return n}return e=ia(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function ei(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(k(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function rd(e,n,t,a,r){return Ar(n),t=Th(e,n,t,a,void 0,r),a=zh(),e!==null&&!yn?(Ch(e,n,r),fa(e,n,r)):(Oe&&a&&Lo(n),n.flags|=1,xn(e,n,t,r),n.child)}function ev(e,n,t,a,r,i){return Ar(n),n.updateQueue=null,t=Ny(n,a,t,r),Oy(e),a=zh(),e!==null&&!yn?(Ch(e,n,i),fa(e,n,i)):(Oe&&a&&Lo(n),n.flags|=1,xn(e,n,t,i),n.child)}function nv(e,n,t,a,r){if(Ar(n),n.stateNode===null){var i=di,u=t.contextType;typeof u=="object"&&u!==null&&(i=An(u)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=td,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},xh(n),u=t.contextType,i.context=typeof u=="object"&&u!==null?An(u):di,i.state=n.memoizedState,u=t.getDerivedStateFromProps,typeof u=="function"&&(ef(n,t,u,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&td.enqueueReplaceState(i,i.state,null),Ml(n,a,i,r),Rl(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var f=n.memoizedProps,m=Ur(t,f);i.props=m;var y=i.context,w=t.contextType;u=di,typeof w=="object"&&w!==null&&(u=An(w));var z=t.getDerivedStateFromProps;w=typeof z=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=n.pendingProps!==f,w||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||y!==u)&&Qm(n,i,a,u),Na=!1;var p=n.memoizedState;i.state=p,Ml(n,a,i,r),Rl(),y=n.memoizedState,f||p!==y||Na?(typeof z=="function"&&(ef(n,t,z,a),y=n.memoizedState),(m=Na||$m(n,t,m,a,p,y,u))?(w||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=y),i.props=a,i.state=y,i.context=u,a=m):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,Zf(e,n),u=n.memoizedProps,w=Ur(t,u),i.props=w,z=n.pendingProps,p=i.context,y=t.contextType,m=di,typeof y=="object"&&y!==null&&(m=An(y)),f=t.getDerivedStateFromProps,(y=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==z||p!==m)&&Qm(n,i,a,m),Na=!1,p=n.memoizedState,i.state=p,Ml(n,a,i,r),Rl();var S=n.memoizedState;u!==z||p!==S||Na||e!==null&&e.dependencies!==null&&eo(e.dependencies)?(typeof f=="function"&&(ef(n,t,f,a),S=n.memoizedState),(w=Na||$m(n,t,w,a,p,S,m)||e!==null&&e.dependencies!==null&&eo(e.dependencies))?(y||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,S,m),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,S,m)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=S),i.props=a,i.state=S,i.context=m,a=w):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,ei(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=Mr(n,e.child,null,r),n.child=Mr(n,null,t,r)):xn(e,n,t,r),n.memoizedState=i.state,e=n.child):e=fa(e,n,r),e}function tv(e,n,t,a){return jr(),n.flags|=256,xn(e,n,t,a),n.child}var id={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ld(e){return{baseLanes:e,cachePool:Sy()}}function sd(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=st),e}function h1(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(Mn.current&2)!==0),u&&(r=!0,n.flags&=-129),u=(n.flags&32)!==0,n.flags&=-33,e===null){if(Oe){if(r?Ka(n):Pa(),(e=en)?(e=fg(e,wt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Qa!==null?{id:Pt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},t=yy(e),t.return=n,n.child=t,On=n,en=null)):e=null,e===null)throw Za(n);return Zh(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(Pa(),r=n.mode,i=Io({mode:"hidden",children:i},r),a=Tr(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=ld(t),a.childLanes=sd(e,u,t),n.memoizedState=id,Ul(null,a)):(Ka(n),Uh(n,i))}var f=e.memoizedState;if(f!==null){var m=f.dehydrated;if(m!==null)return kS(e,n,i,u,a,m,f,t)}return r?(Pa(),r=a.fallback,i=n.mode,f=e.child,m=f.sibling,a=ia(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&1206910976,m!==null?r=ia(m,r):(r=Tr(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,Ul(null,a),a=n.child,r=e.child.memoizedState,r===null?r=ld(t):(i=r.cachePool,i!==null?(f=pn._currentValue,i=i.parent!==f?{parent:f,pool:f}:i):i=Sy(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=sd(e,u,t),n.memoizedState=id,Ul(e.child,a)):(Ka(n),t=e.child,e=t.sibling,t=ia(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(u=n.deletions,u===null?(n.deletions=[e],n.flags|=16):u.push(e)),n.child=t,n.memoizedState=null,t)}function Uh(e,n){return n=Io({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Io(e,n){return e=Fn(22,e,null,n),e.lanes=0,e}function uu(e,n,t){return Mr(n,e.child,null,t),e=Uh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function kS(e,n,t,a,r,i,u,f){if(t)return n.flags&256?(Ka(n),n.flags&=-257,uu(e,n,f)):n.memoizedState!==null?(Pa(),n.child=e.child,n.flags|=128,null):(Pa(),i=r.fallback,u=n.mode,r=Io({mode:"visible",children:r.children},u),i=Tr(i,u,f,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,Mr(n,e.child,null,f),r=n.child,r.memoizedState=ld(f),r.childLanes=sd(e,a,f),n.memoizedState=id,Ul(null,r));if(Ka(n),Zh(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(r=Error(k(419)),r.stack="",r.digest=a,Xl({value:r,source:null,stack:null})),uu(e,n,f)}if(yn||Dr(e,n,f,!1),a=(f&e.childLanes)!==0,yn||a){if(Xa.current!==null)return uu(e,n,f);if(a=Xe,a!==null&&(r=Kp(a,f),r!==0&&r!==u.retryLane))throw u.retryLane=r,Kr(e,r),Jn(a,e,r),Bh;return Ad(i)||po(),uu(e,n,f)}return Ad(i)?(n.flags|=192,n.child=e.child,null):(e=u.treeContext,en=Et(i.nextSibling),On=n,Oe=!0,Ya=null,wt=!1,e!==null&&by(n,e),n=Uh(n,r.children),n.flags|=134221824,n)}function av(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Ou(e.return,n,t)}function rv(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&ao(t)===null&&(n=e),e=e.sibling}return n}function ou(e,n,t,a,r,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=t,u.tailMode=r,u.treeForkCount=i)}function nf(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function ud(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var u=Mn.current;if(n.flags&128)return Jl(n,u),null;var f=(u&2)!==0;if(f?(u=u&1|2,n.flags|=128):u&=1,Jl(n,u),r==="backwards"&&e!==null?(nf(e),xn(e,n,a,t),nf(e)):xn(e,n,a,t),a=Oe?Zl:0,!f&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&av(e,t,n);else if(e.tag===19)av(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=rv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,nf(n)),ou(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&ao(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}ou(n,!0,t,null,i,a);break;case"together":ou(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=rv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),ou(n,!1,r,t,i,a)}return n.child}function iv(e,n,t){var a=n.pendingProps;return Ma(n,n.type,a.value),xn(e,n,a.children,t),n.child}function fa(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Ja|=n.lanes,!(t&n.childLanes))if(e!==null){if(Dr(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(k(153));if(n.child!==null){for(e=n.child,t=ia(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=ia(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Hh(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&eo(e)))}function KS(e,n,t){switch(n.tag){case 3:Vu(n,n.stateNode.containerInfo),Ma(n,pn,e.memoizedState.cache),jr();break;case 27:case 5:Bf(n);break;case 4:Vu(n,n.stateNode.containerInfo);break;case 10:Ma(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Jf(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ka(n),n.flags|=128,null;a=Dr(e,n,t,!1);var r=n.child.childLanes;return a||t&r?h1(e,n,t):(Ka(n),e=fa(e,n,t),e!==null?e.sibling:null)}Ka(n);break;case 19:if(n.flags&128)return ud(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(Dr(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return ud(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Jl(n,Mn.current),a)break;return null;case 22:return n.lanes=0,d1(e,n,t,n.pendingProps);case 24:Ma(n,pn,e.memoizedState.cache)}return fa(e,n,t)}function m1(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)yn=!0;else{if(!Hh(e,t)&&!(n.flags&128))return yn=!1,KS(e,n,t);yn=!!(e.flags&131072)}else yn=!1,Oe&&n.flags&1048576&&gy(n,Zl,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=gr(n.elementType),n.type=e,typeof e=="function")vh(e)?(a=Ur(e,a),n.tag=1,n=nv(null,n,e,a,t)):(n.tag=0,n=rd(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===th){n.tag=11,n=Xm(null,n,e,a,t);break e}else if(r===ah){n.tag=14,n=Fm(null,n,e,a,t);break e}else if(r===kt){n.tag=10,n.type=e,n=iv(null,n,t);break e}}throw n=Rf(e)||e,Error(k(306,n,""))}}return n;case 0:return rd(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=Ur(a,n.pendingProps),nv(e,n,a,r,t);case 3:e:{if(Vu(n,n.stateNode.containerInfo),e===null)throw Error(k(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,Zf(e,n),Ml(n,a,null,t);var u=n.memoizedState;if(a=u.cache,Ma(n,pn,a),a!==i.cache&&$f(n,[pn],t,!0),Rl(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=tv(e,n,a,t);break e}else if(a!==r){r=St(Error(k(424)),n),Xl(r),n=tv(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(en=Et(e.firstChild),On=n,Oe=!0,Ya=null,wt=!0,t=Ty(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(jr(),a===r){n=fa(e,n,t);break e}xn(e,n,a,t)}n=n.child}return n;case 26:return ei(e,n),e===null?(t=jv(n.type,null,n.pendingProps,null))?n.memoizedState=t:Oe||(n.stateNode=ag(n.type,n.pendingProps,La.current,n)):n.memoizedState=jv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Bf(n),e===null&&Oe&&(a=n.stateNode=dg(n.type,n.pendingProps,La.current),On=n,wt=!0,r=en,nr(n.type)?(Rd=r,en=Et(a.firstChild)):en=r),xn(e,n,n.pendingProps.children,t),ei(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Oe&&((r=a=en)&&(a=Uw(a,n.type,n.pendingProps,wt),a!==null?(n.stateNode=a,On=n,en=Et(a.firstChild),wt=!1,r=!0):r=!1),r||Za(n)),Bf(n),r=n.type,i=n.pendingProps,u=e!==null?e.memoizedProps:null,a=i.children,Nd(r,i)?a=null:u!==null&&Nd(r,u)&&(n.flags|=32),n.memoizedState!==null&&(r=Th(e,n,DS,null,null,t),Hi._currentValue=r),ei(e,n),xn(e,n,a,t),n.child;case 6:return e===null&&Oe&&((e=t=en)&&(t=Hw(t,n.pendingProps,wt),t!==null?(n.stateNode=t,On=n,en=null,e=!0):e=!1),e||Za(n)),null;case 13:return h1(e,n,t);case 4:return Vu(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Mr(n,null,a,t):xn(e,n,a,t),n.child;case 11:return Xm(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,ei(e,n),xn(e,n,a,t),n.child;case 8:return xn(e,n,n.pendingProps.children,t),n.child;case 12:return xn(e,n,n.pendingProps.children,t),n.child;case 10:return iv(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Ar(n),r=An(r),a=a(r),n.flags|=1,xn(e,n,a,t),n.child;case 14:return Fm(e,n,n.type,n.pendingProps,t);case 15:return f1(e,n,n.type,n.pendingProps,t);case 19:return ud(e,n,t);case 31:return qS(e,n,t);case 22:return d1(e,n,t,n.pendingProps);case 24:return Ar(n),a=An(pn),e===null?(r=gh(),r===null&&(r=Xe,i=yh(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},xh(n),Ma(n,pn,r)):(e.lanes&t&&(Zf(e,n),Ml(n,null,null,t),Rl()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),Ma(n,pn,a)):(a=i.cache,Ma(n,pn,a),a!==r.cache&&$f(n,[pn],t,!0))),xn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:Oe&&Lo(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:ei(e,n),xn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(k(156,n.tag))}function na(e){e.flags|=4}function tf(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?Rv(n,a):Rv(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(P1())e.flags|=8192;else throw Cr=no,bh}else e.flags&=-16777217}function lv(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!pg(n))if(P1())e.flags|=8192;else throw Cr=no,bh}function cu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Yp():536870912,e.lanes|=n,Di|=n)}function ml(e,n){if(!Oe)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function We(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function PS(e,n,t){var a=n.pendingProps;switch(ph(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),la(pn),_i(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Xr(n)?na(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Fc())),We(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(na(n),i!==null?(We(n),lv(n,i)):(We(n),tf(n,r,null,a,t))):i?i!==e.memoizedState?(na(n),We(n),lv(n,i)):(We(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&na(n),We(n),tf(n,r,e,a,t)),null;case 27:if($u(n),t=La.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&na(n);else{if(!a){if(n.stateNode===null)throw Error(k(166));return We(n),n.subtreeFlags&=-33554433,null}e=Gt.current,Xr(n)?Rm(n):(e=dg(r,a,t),n.stateNode=e,na(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if($u(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&na(n);else{if(!a){if(n.stateNode===null)throw Error(k(166));return We(n),n.subtreeFlags&=-33554433,null}if(i=Gt.current,Xr(n))Rm(n);else{var u=ts(La.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(r,{is:a.is}):u.createElement(r)}}i[Dn]=n,i[et]=a;e:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break e;for(;u.sibling===null;){if(u.return===null||u.return===n)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=i;e:switch(Bn(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&na(n)}}return We(n),n.subtreeFlags&=-33554433,tf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&na(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(k(166));if(e=La.current,Xr(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=On,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Dn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||ng(e.nodeValue,t)),e||Za(n,!0)}else e=ts(e).createTextNode(a),e[Dn]=n,n.stateNode=e}return We(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Xr(n),t!==null){if(e===null){if(!a)throw Error(k(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(557));e[Dn]=n}else jr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;We(n),e=!1}else t=Fc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(it(n),n):(it(n),null);if(n.flags&128)throw Error(k(558))}return We(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Xr(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(k(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(k(317));r[Dn]=n}else jr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;We(n),r=!1}else r=Fc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(it(n),n):(it(n),null)}return it(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),cu(n,n.updateQueue),We(n),null);case 4:return _i(),e===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return la(n.type),We(n),null;case 19:if(wh(n),a=n.memoizedState,a===null)return We(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)ml(a,!1);else{if(dn!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=ao(e),i!==null){for(n.flags|=128,ml(a,!1),e=i.updateQueue,n.updateQueue=e,cu(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)py(t,e),t=t.sibling;return Jl(n,Mn.current&1|2),Oe&&ta(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&ut()>mo&&(n.flags|=128,r=!0,ml(a,!1),n.lanes=4194304)}else{if(!r)if(e=ao(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,cu(n,e),ml(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!Oe)return We(n),null}else 2*ut()-a.renderingStartTime>mo&&t!==536870912&&(n.flags|=128,r=!0,ml(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=ut(),e.sibling=null,i=Mn.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||Oe?Jl(n,i):(t=i,tn(Un,n),tn(Mn,t),Yn===null&&(Yn=n)),Oe&&ta(n,a.treeForkCount),e}return We(n),null;case 22:case 23:return it(n),Sh(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),t=n.updateQueue,t!==null&&cu(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Rn(zr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),la(pn),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(k(156,n.tag))}function IS(e,n){switch(ph(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return la(pn),_i(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return $u(n),null;case 31:if(n.memoizedState!==null){if(it(n),n.alternate===null)throw Error(k(340));jr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(it(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(k(340));jr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return wh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return _i(),null;case 10:return la(n.type),null;case 22:case 23:return it(n),Sh(),e!==null&&Rn(zr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return la(pn),null;case 25:return null;default:return null}}function v1(e,n){switch(ph(n),n.tag){case 3:la(pn),_i();break;case 26:case 27:case 5:$u(n);break;case 4:_i();break;case 31:n.memoizedState!==null&&it(n);break;case 13:it(n);break;case 19:wh(n);break;case 10:la(n.type);break;case 22:case 23:it(n),Sh(),e!==null&&Rn(zr);break;case 24:la(pn)}}function ys(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,u=t.inst;a=i(),u.destroy=a}t=t.next}while(t!==r)}}catch(f){Ve(n,n.return,f)}}function Fa(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var u=a.inst,f=u.destroy;if(f!==void 0){u.destroy=void 0,r=n;var m=t,y=f;try{y()}catch(w){Ve(r,m,w)}}}a=a.next}while(a!==i)}}catch(w){Ve(n,n.return,w)}}function p1(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{Cy(n,t)}catch(a){Ve(e,e.return,a)}}}function y1(e,n,t){t.props=Ur(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Ve(e,n,a)}}function Ht(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=ua(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=lg(i)),a=r.ref;break;case 7:if(e.stateNode===null){var u=new ht(e);Wn(e.child,!1,Mw,u,void 0,void 0),e.stateNode=u}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(f){Ve(e,n,f)}}function jn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Ve(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Ve(e,n,r)}else t.current=null}function uo(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)cg(e.stateNode,n[t])}function sv(e){for(var n=e.return;n!==null&&(Yh(n)&&cg(e.stateNode,n.stateNode),!Lh(n));)n=n.return}function Hl(e){for(var n=e.return;n!==null&&(Yh(n)&&Bw(e.stateNode,n.stateNode),!Lh(n));)n=n.return}function Lh(e){return e.tag===5||e.tag===3||e.tag===27}function Yh(e){return e&&e.tag===7&&e.stateNode!==null}function od(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Ve(e,e.return,r)}}function af(e,n,t){try{var a=e.stateNode;pw(a,e.type,t,n),a[et]=n}catch(r){Ve(e,e.return,r)}}function g1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&nr(e.type)||e.tag===4}function rf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||g1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&nr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function cd(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Kt)),uo(e,a),He=!0;else if(r!==4&&(r===27&&(uo(e,a),a=null,nr(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(cd(e,n,t,a),e=e.sibling;e!==null;)cd(e,n,t,a),e=e.sibling}function oo(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),uo(e,a),He=!0;else if(r!==4&&(r===27&&(uo(e,a),a=null,nr(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(oo(e,n,t,a),e=e.sibling;e!==null;)oo(e,n,t,a),e=e.sibling}function b1(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Bn(n,a,t),n[Dn]=e,n[et]=t}catch(i){Ve(e,e.return,i)}}var co=!1,lt=null;function uv(e){(e.tag===30||e.subtreeFlags&33554432)&&(co=!0)}var qt=null;function ov(){var e=qt;return qt=null,e}var Xn=0;function $i(e,n,t,a,r){return Xn=0,x1(e.child,n,t,a,r)}function x1(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(a!==null){var f=jd(u);a.push(f),f.view&&(i=!0)}else i||jd(u).view&&(i=!0);co=!0,rg(u,Xn===0?n:n+"_"+Xn,t),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||x1(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function $t(e,n){for(;e!==null;)e.tag===5?ig(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||$t(e.child,n)),e=e.sibling}function Ru(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ru(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(k(544));var t=n.name;n=ma(n.default,n.share),n!=="none"&&($i(e,t,n,null,!1)||$t(e.child,!1))}e=e.sibling}}function fd(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=ua(a,t),i=ma(a.default,t.paired?a.share:a.enter);i!=="none"?$i(e,r,i,null,!1)?(Ru(e),t.paired||n||Ai(e,a.onEnter)):$t(e.child,!1):Ru(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)fd(e,n),e=e.sibling;else Ru(e)}function dd(e){if(lt!==null&&lt.size!==0){var n=lt;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=ma(t.default,t.share);if(i!=="none"&&($i(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,Ai(e,t.onShare)):$t(e.child,!1)),n.delete(a),n.size===0)break}}}dd(e)}e=e.sibling}}}function hd(e){if(e.tag===30){var n=e.memoizedProps,t=ua(n,e.stateNode),a=lt!==null?lt.get(t):void 0,r=ma(n.default,a!==void 0?n.share:n.exit);r!=="none"&&($i(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,lt.delete(t),Ai(e,n.onShare)):Ai(e,n.onExit):$t(e.child,!1)),lt!==null&&dd(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)hd(e),e=e.sibling;else lt!==null&&dd(e)}function S1(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=ua(n,e.stateNode);n=ma(n.default,n.update),e.flags&=-5,n!=="none"&&$i(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&S1(e);e=e.sibling}}function md(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,$t(e.child,!1))}md(e)}e=e.sibling}}function Mu(e){if(e.tag===30)e.stateNode.paired=null,$t(e.child,!1),md(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Mu(e),e=e.sibling;else md(e)}function w1(e){for(e=e.child;e!==null;)e.tag===30?$t(e.child,!1):e.subtreeFlags&33554432&&w1(e),e=e.sibling}function qh(e,n,t,a,r,i,u){for(var f=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(i!==null&&Xn<i.length){var y=i[Xn],w=jd(m);(y.view||w.view)&&(f=!0);var z;if(z=(e.flags&4)===0)if(w.clip)z=!0;else{z=y.rect;var p=w.rect;z=z.y!==p.y||z.x!==p.x||z.height!==p.height||z.width!==p.width}z&&(e.flags|=4),w.abs?w=!y.abs:(y=y.rect,w=w.rect,w=y.height!==w.height||y.width!==w.width),w&&(e.flags|=32)}else e.flags|=32;e.flags&4&&rg(m,Xn===0?t:t+"_"+Xn,r),f&&e.flags&4||(qt===null&&(qt=[]),qt.push(m,Xn===0?a:a+"_"+Xn,n.memoizedProps)),Xn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&u?e.flags|=n.flags&32:qh(e,n.child,t,a,r,i,u)&&(f=!0));n=n.sibling}return f}function E1(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=ua(t,a),i=ma(t.default,t.update),u;u=e.memoizedState,e.memoizedState=null,a=e;var f=e.child;Xn=0,r=qh(a,f,r,r,i,u,!1),e.flags&4&&r&&Ai(e,t.onUpdate)}else e.subtreeFlags&33554432&&E1(e);e=e.sibling}}var zn=!1,Pe=!1,Mt=!1,lf=!1,cv=typeof WeakSet=="function"?WeakSet:Set,Cn=null,Bt=!1,Tl=!1,fo=!1,vd=!1;function GS(e,n,t){if(e=e.containerInfo,_d=Li,e=uy(e),dh(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,u=r.focusNode;r=r.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break e}var f=0,m=-1,y=-1,w=0,z=0,p=e,S=null;n:for(;;){for(var D;p!==a||i!==0&&p.nodeType!==3||(m=f+i),p!==u||r!==0&&p.nodeType!==3||(y=f+r),p.nodeType===3&&(f+=p.nodeValue.length),(D=p.firstChild)!==null;)S=p,p=D;for(;;){if(p===e)break n;if(S===a&&++w===i&&(m=f),S===u&&++z===r&&(y=f),(D=p.nextSibling)!==null)break;p=S,S=p.parentNode}p=D}a=m===-1||y===-1?null:{start:m,end:y}}else a=null}a=a||{start:0,end:0}}else a=null;for(Od={focusedElem:e,selectionRange:a},Li=!1,t=(t&335544064)===t,Cn=n,n=t?9270:1024;Cn!==null;){if(e=Cn,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&hd(a[i]);if(e.alternate===null&&e.flags&2)t&&uv(e),fu(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&hd(a),fu(t);continue}else if(a!==null&&a.memoizedState!==null){t&&uv(e),fu(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,Cn=a):(t&&S1(e),fu(t))}}lt=null}function fu(e){for(;Cn!==null;){var n=Cn,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var u=Ur(n.type,r);t=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(f){Ve(n,n.return,f)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Dd(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Dd(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=ua(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=ma(r.default,r.update),r!=="none"&&$i(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(k(163))}if(a=n.sibling,a!==null){a.return=n.return,Cn=a;break}Cn=n.return}}function T1(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ut(e,t),a&4&&ys(5,t);break;case 1:if(Ut(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(u){Ve(t,t.return,u)}else{var r=Ur(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(u){Ve(t,t.return,u)}}a&64&&p1(t),a&512&&Ht(t,t.return);break;case 3:if(Ut(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{Cy(e,n)}catch(u){Ve(t,t.return,u)}}break;case 27:n===null&&a&4&&b1(t);case 26:case 5:Ut(e,t),n===null&&a&4&&od(t),a&512&&Ht(t,t.return);break;case 12:Ut(e,t);break;case 31:Ut(e,t),a&4&&O1(e,t);break;case 13:Ut(e,t),a&4&&N1(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=aw.bind(null,t),Lw(e,t))));break;case 22:if(a=t.memoizedState!==null||zn,!a){var i=n!==null&&n.memoizedState!==null||Pe;n=zn,r=Pe,zn=a,(Pe=i)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),Ot(e,t,a)):Ut(e,t),zn=n,Pe=r}break;case 30:Ut(e,t),a&512&&Ht(t,t.return);break;case 7:a&512&&Ht(t,t.return);default:Ut(e,t)}}function pd(e,n){for(e=e.child;e!==null;)z1(e,n),e=e.sibling}function z1(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(m){Ve(e,e.return,m)}yd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,He=!0}catch(m){Ve(e,e.return,m)}break;case 18:try{var f=e.stateNode;n?Tv(f,!0):Tv(e.stateNode,!1)}catch(m){Ve(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&pd(e,n);break;default:pd(e,n)}}function yd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:z1(t,a);break e;case 22:t.memoizedState===null&&yd(t,a);break e;default:yd(t,a)}}e=e.sibling}}function C1(e){var n=e.alternate;n!==null&&(e.alternate=null,C1(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ao(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var sn=null,Qn=!1;function _t(e,n,t){for(t=t.child;t!==null;)_1(e,n,t),t=t.sibling}function _1(e,n,t){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount(cs,t)}catch{}switch(t.tag){case 26:Pe||jn(t,n),_t(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Pe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Pe||jn(t,n),Hl(t);var a=sn,r=Qn;nr(t.type)&&(sn=t.stateNode,Qn=!1),_t(e,n,t),hg(t.stateNode,t.type,t.memoizedProps),sn=a,Qn=r;break;case 5:Pe||jn(t,n),Hl(t);case 6:if(t.tag===6&&Hl(t),a=sn,r=Qn,sn=null,_t(e,n,t),sn=a,Qn=r,sn!==null)if(Qn)try{(sn.nodeType===9?sn.body:sn.nodeName==="HTML"?sn.ownerDocument.body:sn).removeChild(t.stateNode),He=!0}catch(i){Ve(t,n,i)}else try{sn.removeChild(t.stateNode),He=!0}catch(i){Ve(t,n,i)}break;case 18:sn!==null&&(Qn?(e=sn,Ev(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Yi(e)):Ev(sn,t.stateNode));break;case 4:a=sn,r=Qn,sn=t.stateNode.containerInfo,Qn=!0,_t(e,n,t),sn=a,Qn=r;break;case 0:case 11:case 14:case 15:Fa(2,t,n),Pe||Fa(4,t,n),_t(e,n,t);break;case 1:Pe||(jn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&y1(t,n,a)),_t(e,n,t);break;case 21:_t(e,n,t);break;case 22:Pe=(a=Pe)||t.memoizedState!==null,_t(e,n,t),Pe=a;break;case 30:jn(t,n),_t(e,n,t);break;case 7:Pe||jn(t,n),_t(e,n,t);break;default:_t(e,n,t)}}function O1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Yi(e)}catch(t){Ve(n,n.return,t)}}}function N1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Yi(e)}catch(t){Ve(n,n.return,t)}}function VS(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new cv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new cv),n;default:throw Error(k(435,e.tag))}}function du(e,n){var t=VS(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=rw.bind(null,e,a);a.then(r,r)}})}function Pn(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],u=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 27:if(nr(m.type)){sn=m.stateNode,Qn=!1;break e}break;case 5:sn=m.stateNode,Qn=!1;break e;case 3:case 4:sn=m.stateNode.containerInfo,Qn=!0;break e}m=m.return}if(sn===null)throw Error(k(160));_1(u,f,i),sn=null,Qn=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)j1(n,e,t),n=n.sibling}var Nt=null;function j1(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}Pn(n,e,t),In(e),r&4&&(Fa(3,e,e.return),ys(3,e),Fa(5,e,e.return));break;case 1:Pn(n,e,t),In(e),r&512&&(Pe||a===null||jn(a,a.return)),r&64&&zn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=Nt,Pn(n,e,t),In(e),r&512&&(Pe||a===null||jn(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(zn)e.stateNode=ag(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[hs]||a[Dn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Bn(a,n,t),a[Dn]=e,_n(a),n=a;break e;case"link":if(i=Av("link","href",r).get(n+(t.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(u,1);break n}}a=r.createElement(n),Bn(a,n,t),r.head.appendChild(a);break;case"meta":if(i=Av("meta","content",r).get(n+(t.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(u,1);break n}}a=r.createElement(n),Bn(a,n,t),r.head.appendChild(a);break;default:throw Error(k(468,n))}a[Dn]=e,_n(a),n=a}e.stateNode=n}else zn||Md(i,e.type,e.stateNode);else e.stateNode=Dv(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Pe||n.parentNode.removeChild(n)):r.count--,t===null?zn||Md(i,e.type,e.stateNode):Dv(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&af(e,e.memoizedProps,a.memoizedProps);break;case 27:Pn(n,e,t),In(e),r&512&&(Pe||a===null||jn(a,a.return)),a!==null&&r&4&&af(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=Mt,Mt=!1,Pn(n,e,t),Mt=i,In(e),r&512&&(Pe||a===null||jn(a,a.return)),e.flags&32){n=e.stateNode;try{Ni(n,""),He=!0}catch(w){Ve(e,e.return,w)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,af(e,n,a!==null?a.memoizedProps:n)),r&1024&&(lf=!0);break;case 6:if(Pn(n,e,t),In(e),r&4){if(e.stateNode===null)throw Error(k(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,He=!0}catch(w){Ve(e,e.return,w)}}break;case 3:if(He=!1,Lu=null,i=Nt,Nt=as(n.containerInfo),Pn(n,e,t),Nt=i,In(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Yi(n.containerInfo)}catch(w){Ve(e,e.return,w)}lf&&(lf=!1,D1(e)),He=!1;break;case 4:r=Mt,Mt=zn,a=vm(),i=Nt,Nt=as(e.stateNode.containerInfo),Pn(n,e,t),In(e),Nt=i,He&&Tl&&(fo=!0),He=a,Mt=r;break;case 12:Pn(n,e,t),In(e);break;case 31:Pn(n,e,t),In(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,du(e,n)));break;case 13:Pn(n,e,t),In(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Go=ut()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,du(e,n)));break;case 22:i=e.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var f=zn,m=Pe,y=Mt;zn=f||i,Mt=y||i,Pe=m||u,Pn(n,e,t),Pe=m,Mt=y,zn=f,In(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||u||zn||Pe||(n=u||Pe,t=zn,a=Pe,zn=i||zn,Pe=n,Ca(e,2),zn=t,Pe=a),!i&&Mt||pd(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,du(e,t))));break;case 19:Pn(n,e,t),In(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,du(e,n)));break;case 30:r&512&&(Pe||a===null||jn(a,a.return)),r=vm(),i=Tl,u=(t&335544064)===t,f=e.memoizedProps,Tl=u&&ma(f.default,f.update)!=="none",Pn(n,e,t),In(e),u&&a!==null&&He&&(e.flags|=4),Tl=i,He=r;break;case 21:break;case 7:r&512&&(Pe||a===null||jn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Pn(n,e,t),In(e)}}function In(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(g1(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(Yh(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(Lh(r))break;r=r.return}var u=a;if(t==null)throw Error(k(160));switch(t.tag){case 27:var f=t.stateNode,m=rf(e);oo(e,m,f,u);break;case 5:var y=t.stateNode;t.flags&32&&(Ni(y,""),t.flags&=-33);var w=rf(e);oo(e,w,y,u);break;case 3:case 4:var z=t.stateNode.containerInfo,p=rf(e);cd(e,p,z,u);break;default:throw Error(k(161))}}catch(S){Ve(e,e.return,S)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function D1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;D1(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Li=!0,n.reset(),Li=!1),e=e.sibling}}function Fr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)A1(n,e),n=n.sibling;else E1(n)}function A1(e,n){var t=e.alternate;if(t===null)fd(e,!1);else switch(e.tag){case 3:if(vd=Bt=!1,ov(),Fr(n,e),!Bt&&!fo){if(e=qt,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];ig(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),vd=!0}qt=null;break;case 5:Fr(n,e);break;case 4:a=Bt,Bt=!1,Fr(n,e),Bt&&(fo=!0),Bt=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?fd(e,!1):Fr(n,e));break;case 30:a=Bt,r=ov(),Bt=!1,Fr(n,e),Bt&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;n=ua(i,u),u=ua(t.memoizedProps,u);var f=ma(i.default,i.update);f==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,Xn=0,n=qh(e,t,n,u,f,i,!0),Xn!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&n?(Ai(e,e.memoizedProps.onUpdate),qt=r):r!==null&&(r.push.apply(r,qt),qt=r),Bt=e.flags&32?!0:a;break;default:Fr(n,e)}}function Ut(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)T1(e,n.alternate,n),n=n.sibling}function Ca(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:Fa(4,t,t.return),Ca(t,a);break;case 1:jn(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&y1(t,t.return,r),Ca(t,a);break;case 27:a&2&&hg(t.stateNode,t.type,t.memoizedProps);case 5:jn(t,t.return),t.tag!==5&&t.tag!==27||Hl(t),Ca(t,a);break;case 6:Hl(t);break;case 26:jn(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Pe||r.parentNode.removeChild(r),Ca(t,a);break;case 22:t.memoizedState===null&&Ca(t,a);break;case 30:jn(t,t.return),Ca(t,a);break;case 7:jn(t,t.return);default:Ca(t,a)}e=e.sibling}}function Ot(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,u=i.flags,f=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:Ot(r,i,t),ys(4,i);break;case 1:if(Ot(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(w){Ve(a,a.return,w)}if(a=i,r=a.updateQueue,r!==null){var m=a.stateNode;try{var y=r.shared.hiddenCallbacks;if(y!==null)for(r.shared.hiddenCallbacks=null,r=0;r<y.length;r++)zy(y[r],m)}catch(w){Ve(a,a.return,w)}}f&&u&64&&p1(i),Ht(i,i.return);break;case 27:t&2&&b1(i);case 5:i.tag!==5&&i.tag!==27||sv(i),Ot(r,i,t),f&&a===null&&u&4&&od(i),Ht(i,i.return);break;case 6:sv(i);break;case 26:m=i.stateNode,i.memoizedState!==null||m===null||zn||Md(as(m.ownerDocument),i.type,m),Ot(r,i,t),f&&a===null&&u&4&&od(i),Ht(i,i.return);break;case 12:Ot(r,i,t);break;case 31:Ot(r,i,t),f&&u&4&&O1(r,i);break;case 13:Ot(r,i,t),f&&u&4&&N1(r,i);break;case 22:i.memoizedState===null&&Ot(r,i,t),Ht(i,i.return);break;case 30:Ot(r,i,t),Ht(i,i.return);break;case 7:Ht(i,i.return);default:Ot(r,i,t)}n=n.sibling}}function kh(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&vs(t))}function Kh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&vs(e))}function pt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)R1(e,n,t,a),n=n.sibling;else r&&w1(n)}function R1(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Mu(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:pt(e,n,t,a),i&2048&&ys(9,n);break;case 1:pt(e,n,t,a);break;case 3:pt(e,n,t,a),r&&vd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&vs(i)));break;case 12:if(i&2048){pt(e,n,t,a),i=n.stateNode;try{var u=n.memoizedProps,f=u.id,m=u.onPostCommit;typeof m=="function"&&m(f,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(y){Ve(n,n.return,y)}}else pt(e,n,t,a);break;case 31:pt(e,n,t,a);break;case 13:pt(e,n,t,a);break;case 23:break;case 22:u=n.stateNode,f=n.alternate,n.memoizedState!==null?(r&&f!==null&&f.memoizedState===null&&Mu(f),u._visibility&2?pt(e,n,t,a):Ll(e,n)):(r&&f!==null&&f.memoizedState!==null&&Mu(n),u._visibility&2?pt(e,n,t,a):(u._visibility|=2,ni(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&kh(f,n);break;case 24:pt(e,n,t,a),i&2048&&Kh(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&($t(i.child,!0),$t(n.child,!0))),pt(e,n,t,a);break;default:pt(e,n,t,a)}}function ni(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,u=n,f=t,m=a,y=u.flags;switch(u.tag){case 0:case 11:case 15:ni(i,u,f,m,r),ys(8,u);break;case 23:break;case 22:var w=u.stateNode;u.memoizedState!==null?w._visibility&2?ni(i,u,f,m,r):Ll(i,u):(w._visibility|=2,ni(i,u,f,m,r)),r&&y&2048&&kh(u.alternate,u);break;case 24:ni(i,u,f,m,r),r&&y&2048&&Kh(u.alternate,u);break;default:ni(i,u,f,m,r)}n=n.sibling}}function Ll(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:Ll(t,a),r&2048&&kh(a.alternate,a);break;case 24:Ll(t,a),r&2048&&Kh(a.alternate,a);break;default:Ll(t,a)}n=n.sibling}}var br=8192;function pr(e,n,t){if(e.subtreeFlags&br)for(e=e.child;e!==null;)M1(e,n,t),e=e.sibling}function M1(e,n,t){switch(e.tag){case 26:pr(e,n,t),e.flags&br&&(e.memoizedState!==null?Jw(t,Nt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Mv(t,e)));break;case 5:pr(e,n,t),e.flags&br&&(e=e.stateNode,(n&335544128)===n&&Mv(t,e));break;case 3:case 4:var a=Nt;Nt=as(e.stateNode.containerInfo),pr(e,n,t),Nt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=br,br=16777216,pr(e,n,t),br=a):pr(e,n,t));break;case 30:if(e.flags&br&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,lt===null&&(lt=new Map),lt.set(a,r)}pr(e,n,t);break;default:pr(e,n,t)}}function B1(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function vl(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Cn=a,H1(a,e)}B1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)U1(e),e=e.sibling}function U1(e){switch(e.tag){case 0:case 11:case 15:vl(e),e.flags&2048&&Fa(9,e,e.return);break;case 3:vl(e);break;case 12:vl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Bu(e)):vl(e);break;default:vl(e)}}function Bu(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Cn=a,H1(a,e)}B1(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Fa(8,n,n.return),Bu(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Bu(n));break;default:Bu(n)}e=e.sibling}}function H1(e,n){for(;Cn!==null;){var t=Cn;switch(t.tag){case 0:case 11:case 15:Fa(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:vs(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Cn=a;else e:for(t=e;Cn!==null;){a=Cn;var r=a.sibling,i=a.return;if(C1(a),a===t){Cn=null;break e}if(r!==null){r.return=i,Cn=r;break e}Cn=i}}}var $S={getCacheForType:function(e){var n=An(pn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return An(pn).controller.signal}},QS=typeof WeakMap=="function"?WeakMap:Map,qe=0,Xe=null,De=null,Re=0,Ie=0,at=null,Ba=!1,Qi=!1,Ph=!1,da=0,dn=0,Ja=0,_r=0,ho=0,st=0,Di=0,Yl=null,Zn=null,gd=!1,Go=0,L1=0,mo=1/0,vo=null,Ia=null,on=0,Dt=null,Hr=null,Vt=0,bd=0,xd=null,Y1=null,Ti=null,zi=null,Ci=null,ql=0,Uu=null;function ft(){return qe&2&&Re!==0?Re&-Re:Se.T!==null?Gh():Pp()}function q1(){if(st===0)if(!(Re&536870912)||Oe){var e=nu;nu<<=1,!(nu&3932160)&&(nu=262144),st=e}else st=536870912;return e=Un.current,e!==null&&(e.flags|=32),st}function Ai(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=lg(ua(e.memoizedProps,t))),zi===null&&(zi=[]),zi.push(n.bind(null,a))}}function Jn(e,n,t){(e===Xe&&(Ie===2||Ie===9)||e.cancelPendingCommit!==null)&&(Ri(e,0),Ua(e,Re,st,!1)),ds(e,t),(!(qe&2)||e!==Xe)&&(e===Xe&&(!(qe&2)&&(_r|=t),dn===4&&Ua(e,Re,st,!1)),Xt(e))}function k1(e,n,t){if(qe&6)throw Error(k(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||fs(e,n),r=a?FS(e,n):sf(e,n,!0),i=a;do{if(r===0){Qi&&!a&&Ua(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!ZS(t)){r=sf(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){n=u;e:{var f=e;r=Yl;var m=f.current.memoizedState.isDehydrated;if(m&&(Ri(f,u).flags|=256),u=sf(f,u,!1),u!==2&&u!==6){if(Ph&&!m){f.errorRecoveryDisabledLanes|=i,_r|=i,r=4;break e}i=Zn,Zn=r,i!==null&&(Zn===null?Zn=i:Zn.push.apply(Zn,i))}r=u}if(i=!1,r!==2)continue}}if(r===1){Ri(e,0),Ua(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(k(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ua(a,n,st,!Ba);break e;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(k(329))}if((n&62914560)===n&&(r=Go+300-ut(),10<r)){if(Ua(a,n,st,!Ba),Do(a,0,!0)!==0)break e;Vt=n,a.timeoutHandle=$h(fv.bind(null,a,t,Zn,vo,gd,n,st,_r,Di,Ba,i,"Throttled",-0,0),r);break e}fv(a,t,Zn,vo,gd,n,st,_r,Di,Ba,i,null,-0,0)}}break}while(!0);Xt(e)}function fv(e,n,t,a,r,i,u,f,m,y,w,z,p,S){e.timeoutHandle=-1;var D=n.subtreeFlags,j=(i&335544064)===i;if(z=null,(j||D&8192||(D&16785408)===16785408)&&(z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Kt},lt=null,M1(n,i,z),j&&(D=z,j=e.containerInfo,j=(j.nodeType===9?j:j.ownerDocument).__reactViewTransition,j!=null&&(D.count++,D.waitingForViewTransition=!0,D=rs.bind(D),j.finished.then(D,D))),D=(i&62914560)===i?Go-ut():(i&4194048)===i?L1-ut():0,D=Ww(z,D),D!==null)){Vt=i,e.cancelPendingCommit=D(hv.bind(null,e,n,i,t,a,r,u,f,m,y,w,z,null,p,S)),Ua(e,i,u,!y);return}hv(e,n,i,t,a,r,u,f,m,y,w,z)}function ZS(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!dt(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ua(e,n,t,a){n=Lp(e,n),n&=~ho,n&=~_r,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-ct(r),u=1<<i;a[i]=-1,r&=~u}t!==0&&qp(e,t,n)}function Vo(){return qe&6?!0:(gs(0),!1)}function Ih(){if(De!==null){if(Ie===0)var e=De.return;else e=De,ra=Pr=null,_h(e),Si=null,Fl=0,e=De;for(;e!==null;)v1(e.alternate,e),e=e.return;De=null}}function Ri(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,bw(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Vt=0,Ih(),Xe=e,De=t=ia(e.current,null),Re=n,Ie=0,at=null,Ba=!1,Qi=fs(e,n),Ph=!1,Di=st=ho=_r=Ja=dn=0,Zn=Yl=null,gd=!1,da=Lp(e,n),Uo(),t}function K1(e,n){_e=null,Se.H=lo,n===Vi||n===Yo?(n=Lm(),Ie=3):n===bh?(n=Lm(),Ie=4):Ie=n===Bh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,at=n,De===null&&(dn=1,so(e,St(n,e.current)))}function P1(){var e=Un.current;return e===null?!0:(Re&4194048)===Re?Yn===null:(Re&62914560)===Re||Re&536870912?e===Yn:!1}function I1(){var e=Se.H;return Se.H=lo,e===null?lo:e}function G1(){var e=Se.A;return Se.A=$S,e}function po(){dn=4,Ba||(Re&4194048)!==Re&&Un.current!==null||(Qi=!0),!(Ja&134217727)&&!(_r&134217727)||Xe===null||Ua(Xe,Re,st,!1)}function sf(e,n,t){var a=qe;qe|=2;var r=I1(),i=G1();(Xe!==e||Re!==n)&&(vo=null,Ri(e,n)),n=!1;var u=dn;e:do try{if(Ie!==0&&De!==null){var f=De,m=at;switch(Ie){case 8:Ih(),u=6;break e;case 3:case 2:case 9:case 6:Un.current===null&&(n=!0);var y=Ie;if(Ie=0,at=null,vi(e,f,m,y),t&&Qi){u=0;break e}break;default:y=Ie,Ie=0,at=null,vi(e,f,m,y)}}XS(),u=dn;break}catch(w){K1(e,w)}while(!0);return n&&e.shellSuspendCounter++,ra=Pr=null,qe=a,Se.H=r,Se.A=i,De===null&&(Xe=null,Re=0,Uo()),u}function XS(){for(;De!==null;)V1(De)}function FS(e,n){var t=qe;qe|=2;var a=I1(),r=G1();Xe!==e||Re!==n?(vo=null,mo=ut()+500,Ri(e,n)):Qi=fs(e,n);e:do try{if(Ie!==0&&De!==null){n=De;var i=at;n:switch(Ie){case 1:Ie=0,at=null,vi(e,n,i,1);break;case 2:case 9:if(Hm(i)){Ie=0,at=null,dv(n);break}n=function(){Ie!==2&&Ie!==9||Xe!==e||(Ie=7),Xt(e)},i.then(n,n);break e;case 3:Ie=7;break e;case 4:Ie=5;break e;case 7:Hm(i)?(Ie=0,at=null,dv(n)):(Ie=0,at=null,vi(e,n,i,7));break;case 5:var u=null;switch(De.tag){case 26:u=De.memoizedState;case 5:case 27:var f=De;if(u?pg(u):f.stateNode.complete){Ie=0,at=null;var m=f.sibling;if(m!==null)De=m;else{var y=f.return;y!==null?(De=y,$o(y)):De=null}break n}}Ie=0,at=null,vi(e,n,i,5);break;case 6:Ie=0,at=null,vi(e,n,i,6);break;case 8:Ih(),dn=6;break e;default:throw Error(k(462))}}JS();break}catch(w){K1(e,w)}while(!0);return ra=Pr=null,Se.H=a,Se.A=r,qe=t,De!==null?0:(Xe=null,Re=0,Uo(),dn)}function JS(){for(;De!==null&&!vx();)V1(De)}function V1(e){var n=m1(e.alternate,e,da);e.memoizedProps=e.pendingProps,n===null?$o(e):De=n}function dv(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=ev(t,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=ev(t,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:_h(n);var a=n;a===On&&(Oe?(Wu(a),a.tag===5&&a.stateNode!=null&&(en=a.stateNode)):(Wu(a),Oe=!0));default:v1(t,n),n=De=py(n,da),n=m1(t,n,da)}e.memoizedProps=e.pendingProps,n===null?$o(e):De=n}function vi(e,n,t,a){ra=Pr=null,_h(n),Si=null,Fl=0;var r=n.return;try{if(YS(e,r,n,t,Re)){dn=1,so(e,St(t,e.current)),De=null;return}}catch(i){if(r!==null)throw De=r,i;dn=1,so(e,St(t,e.current)),De=null;return}n.flags&32768?(Oe||a===1?e=!0:Qi||Re&536870912?e=!1:(Ba=e=!0,(a===2||a===9||a===3||a===6)&&(a=Un.current,a!==null&&a.tag===13&&(a.flags|=16384))),$1(n,e)):$o(n)}function $o(e){var n=e;do{if(n.flags&32768){$1(n,Ba);return}e=n.return;var t=PS(n.alternate,n,da);if(t!==null){De=t;return}if(n=n.sibling,n!==null){De=n;return}De=n=e}while(n!==null);dn===0&&(dn=5)}function $1(e,n){do{var t=IS(e.alternate,e);if(t!==null){t.flags&=32767,De=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){De=e;return}De=e=t}while(e!==null);dn=6,De=null}function hv(e,n,t,a,r,i,u,f,m,y,w,z){e.cancelPendingCommit=null;do Qo();while(on!==0);if(qe&6)throw Error(k(327));if(n!==null){if(n===e.current)throw Error(k(177));e===Xe&&(De=Xe=null,Re=0),Hr=n,Dt=e,Vt=t,xd=r,Y1=a,WS(e,n,t,u,f,m,z)}}function WS(e,n,t,a,r,i,u){var f=n.lanes|n.childLanes;if(bd=f,f|=hh,zx(e,t,f,a,r,i),zi=null,(t&335544064)===t?(Ci=_S(e),a=10262):(Ci=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,iw(Qu,function(){return Td(),null})):(e.callbackNode=null,e.callbackPriority=0),co=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=Se.T,Se.T=null,r=ke.p,ke.p=2,i=qe,qe|=4;try{GS(e,n,t)}finally{qe=i,ke.p=r,Se.T=a}}on=1,co?Ti=zw(u,e.containerInfo,Ci,Sd,wd,nw,Ed,Td,ew):(Sd(),wd(),Ed())}function ew(e){if(on!==0){var n=Dt.onRecoverableError;n(e,{componentStack:null})}}function nw(){on===3&&(on=0,A1(Hr,Dt),on=4)}function Sd(){if(on===1){on=0;var e=Dt,n=Hr,t=Vt,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=Se.T,Se.T=null;var r=ke.p;ke.p=2;var i=qe;qe|=4;try{Tl=fo=!1,j1(n,e,t),t=Od;var u=uy(e.containerInfo),f=t.focusedElem,m=t.selectionRange;if(u!==f&&f&&f.ownerDocument&&sy(f.ownerDocument.documentElement,f)){if(m!==null&&dh(f)){var y=m.start,w=m.end;if(w===void 0&&(w=y),"selectionStart"in f)f.selectionStart=y,f.selectionEnd=Math.min(w,f.value.length);else{var z=f.ownerDocument||document,p=z&&z.defaultView||window;if(p.getSelection){var S=p.getSelection(),D=f.textContent.length,j=Math.min(m.start,D),V=m.end===void 0?j:Math.min(m.end,D);!S.extend&&j>V&&(u=V,V=j,j=u);var C=Nm(f,j),_=Nm(f,V);if(C&&_&&(S.rangeCount!==1||S.anchorNode!==C.node||S.anchorOffset!==C.offset||S.focusNode!==_.node||S.focusOffset!==_.offset)){var N=z.createRange();N.setStart(C.node,C.offset),S.removeAllRanges(),j>V?(S.addRange(N),S.extend(_.node,_.offset)):(N.setEnd(_.node,_.offset),S.addRange(N))}}}}for(z=[],S=f;S=S.parentNode;)S.nodeType===1&&z.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<z.length;f++){var M=z[f];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Li=!!_d,Od=_d=null}finally{qe=i,ke.p=r,Se.T=a}}e.current=n,on=2}}function wd(){if(on===2){on=0;var e=Dt,n=Hr,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=Se.T,Se.T=null;var a=ke.p;ke.p=2;var r=qe;qe|=4;try{T1(e,n.alternate,n)}finally{qe=r,ke.p=a,Se.T=t}}on=3}}function Ed(){if(on===4||on===3){on=0;var e=Ti;Ti=null,px();var n=Dt,t=Hr,a=Vt,r=Y1,i=(a&335544064)===a?10262:10256;if(t.subtreeFlags&i||t.flags&i?on=5:(on=0,Hr=Dt=null,Q1(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(Ia=null),lh(a),t=t.stateNode,ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot(cs,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=Se.T,i=ke.p,ke.p=2,Se.T=null;try{for(var u=n.onRecoverableError,f=0;f<r.length;f++){var m=r[f];u(m.value,{componentStack:m.stack})}}finally{Se.T=t,ke.p=i}}if(r=zi,u=Ci,Ci=null,r!==null&&(zi=null,u===null&&(u=[]),e!==null))for(m=0;m<r.length;m++)t=(0,r[m])(u),t!==void 0&&e.finished.finally(t);Vt&3&&Qo(),Xt(n),i=n.pendingLanes,a&261930&&i&42?n===Uu?ql++:(ql=0,Uu=n):(ql=0,Uu=null),gs(0)}}function Q1(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,vs(n)))}function Qo(){return Ti!==null&&(Ti.skipTransition(),Ti=null),Sd(),wd(),Ed(),Td()}function Td(){if(on!==5)return!1;var e=Dt,n=bd;bd=0;var t=lh(Vt),a=Se.T,r=ke.p;try{ke.p=32>t?32:t,Se.T=null,t=xd,xd=null;var i=Dt,u=Vt;if(on=0,Hr=Dt=null,Vt=0,qe&6)throw Error(k(331));var f=qe;if(qe|=4,U1(i.current),R1(i,i.current,u,t),qe=f,gs(0,!1),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot(cs,i)}catch{}return!0}finally{ke.p=r,Se.T=a,Q1(e,n)}}function mv(e,n,t){n=St(t,n),n=ad(e.stateNode,n,2),e=ka(e,n,2),e!==null&&(ds(e,2),Xt(e))}function Ve(e,n,t){if(e.tag===3)mv(e,e,t);else for(;n!==null;){if(n.tag===3){mv(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ia===null||!Ia.has(a))){e=St(t,e),t=o1(2),a=ka(n,t,2),a!==null&&(c1(t,a,n,e),ds(a,2),Xt(a));break}}n=n.return}}function uf(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new QS;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(Ph=!0,r.add(t),e=tw.bind(null,e,n,t),n.then(e,e))}function tw(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Xe===e&&(Re&t)===t&&(dn===4||dn===3&&(Re&62914560)===Re&&300>ut()-Go?qe&2?ho|=t:Ri(e,0):ho|=t,Di===Re&&(Di=0)),Xt(e)}function Z1(e,n){n===0&&(n=Yp()),e=Kr(e,n),e!==null&&(ds(e,n),Xt(e))}function aw(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Z1(e,t)}function rw(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(k(314))}a!==null&&a.delete(n),Z1(e,t)}function iw(e,n){return rh(e,n)}var Mi=null,ti=null,zd=!1,yo=!1,of=!1,Ha=0;function Xt(e){e!==ti&&e.next===null&&(ti===null?Mi=ti=e:ti=ti.next=e),yo=!0,zd||(zd=!0,sw())}function gs(e,n){if(!of&&yo){of=!0;do for(var t=!1,a=Mi;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var u=a.suspendedLanes,f=a.pingedLanes;i=(1<<31-ct(42|e)+1)-1,i&=r&~(u&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,vv(a,i))}else i=Re,i=Do(a,a===Xe?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||fs(a,i)||(t=!0,vv(a,i));a=a.next}while(t);of=!1}}function lw(){X1()}function X1(){yo=zd=!1;var e=0;Ha!==0&&gw()&&(e=Ha);for(var n=ut(),t=null,a=Mi;a!==null;){var r=a.next,i=F1(a,n);i===0?(a.next=null,t===null?Mi=r:t.next=r,r===null&&(ti=t)):(t=a,(e!==0||i&3)&&(yo=!0)),a=r}on!==0&&on!==5||gs(e),Ha!==0&&(Ha=0)}function F1(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-ct(i),f=1<<u,m=r[u];m===-1?(!(f&t)||f&a)&&(r[u]=Tx(f,n)):m<=n&&(e.expiredLanes|=f),i&=~f}if(n=Xe,t=Re,t=Do(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Ie===2||Ie===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Yc(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||fs(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Yc(a),lh(t)){case 2:case 8:t=Up;break;case 32:t=Qu;break;case 268435456:t=Hp;break;default:t=Qu}return a=J1.bind(null,e),t=rh(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Yc(a),e.callbackPriority=2,e.callbackNode=null,2}function J1(e,n){if(on!==0&&on!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Qo()&&e.callbackNode!==t)return null;var a=Re;return a=Do(e,e===Xe?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(k1(e,a,n),F1(e,ut()),e.callbackNode!=null&&e.callbackNode===t?J1.bind(null,e):null)}function vv(e,n){if(Qo())return null;k1(e,n,!0)}function sw(){xw(function(){qe&6?rh(Bp,lw):X1()})}function Gh(){if(Ha===0){var e=Rr;e===0&&(e=eu,eu<<=1,!(eu&261888)&&(eu=256)),Ha=e}return Ha}function pv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Tu(e)}function uw(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=pv((r[et]||null).action),u=a.submitter;u&&(n=(n=u[et]||null)?pv(n.formAction):u.getAttribute("formAction"),n!==null&&(i=n,u=null));var f=new Ro("action","action",null,a,r);e.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ha!==0){var m=new FormData(r,u);nd(t,{pending:!0,data:m,method:r.method,action:i},null,m)}}else typeof i=="function"&&(f.preventDefault(),m=new FormData(r,u),nd(t,{pending:!0,data:m,method:r.method,action:i},i,m))},currentTarget:r}]})}}for(var cf=0;cf<If.length;cf++){var ff=If[cf],ow=ff.toLowerCase(),cw=ff[0].toUpperCase()+ff.slice(1);At(ow,"on"+cw)}At(cy,"onAnimationEnd");At(fy,"onAnimationIteration");At(dy,"onAnimationStart");At("dblclick","onDoubleClick");At("focusin","onFocus");At("focusout","onBlur");At(bS,"onTransitionRun");At(xS,"onTransitionStart");At(SS,"onTransitionCancel");At(hy,"onTransitionEnd");Oi("onMouseEnter",["mouseout","mouseover"]);Oi("onMouseLeave",["mouseout","mouseover"]);Oi("onPointerEnter",["pointerout","pointerover"]);Oi("onPointerLeave",["pointerout","pointerover"]);qr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));qr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));qr("onBeforeInput",["compositionend","keypress","textInput","paste"]);qr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));qr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));qr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var es="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(es));function W1(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var u=a.length-1;0<=u;u--){var f=a[u],m=f.instance,y=f.currentTarget;if(f=f.listener,m!==i&&r.isPropagationStopped())break e;i=f,r.currentTarget=y;try{i(r)}catch(w){Xu(w)}r.currentTarget=null,i=m}else for(u=0;u<a.length;u++){if(f=a[u],m=f.instance,y=f.currentTarget,f=f.listener,m!==i&&r.isPropagationStopped())break e;i=f,r.currentTarget=y;try{i(r)}catch(w){Xu(w)}r.currentTarget=null,i=m}}}}function je(e,n){var t=n[fm];t===void 0&&(t=n[fm]=new Set);var a=e+"__bubble";t.has(a)||(eg(n,e,2,!1),t.add(a))}function df(e,n,t){var a=0;n&&(a|=4),eg(t,e,a,n)}var hu="_reactListening"+Math.random().toString(36).slice(2);function Vh(e){if(!e[hu]){e[hu]=!0,Gp.forEach(function(t){t!=="selectionchange"&&(fw.has(t)||df(t,!1,e),df(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[hu]||(n[hu]=!0,df("selectionchange",!1,n))}}function eg(e,n,t,a){switch(Eg(n)){case 2:var r=a3;break;case 8:r=r3;break;default:r=Wh}t=r.bind(null,n,t,e),r=void 0,!qf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function hf(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var f=a.stateNode.containerInfo;if(f===r)break;if(u===4)for(u=a.return;u!==null;){var m=u.tag;if((m===3||m===4)&&u.stateNode.containerInfo===r)return;u=u.return}for(;f!==null;){if(u=xr(f),u===null)return;if(m=u.tag,m===5||m===6||m===26||m===27){a=i=u;continue e}f=f.parentNode}}a=a.return}Wp(function(){var y=i,w=uh(t),z=[];e:{var p=my.get(e);if(p!==void 0){var S=Ro,D=e;switch(e){case"keypress":if(Cu(t)===0)break e;case"keydown":case"keyup":S=Zx;break;case"focusin":D="focus",S=Gc;break;case"focusout":D="blur",S=Gc;break;case"beforeblur":case"afterblur":S=Gc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=Hx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=eS;break;case cy:case fy:case dy:S=qx;break;case hy:S=tS;break;case"scroll":case"scrollend":S=Bx;break;case"wheel":S=rS;break;case"copy":case"cut":case"paste":S=Kx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=Sm;break;case"submit":S=Jx;break;case"toggle":case"beforetoggle":S=lS}var j=(n&4)!==0,V=!j&&(e==="scroll"||e==="scrollend"),C=j?p!==null?p+"Capture":null:p;j=[];for(var _=y,N;_!==null;){var M=_;if(N=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||N===null||C===null||(M=Vl(_,C),M!=null&&j.push(ns(_,M,N))),V)break;_=_.return}0<j.length&&(p=new S(p,D,null,t,w),z.push({event:p,listeners:j}))}}if(!(n&7)){e:{if(S=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",S&&t!==Yf&&(D=t.relatedTarget||t.fromElement)&&(xr(D)||D[Ii]))break e;(p||S)&&(D=w.window===w?w:(S=w.ownerDocument)?S.defaultView||S.parentWindow:window,p?(S=t.relatedTarget||t.toElement,p=y,S=S?xr(S):null,S!==null&&(V=os(S),j=S.tag,S!==V||j!==5&&j!==27&&j!==6)&&(S=null)):(p=null,S=y),p!==S&&(j=bm,M="onMouseLeave",C="onMouseEnter",_="mouse",(e==="pointerout"||e==="pointerover")&&(j=Sm,M="onPointerLeave",C="onPointerEnter",_="pointer"),V=p==null?D:wl(p),N=S==null?D:wl(S),D=new j(M,_+"leave",p,t,w),D.target=V,D.relatedTarget=N,M=null,xr(w)===y&&(j=new j(C,_+"enter",S,t,w),j.target=N,j.relatedTarget=V,M=j),V=M,j=p&&S?_f(p,S,dw):null,p!==null&&yv(z,D,p,j,!1),S!==null&&V!==null&&yv(z,V,S,j,!0)))}e:{if(p=y?wl(y):window,S=p.nodeName&&p.nodeName.toLowerCase(),S==="select"||S==="input"&&p.type==="file")var Z=zm;else if(Tm(p))if(iy)Z=pS;else{Z=mS;var J=hS}else S=p.nodeName,!S||S.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?y&&sh(y.elementType)&&(Z=zm):Z=vS;if(Z&&(Z=Z(e,y))){ry(z,Z,t,w);break e}J&&J(e,p,y)}switch(J=y?wl(y):window,e){case"focusin":(Tm(J)||J.contentEditable==="true")&&(oi=J,Kf=y,jl=null);break;case"focusout":jl=Kf=oi=null;break;case"mousedown":Pf=!0;break;case"contextmenu":case"mouseup":case"dragend":Pf=!1,jm(z,t,w);break;case"selectionchange":if(gS)break;case"keydown":case"keyup":jm(z,t,w)}var X;if(fh)e:{switch(e){case"compositionstart":var F="onCompositionStart";break e;case"compositionend":F="onCompositionEnd";break e;case"compositionupdate":F="onCompositionUpdate";break e}F=void 0}else ui?ty(e,t)&&(F="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(F="onCompositionStart");F&&(ny&&t.locale!=="ko"&&(ui||F!=="onCompositionStart"?F==="onCompositionEnd"&&ui&&(X=ey()):(Ra=w,oh="value"in Ra?Ra.value:Ra.textContent,ui=!0)),J=go(y,F),0<J.length&&(F=new xm(F,e,null,t,w),z.push({event:F,listeners:J}),X?F.data=X:(X=ay(t),X!==null&&(F.data=X)))),(X=uS?oS(e,t):cS(e,t))&&(F=go(y,"onBeforeInput"),0<F.length&&(J=new xm("onBeforeInput","beforeinput",null,t,w),z.push({event:J,listeners:F}),J.data=X)),uw(z,e,y,t,w)}W1(z,n)})}function ns(e,n,t){return{instance:e,listener:n,currentTarget:t}}function go(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Vl(e,t),r!=null&&a.unshift(ns(e,r,i)),r=Vl(e,n),r!=null&&a.push(ns(e,r,i))),e.tag===3)return a;e=e.return}return[]}function dw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function yv(e,n,t,a,r){for(var i=n._reactName,u=[];t!==null&&t!==a;){var f=t,m=f.alternate,y=f.stateNode;if(f=f.tag,m!==null&&m===a)break;f!==5&&f!==26&&f!==27||y===null||(m=y,r?(y=Vl(t,i),y!=null&&u.unshift(ns(t,y,m))):r||(y=Vl(t,i),y!=null&&u.push(ns(t,y,m)))),t=t.return}u.length!==0&&e.push({event:n,listeners:u})}var hw=/\r\n?/g,mw=/\u0000|\uFFFD/g;function gv(e){return(typeof e=="string"?e:""+e).replace(hw,`
`).replace(mw,"")}function ng(e,n){return n=gv(n),gv(e)===n}function Ge(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Ni(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Ni(e,""+a);else return;break;case"className":au(e,"class",a);break;case"tabIndex":au(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":au(e,t,a);break;case"style":Jp(e,a,i);return;case"data":if(n!=="object"){au(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Tu(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&Ge(e,n,"name",r.name,r,null),Ge(e,n,"formEncType",r.formEncType,r,null),Ge(e,n,"formMethod",r.formMethod,r,null),Ge(e,n,"formTarget",r.formTarget,r,null)):(Ge(e,n,"encType",r.encType,r,null),Ge(e,n,"method",r.method,r,null),Ge(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Tu(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=Kt);return;case"onScroll":a!=null&&je("scroll",e);return;case"onScrollEnd":a!=null&&je("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(k(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(k(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Tu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":je("beforetoggle",e),je("toggle",e),Eu(e,"popover",a);break;case"xlinkActuate":ea(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":ea(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":ea(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":ea(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":ea(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":ea(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":ea(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":ea(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":ea(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Eu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Rx.get(t)||t,Eu(e,t,a);else return}He=!0}function Cd(e,n,t,a,r,i){switch(t){case"style":Jp(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(k(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(k(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Ni(e,a);else if(typeof a=="number"||typeof a=="bigint")Ni(e,""+a);else return;break;case"onScroll":a!=null&&je("scroll",e);return;case"onScrollEnd":a!=null&&je("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Kt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Vp.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[et]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}He=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Eu(e,t,a)}return}He=!0}function Bn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":je("error",e),je("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var u=t[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(k(137,n));default:Ge(e,n,i,u,t,null)}}r&&Ge(e,n,"srcSet",t.srcSet,t,null),a&&Ge(e,n,"src",t.src,t,null);return;case"input":je("invalid",e);var f=i=u=r=null,m=null,y=null;for(a in t)if(t.hasOwnProperty(a)){var w=t[a];if(w!=null)switch(a){case"name":r=w;break;case"type":u=w;break;case"checked":m=w;break;case"defaultChecked":y=w;break;case"value":i=w;break;case"defaultValue":f=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(k(137,n));break;default:Ge(e,n,a,w,t,null)}}Zp(e,i,f,m,y,u,r,!1);return;case"select":je("invalid",e),a=u=i=null;for(r in t)if(t.hasOwnProperty(r)&&(f=t[r],f!=null))switch(r){case"value":i=f;break;case"defaultValue":u=f;break;case"multiple":a=f;default:Ge(e,n,r,f,t,null)}n=i,t=u,e.multiple=!!a,n!=null?gi(e,!!a,n,!1):t!=null&&gi(e,!!a,t,!0);return;case"textarea":je("invalid",e),i=r=a=null;for(u in t)if(t.hasOwnProperty(u)&&(f=t[u],f!=null))switch(u){case"value":a=f;break;case"defaultValue":r=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(k(91));break;default:Ge(e,n,u,f,t,null)}Fp(e,a,r,i);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Ge(e,n,m,a,t,null)}return;case"dialog":je("beforetoggle",e),je("toggle",e),je("cancel",e),je("close",e);break;case"iframe":case"object":je("load",e);break;case"video":case"audio":for(a=0;a<es.length;a++)je(es[a],e);break;case"image":je("error",e),je("load",e);break;case"details":je("toggle",e);break;case"embed":case"source":case"link":je("error",e),je("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(y in t)if(t.hasOwnProperty(y)&&(a=t[y],a!=null))switch(y){case"children":case"dangerouslySetInnerHTML":throw Error(k(137,n));default:Ge(e,n,y,a,t,null)}return;default:if(sh(n)){for(w in t)t.hasOwnProperty(w)&&(a=t[w],a!==void 0&&Cd(e,n,w,a,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(a=t[f],a!=null&&Ge(e,n,f,a,t,null))}var vw={};function pw(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,u=null,f=null,m=null,y=null,w=null;for(S in t){var z=t[S];if(t.hasOwnProperty(S)&&z!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":m=z;default:a.hasOwnProperty(S)||Ge(e,n,S,null,a,z)}}for(var p in a){var S=a[p];if(z=t[p],a.hasOwnProperty(p)&&(S!=null||z!=null))switch(p){case"type":S!==z&&(He=!0),i=S;break;case"name":S!==z&&(He=!0),r=S;break;case"checked":S!==z&&(He=!0),y=S;break;case"defaultChecked":S!==z&&(He=!0),w=S;break;case"value":S!==z&&(He=!0),u=S;break;case"defaultValue":S!==z&&(He=!0),f=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(k(137,n));break;default:S!==z&&Ge(e,n,p,S,a,z)}}Lf(e,u,f,m,y,w,i,r);return;case"select":S=u=f=p=null;for(i in t)if(m=t[i],t.hasOwnProperty(i)&&m!=null)switch(i){case"value":break;case"multiple":S=m;default:a.hasOwnProperty(i)||Ge(e,n,i,null,a,m)}for(r in a)if(i=a[r],m=t[r],a.hasOwnProperty(r)&&(i!=null||m!=null))switch(r){case"value":i!==m&&(He=!0),p=i;break;case"defaultValue":i!==m&&(He=!0),f=i;break;case"multiple":i!==m&&(He=!0),u=i;default:i!==m&&Ge(e,n,r,i,a,m)}n=f,t=u,a=S,p!=null?gi(e,!!t,p,!1):!!a!=!!t&&(n!=null?gi(e,!!t,n,!0):gi(e,!!t,t?[]:"",!1));return;case"textarea":S=p=null;for(f in t)if(r=t[f],t.hasOwnProperty(f)&&r!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Ge(e,n,f,null,a,r)}for(u in a)if(r=a[u],i=t[u],a.hasOwnProperty(u)&&(r!=null||i!=null))switch(u){case"value":r!==i&&(He=!0),p=r;break;case"defaultValue":r!==i&&(He=!0),S=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(k(91));break;default:r!==i&&Ge(e,n,u,r,a,i)}Xp(e,p,S);return;case"option":for(var D in t)if(p=t[D],t.hasOwnProperty(D)&&p!=null&&!a.hasOwnProperty(D))switch(D){case"selected":e.selected=!1;break;default:Ge(e,n,D,null,a,p)}for(m in a)if(p=a[m],S=t[m],a.hasOwnProperty(m)&&p!==S&&(p!=null||S!=null))switch(m){case"selected":p!==S&&(He=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:Ge(e,n,m,p,a,S)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var j in t)p=t[j],t.hasOwnProperty(j)&&p!=null&&!a.hasOwnProperty(j)&&Ge(e,n,j,null,a,p);for(y in a)if(p=a[y],S=t[y],a.hasOwnProperty(y)&&p!==S&&(p!=null||S!=null))switch(y){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(k(137,n));break;default:Ge(e,n,y,p,a,S)}return;default:if(sh(n)){for(var V in t)p=t[V],t.hasOwnProperty(V)&&p!==void 0&&!a.hasOwnProperty(V)&&Cd(e,n,V,void 0,a,p);for(w in a)p=a[w],S=t[w],!a.hasOwnProperty(w)||p===S||p===void 0&&S===void 0||Cd(e,n,w,p,a,S);return}}for(var C in t)p=t[C],t.hasOwnProperty(C)&&p!=null&&!a.hasOwnProperty(C)&&Ge(e,n,C,null,a,p);for(z in a)p=a[z],S=t[z],!a.hasOwnProperty(z)||p===S||p==null&&S==null||Ge(e,n,z,p,a,S)}function bv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function yw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,u=r.initiatorType,f=r.duration;if(i&&f&&bv(u)){for(u=0,f=r.responseEnd,a+=1;a<t.length;a++){var m=t[a],y=m.startTime;if(y>f)break;var w=m.transferSize,z=m.initiatorType;w&&bv(z)&&(m=m.responseEnd,u+=w*(m<f?1:(f-y)/(m-y)))}if(--a,n+=8*(i+u)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var _d=null,Od=null;function ts(e){return e.nodeType===9?e:e.ownerDocument}function xv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function tg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function ag(e,n,t,a){return t=ts(t).createElement(e),t[Dn]=a,t[et]=n,Bn(t,e,n),_n(t),t}function Nd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var mf=null;function gw(){var e=window.event;return e&&e.type==="popstate"?e===mf?!1:(mf=e,!0):(mf=null,!1)}var $h=typeof setTimeout=="function"?setTimeout:void 0,bw=typeof clearTimeout=="function"?clearTimeout:void 0,Sv=typeof Promise=="function"?Promise:void 0,wv=typeof requestAnimationFrame=="function"?requestAnimationFrame:$h,xw=typeof queueMicrotask=="function"?queueMicrotask:typeof Sv<"u"?function(e){return Sv.resolve(null).then(e).catch(Sw)}:$h;function Sw(e){setTimeout(function(){throw e})}function nr(e){return e==="head"}function Ev(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),Yi(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")pf(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,pf(t);for(var i=t.firstChild;i;){var u=i.nextSibling,f=i.nodeName;i[hs]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=u}}else t==="body"&&pf(e.ownerDocument.body);t=r}while(t);Yi(n)}function Tv(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function rg(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function ig(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function ww(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function jd(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return ww(n,t,e)}function Ew(e){return e.documentElement.clientHeight}function Tw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function zw(e,n,t,a,r,i,u,f,m){var y=n.nodeType===9?n:n.ownerDocument;try{var w=y.startViewTransition({update:function(){var p=y.defaultView,S=p.navigation&&p.navigation.transition,D=y.fonts.status;a();var j=[];if(D==="loaded"&&(Ew(y),y.fonts.status==="loading"&&j.push(y.fonts.ready)),D=j.length,e!==null)for(var V=e.suspenseyImages,C=0,_=0;_<V.length;_++){var N=V[_];if(!N.complete){var M=N.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<p.innerHeight&&M.left<p.innerWidth){if(C+=yg(N),C>Yu){j.length=D;break}N=new Promise(Tw.bind(N)),j.push(N)}}}if(0<j.length)return p=Promise.race([Promise.all(j),new Promise(function(Z){return setTimeout(Z,500)})]).then(r,r),(S?Promise.allSettled([S.finished,p]):p).then(i,i);if(r(),S)return S.finished.then(i,i);i()},types:t});y.__reactViewTransition=w;var z=[];return w.ready.then(function(){for(var p=y.documentElement.getAnimations({subtree:!0}),S=0;S<p.length;S++){var D=p[S],j=D.effect,V=j.pseudoElement;if(V!=null&&V.startsWith("::view-transition")){z.push(D),D=j.getKeyframes();for(var C=V=void 0,_=!0,N=0;N<D.length;N++){var M=D[N],Z=M.width;if(V===void 0)V=Z;else if(V!==Z){_=!1;break}if(Z=M.height,C===void 0)C=Z;else if(C!==Z){_=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}_&&V!==void 0&&C!==void 0&&(j.setKeyframes(D),_=getComputedStyle(j.target,j.pseudoElement),_.width!==V||_.height!==C)&&(_=D[0],_.width=V,_.height=C,_=D[D.length-1],_.width=V,_.height=C,j.setKeyframes(D))}}u()},function(p){y.__reactViewTransition===w&&(y.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&m(p)}finally{a(),r(),u()}}),w.finished.finally(function(){for(var p=0;p<z.length;p++)z[p].cancel();y.__reactViewTransition===w&&(y.__reactViewTransition=null),f()}),w}catch{return a(),r(),u(),null}}function Sr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Sr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:Fe({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};Sr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};Sr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function lg(e){return{name:e,group:new Sr("group",e),imagePair:new Sr("image-pair",e),old:new Sr("old",e),new:new Sr("new",e)}}function ht(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ht.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(sg(i,e,n,t)===-1){var u=this,f=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(m){u.removeEventListener(e,n,t),typeof n=="function"?n.call(this,m):n.handleEvent(m)}),a!==null&&(r=u.removeEventListener.bind(u,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Bi(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:f,cleanup:r}),Wn(this._fragmentFiber.child,!1,Cw,e,f,a)}this._eventListeners=i}};function Cw(e,n,t,a){return Sn(e).addEventListener(n,t,a),!1}ht.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=sg(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=Bi(r.optionsOrUseCapture),Wn(this._fragmentFiber.child,!1,_w,e,t,r),a.splice(n,1),i!==null&&i()}};function _w(e,n,t,a){return Sn(e).removeEventListener(n,t,a),!1}function Bi(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function sg(e,n,t,a){if(e.length===0)return-1;a=zv(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&zv(i.optionsOrUseCapture)===a)return r}return-1}ht.prototype.dispatchEvent=function(e){var n=Yr(this._fragmentFiber);if(n===null)return!0;n=Sn(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,Bi(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,Bi(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};ht.prototype.focus=function(e){Wn(this._fragmentFiber.child,!0,ug,e,void 0,void 0)};function ug(e,n){return e.tag===6?!1:(e=Sn(e),Yw(e,n))}ht.prototype.focusLast=function(e){var n=[];Wn(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var t=n.length-1;0<=t&&!ug(n[t],e);t--);};function Qh(e,n){return n.push(e),!1}ht.prototype.blur=function(){var e=Yr(this._fragmentFiber);e!==null&&(e=Sn(e),e=ts(e).activeElement,e!==null&&Wn(this._fragmentFiber.child,!1,Ow,e,void 0,void 0))};function Ow(e,n){return e.tag===6?!1:(e=Sn(e),e===n||e.contains(n)?(n.blur(),!0):!1)}ht.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Wn(this._fragmentFiber.child,!1,Nw,e,void 0,void 0)};function Nw(e,n){return e.tag===6||(e=Sn(e),n.observe(e)),!1}ht.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),Wn(this._fragmentFiber.child,!1,jw,e,void 0,void 0);for(var t=n=0;t<jt.length;t++){var a=jt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):jt[n++]=a}jt.length=n}};function jw(e,n){return e.tag===6||(e=Sn(e),n.unobserve(e)),!1}var jt=[],vf=!1;function Dw(e,n,t){jt.push({fragmentInstance:e,observer:n,instance:t}),vf||(vf=!0,qw(function(){vf=!1;var a=jt;jt=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}ht.prototype.getClientRects=function(){var e=[];return Wn(this._fragmentFiber.child,!1,Aw,e,void 0,void 0),e};function Aw(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=Sn(e),n.push.apply(n,e.getClientRects());return!1}ht.prototype.getRootNode=function(e){var n=Yr(this._fragmentFiber);return n===null?this:Sn(n).getRootNode(e)};ht.prototype.compareDocumentPosition=function(e){var n=Yr(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];Wn(this._fragmentFiber.child,!1,Qh,t,void 0,void 0);var a=Sn(n);if(t.length===0){if(t=a,im(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Dp(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=Sn(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=Sn(t[0]),r=Sn(t[t.length-1]);var i=im(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=n.compareDocumentPosition(e),f=r.compareDocumentPosition(e),m=u&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||m||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Rw(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Rw(e,n,t,a,r){var i=xr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=Yr(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=_f(t,i,lm),n===null?n=!1:(Wn(n,!0,sx,i,t),i=ri,ri=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=_f(a,i,lm),n===null?n=!1:(Wn(n,!0,ux,i,a),i=ri,Cf=ri=null,n=i!==null)),n):!1}function Cv(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ht.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(k(566));var n=[];Wn(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Dp(this._fragmentFiber);if(a=t?a[1]||a[0]||Yr(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Sn(a),Cv(e,t);return}if(a=Sn(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=Sn(r),Cv(r,t)):Sn(r).scrollIntoView(e),a+=t?-1:1}};function Mw(e,n){return e=Sn(e),og(e,n),!1}function og(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function cg(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,Bi(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var u=0,f=0;f<jt.length;f++){var m=jt[f];(m.fragmentInstance!==n||m.observer!==i||m.instance!==e)&&(jt[u++]=m)}jt.length=u,i.observe(e)}),og(e,n))}function Bw(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,Bi(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?Dw(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Dd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Dd(t),Ao(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Uw(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[hs])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Et(e.nextSibling),e===null)break}return null}function Hw(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Et(e.nextSibling),e===null))return null;return e}function fg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Et(e.nextSibling),e===null))return null;return e}function Ad(e){return e.data==="$?"||e.data==="$~"}function Zh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Lw(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Et(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Rd=null;function _v(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Et(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Ov(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function Yw(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function qw(e){wv(function(){wv(function(n){return e(n)})})}function dg(e,n,t){switch(n=ts(t),e){case"html":if(e=n.documentElement,!e)throw Error(k(452));return e;case"head":if(e=n.head,!e)throw Error(k(453));return e;case"body":if(e=n.body,!e)throw Error(k(454));return e;default:throw Error(k(451))}}function hg(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&Ge(e,n,a,null,vw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Kt&&(e.onclick=null),Ao(e)}function pf(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ao(e)}var Tt=new Map,Nv=new Set;function as(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var va=ke.d;ke.d={f:kw,r:Kw,D:Pw,C:Iw,L:Gw,m:Vw,X:Qw,S:$w,M:Zw};function kw(){var e=va.f(),n=Vo();return e||n}function Kw(e){var n=Gi(e);n!==null&&n.tag===5&&n.type==="form"?Jy(n):va.r(e)}var Zi=typeof document>"u"?null:document;function mg(e,n,t){var a=Zi;if(a&&typeof n=="string"&&n){var r=xt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Nv.has(r)||(Nv.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Bn(n,"link",e),_n(n),a.head.appendChild(n)))}}function Pw(e){va.D(e),mg("dns-prefetch",e,null)}function Iw(e,n){va.C(e,n),mg("preconnect",e,n)}function Gw(e,n,t){va.L(e,n,t);var a=Zi;if(a&&e&&n){var r='link[rel="preload"][as="'+xt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+xt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+xt(t.imageSizes)+'"]')):r+='[href="'+xt(e)+'"]';var i=r;switch(n){case"style":i=Ui(e);break;case"script":i=Xi(e)}if(!(Tt.has(i)||(e=Fe({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Tt.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(bs(i))||n==="script"&&a.querySelector(xs(i))))){var u=a.createElement("link");Bn(u,"link",e),n==="style"&&(u[Zu]=!0,u.onload=u.onerror=function(){Ip(u)}),_n(u),a.head.appendChild(u)}}}function Vw(e,n){va.m(e,n);var t=Zi;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+xt(a)+'"][href="'+xt(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Xi(e)}if(!Tt.has(i)&&(e=Fe({rel:"modulepreload",href:e},n),Tt.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(xs(i)))return}a=t.createElement("link"),Bn(a,"link",e),_n(a),t.head.appendChild(a)}}}function $w(e,n,t){va.S(e,n,t);var a=Zi;if(a&&e){var r=yi(a).hoistableStyles,i=Ui(e);n=n||"default";var u=r.get(i);if(!u){var f={loading:0,preload:null};if(u=a.querySelector(bs(i)))f.loading=5;else{e=Fe({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Tt.get(i))&&Xh(e,t);var m=u=a.createElement("link");_n(m),Bn(m,"link",e),m._p=new Promise(function(y,w){m.onload=y,m.onerror=w}),m.addEventListener("load",function(){f.loading|=1}),m.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Hu(u,n,a)}u={type:"stylesheet",instance:u,count:1,state:f},r.set(i,u)}}}function Qw(e,n){va.X(e,n);var t=Zi;if(t&&e){var a=yi(t).hoistableScripts,r=Xi(e),i=a.get(r);i||(i=t.querySelector(xs(r)),i||(e=Fe({src:e,async:!0},n),(n=Tt.get(r))&&Fh(e,n),i=t.createElement("script"),_n(i),Bn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function Zw(e,n){va.M(e,n);var t=Zi;if(t&&e){var a=yi(t).hoistableScripts,r=Xi(e),i=a.get(r);i||(i=t.querySelector(xs(r)),i||(e=Fe({src:e,async:!0,type:"module"},n),(n=Tt.get(r))&&Fh(e,n),i=t.createElement("script"),_n(i),Bn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function jv(e,n,t,a){var r=(r=La.current)?as(r):null;if(!r)throw Error(k(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Ui(t.href),n=yi(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Ui(t.href);var i=yi(r).hoistableStyles,u=i.get(e);if(u||(r=r.ownerDocument||r,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=r.querySelector(bs(e)))?i._p||(u.instance=i,u.state.loading=5):(i=Tt.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Tt.set(e,i)),Xw(r,e,i,u.state))),n&&a===null)throw Error(k(528,""));return u}if(n&&a!==null)throw Error(k(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=Xi(t),n=yi(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(k(444,e))}}function Ui(e){return'href="'+xt(e)+'"'}function bs(e){return'link[rel="stylesheet"]['+e+"]"}function vg(e){return Fe({},e,{"data-precedence":e.precedence,precedence:null})}function Xw(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Zu]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Zu]=!0,n.onload=n.onerror=Ip.bind(null,n),Bn(n,"link",t),_n(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Xi(e){return'[src="'+xt(e)+'"]'}function xs(e){return"script[async]"+e}function Dv(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+xt(t.href)+'"]');if(a)return n.instance=a,_n(a),a;var r=Fe({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),_n(a),Bn(a,"style",r),Hu(a,t.precedence,e),n.instance=a;case"stylesheet":r=Ui(t.href);var i=e.querySelector(bs(r));if(i)return n.state.loading|=4,n.instance=i,_n(i),i;a=vg(t),(r=Tt.get(r))&&Xh(a,r),i=(e.ownerDocument||e).createElement("link"),_n(i);var u=i;return u._p=new Promise(function(f,m){u.onload=f,u.onerror=m}),Bn(i,"link",a),n.state.loading|=4,Hu(i,t.precedence,e),n.instance=i;case"script":return i=Xi(t.src),(r=e.querySelector(xs(i)))?(n.instance=r,_n(r),r):(a=t,(r=Tt.get(i))&&(a=Fe({},t),Fh(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),_n(r),Bn(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(k(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,Hu(a,t.precedence,e));return n.instance}function Hu(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,u=0;u<a.length;u++){var f=a[u];if(f.dataset.precedence===n)i=f;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Xh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Fh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Lu=null;function Av(e,n,t){if(Lu===null){var a=new Map,r=Lu=new Map;r.set(t,a)}else r=Lu,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[hs]||i[Dn]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(n)||"";u=e+u;var f=a.get(u);f?f.push(i):a.set(u,[i])}}return a}function Md(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function Fw(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Rv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function pg(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function yg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Mv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=yg(n),e.suspenseyImages.push(n)),e=e3.bind(e),n.decode().then(e,e))}function Jw(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=Ui(a.href),i=n.querySelector(bs(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=rs.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,_n(i);return}i=n.ownerDocument||n,a=vg(a),(r=Tt.get(r))&&Xh(a,r),i=i.createElement("link"),_n(i);var u=i;u._p=new Promise(function(f,m){u.onload=f,u.onerror=m}),Bn(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=rs.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Yu=0;function Ww(e,n){return e.stylesheets&&e.count===0&&qu(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&qu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&Yu===0&&(Yu=62500*yw());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&qu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Yu?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function gg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)qu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function rs(){this.count--,gg(this)}function e3(){this.imgCount--,gg(this)}var bo=null;function qu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bo=new Map,n.forEach(n3,e),bo=null,rs.call(e))}function n3(e,n){if(!(n.state.loading&4)){var t=bo.get(e);if(t)var a=t.get(null);else{t=new Map,bo.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var u=r[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(t.set(u.dataset.precedence,u),a=u)}a&&t.set(null,a)}r=n.instance,u=r.getAttribute("data-precedence"),i=t.get(u)||a,i===a&&t.set(null,r),t.set(u,r),this.count++,a=rs.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Hi={$$typeof:kt,Provider:null,Consumer:null,_currentValue:Er,_currentValue2:Er,_threadCount:0};function t3(e,n,t,a,r,i,u,f,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qc(0),this.hiddenUpdates=qc(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function bg(e,n,t,a,r,i,u,f,m,y,w,z){return e=new t3(e,n,t,u,m,y,w,z,f),n=1,i===!0&&(n|=24),i=Fn(3,null,null,n),e.current=i,i.stateNode=e,n=yh(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},xh(i),e}function xg(e){return e?(e=di,e):di}function Sg(e,n,t,a,r,i){r=xg(r),a.context===null?a.context=r:a.pendingContext=r,a=qa(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=ka(e,a,n),t!==null&&(Jn(t,e,n),Al(t,e,n))}function Bv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Jh(e,n){Bv(e,n),(e=e.alternate)&&Bv(e,n)}function wg(e){if(e.tag===13||e.tag===31){var n=Kr(e,67108864);n!==null&&Jn(n,e,67108864),Jh(e,67108864)}}function Uv(e){if(e.tag===13||e.tag===31){var n=ft();n=ih(n);var t=Kr(e,n);t!==null&&Jn(t,e,n),Jh(e,n)}}var Li=!0;function a3(e,n,t,a){var r=Se.T;Se.T=null;var i=ke.p;try{ke.p=2,Wh(e,n,t,a)}finally{ke.p=i,Se.T=r}}function r3(e,n,t,a){var r=Se.T;Se.T=null;var i=ke.p;try{ke.p=8,Wh(e,n,t,a)}finally{ke.p=i,Se.T=r}}function Wh(e,n,t,a){if(Li){var r=Bd(a);if(r===null)hf(e,n,a,xo,t),Hv(e,a);else if(l3(r,e,n,t,a))a.stopPropagation();else if(Hv(e,a),n&4&&-1<i3.indexOf(e)){for(;r!==null;){var i=Gi(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=yr(i.pendingLanes);if(u!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;u;){var m=1<<31-ct(u);f.entanglements[1]|=m,u&=~m}Xt(i),!(qe&6)&&(mo=ut()+500,gs(0))}}break;case 31:case 13:f=Kr(i,2),f!==null&&Jn(f,i,2),Vo(),Jh(i,2)}if(i=Bd(a),i===null&&hf(e,n,a,xo,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else hf(e,n,a,null,t)}}function Bd(e){return e=uh(e),e0(e)}var xo=null;function e0(e){if(xo=null,e=xr(e),e!==null){var n=os(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=Op(n),e!==null)return e;e=null}else if(t===31){if(e=Np(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return xo=e,null}function Eg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yx()){case Bp:return 2;case Up:return 8;case Qu:case gx:return 32;case Hp:return 268435456;default:return 32}default:return 32}}var Ud=!1,Ga=null,Va=null,$a=null,is=new Map,ls=new Map,ja=[],i3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Hv(e,n){switch(e){case"focusin":case"focusout":Ga=null;break;case"dragenter":case"dragleave":Va=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":is.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ls.delete(n.pointerId)}}function pl(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=Gi(n),n!==null&&wg(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function l3(e,n,t,a,r){switch(n){case"focusin":return Ga=pl(Ga,e,n,t,a,r),!0;case"dragenter":return Va=pl(Va,e,n,t,a,r),!0;case"mouseover":return $a=pl($a,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return is.set(i,pl(is.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,ls.set(i,pl(ls.get(i)||null,e,n,t,a,r)),!0}return!1}function Tg(e){var n=xr(e.target);if(n!==null){var t=os(n);if(t!==null){if(n=t.tag,n===13){if(n=Op(t),n!==null){e.blockedOn=n,cm(e.priority,function(){Uv(t)});return}}else if(n===31){if(n=Np(t),n!==null){e.blockedOn=n,cm(e.priority,function(){Uv(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ku(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Bd(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);Yf=a,t.target.dispatchEvent(a),Yf=null}else return n=Gi(t),n!==null&&wg(n),e.blockedOn=t,!1;n.shift()}return!0}function Lv(e,n,t){ku(e)&&t.delete(n)}function s3(){Ud=!1,Ga!==null&&ku(Ga)&&(Ga=null),Va!==null&&ku(Va)&&(Va=null),$a!==null&&ku($a)&&($a=null),is.forEach(Lv),ls.forEach(Lv)}function mu(e,n){e.blockedOn===n&&(e.blockedOn=null,Ud||(Ud=!0,wn.unstable_scheduleCallback(wn.unstable_NormalPriority,s3)))}var vu=null;function Yv(e){vu!==e&&(vu=e,wn.unstable_scheduleCallback(wn.unstable_NormalPriority,function(){vu===e&&(vu=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(e0(a||t)===null)continue;break}var i=Gi(t);i!==null&&(e.splice(n,3),n-=3,nd(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function Yi(e){function n(m){return mu(m,e)}Ga!==null&&mu(Ga,e),Va!==null&&mu(Va,e),$a!==null&&mu($a,e),is.forEach(n),ls.forEach(n);for(var t=0;t<ja.length;t++){var a=ja[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ja.length&&(t=ja[0],t.blockedOn===null);)Tg(t),t.blockedOn===null&&ja.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],u=r[et]||null;if(typeof i=="function")u||Yv(t);else if(u){var f=null;if(i&&i.hasAttribute("formAction")){if(r=i,u=i[et]||null)f=u.formAction;else if(e0(r)!==null)continue}else f=u.action;typeof f=="function"?t[a+1]=f:(t.splice(a,3),a-=3),Yv(t)}}}function zg(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return r=u})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function n0(e){this._internalRoot=e}Zo.prototype.render=n0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(k(409));var t=n.current,a=ft();Sg(t,a,e,n,null,null)};Zo.prototype.unmount=n0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Sg(e.current,2,null,e,null,null),Vo(),n[Ii]=null}};function Zo(e){this._internalRoot=e}Zo.prototype.unstable_scheduleHydration=function(e){if(e){var n=Pp();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ja.length&&n!==0&&n<ja[t].priority;t++);ja.splice(t,0,e),t===0&&Tg(e)}};var qv=Cp.version;if(qv!=="19.3.1")throw Error(k(527,qv,"19.3.1"));ke.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=lx(n),e=e!==null?jp(e):null,e=e===null?null:e.stateNode,e};var u3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Se,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pu.isDisabled&&pu.supportsFiber)try{cs=pu.inject(u3),ot=pu}catch{}}No.createRoot=function(e,n){if(!_p(e))throw Error(k(299));var t=!1,a="",r=l1,i=s1,u=u1;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=bg(e,1,!1,null,null,t,a,null,r,i,u,zg),e[Ii]=n.current,Vh(e),new n0(n)};No.hydrateRoot=function(e,n,t){if(!_p(e))throw Error(k(299));var a=!1,r="",i=l1,u=s1,f=u1,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),n=bg(e,1,!0,n,t??null,a,r,m,i,u,f,zg),n.context=xg(null),t=n.current,a=ft(),a=ih(a),r=qa(a),r.callback=null,ka(t,r,a),t=a,n.current.lanes=t,ds(n,t),Xt(n),e[Ii]=n.current,Vh(e),new Zo(n)};No.version="19.3.1";function Cg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Cg)}catch(e){console.error(e)}}Cg(),xp.exports=No;var o3=xp.exports;const c3={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},f3="--accent",d3=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function h3(e){return typeof e=="string"&&d3.test(e.trim())}function m3(e,n){var a;const t="documentElement"in n?n.documentElement:n;h3(e.accentColor)&&t.style.setProperty(f3,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const te=(e,n)=>({zh:e,en:n}),v3=[1,2,3],p3=["mainProduct","service","thirdParty"],y3=[2,3,4,5],g3=[1,2,3,4,5],b3=[1,2,3,4,5],x3=["q1","q2","q3","q4","y2","y3","y4","y5"],kv={mainProduct:te("主產品","Main product"),service:te("服務","Service"),thirdParty:te("第三方產品","Third-party product")},S3=[-.5,.5],w3=[0,.6],ss=[0,1],E3=[0,1e6],_g=[0,1e6],Kv=[0,1e8],T3=[0,1e5],z3=1,C3=10,_3=[1,50],O3=0,N3=.5,j3=.1,Og={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},Ng={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},D3=["E","F","G","H"],A3=["I","J","K","L","M"],R3=["H","I","J","K","L"],M3=["H","I","J","K","L","M","N","O"],yu={q1:te("第 1 年 Q1","Y1 Q1"),q2:te("第 1 年 Q2","Y1 Q2"),q3:te("第 1 年 Q3","Y1 Q3"),q4:te("第 1 年 Q4","Y1 Q4"),y2:te("第 2 年","Year 2"),y3:te("第 3 年","Year 3"),y4:te("第 4 年","Year 4"),y5:te("第 5 年","Year 5")},B3={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function U3(e){const n=B3[e.id];return n===void 0?e:{...e,anchor:n}}const Or=()=>({id:"range01",level:"error",message:te("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),H3=()=>({id:"priceChangeRange",level:"error",message:te("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),L3=()=>({id:"termInteger",level:"error",message:te("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),Y3=e=>({id:"renewalVsPrice",level:"warning",message:te("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${N3} && plan[${JSON.stringify(e)}] > ${j3}`}),q3=e=>({id:"marginJump",level:"warning",message:te("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),kl={source:"待補來源",asOf:"unverified"},k3=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...kl},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...kl},{segment:"消費硬體回購",range:[.15,.4],...kl}],K3=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...kl}]},P3=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...kl}],qi=e=>te(`收入流 ${e}`,`Stream ${e}`),I3=(e,n)=>te(`收入流 ${e}：${kv[n].zh}`,`Stream ${e}: ${kv[n].en}`);function G3(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:te(`${qi(e).zh}名稱`,`${qi(e).en} name`),question:te("這條收入流叫什麼名字？","What is this revenue stream called?"),why:te("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${Og[e].name}`,repeat:"stream"}}function V3(e,n,t){const a=`product.stream.${e}.element.${n}`,r=I3(e,n),i={id:`${a}.price`,session:1,unit:"currency",label:te(`${r.zh}單價`,`${r.en} price`),question:te("一份合約賣多少錢？","What does one contract sell for?"),why:te("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:E3,leverage:"high",source:`T1!D${t}`,repeat:"element"},u=y3.map((z,p)=>({id:`${a}.priceChange.${z}`,session:1,unit:"percent",label:te(`${r.zh} 第 ${z} 年調價`,`${r.en} price change, year ${z}`),question:te(`第 ${z} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${z}, up or down?`),why:te("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:S3,...z===2?{benchmarks:P3()}:{},sanityRules:[H3()],leverage:"low",source:`T1!${D3[p]}${t}`,repeat:"year"})),f=g3.map((z,p)=>{const S=`${a}.grossMargin.${z}`,D=z>1?`${a}.grossMargin.${z-1}`:void 0;return{id:S,session:1,unit:"percent",label:te(`${r.zh} 第 ${z} 年毛利率`,`${r.en} gross margin, year ${z}`),question:te(`第 ${z} 年，每賣 100 元能留下幾元毛利？`,`In year ${z}, of every 100 you sell, how much is gross profit?`),why:te("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:ss,...z===1?{benchmarks:K3(n)}:{},sanityRules:D===void 0?[Or()]:[Or(),q3(D)],leverage:"high",source:`T1!${A3[p]}${t}`,repeat:"year"}}),m=(z,p,S,D,j,V)=>({id:`${a}.${z}`,session:1,unit:"percent",label:te(`${r.zh} ${S}`,`${r.en} ${D}`),question:j,why:V,affects:["revenue","grossProfit"],default:0,validRange:ss,sanityRules:[Or()],leverage:"medium",source:`T1!${p}${t}`,repeat:"element"}),y={id:`${a}.contractTerm`,session:1,unit:"months",label:te(`${r.zh} 合約期`,`${r.en} contract term`),question:te("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:te("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:z3,validRange:[1,60],sanityRules:[L3()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function w(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",te("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),te("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",te("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),te("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",te("門市賣你的產品，抽多少比例？","What share does a store take?"),te("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...u,...f,y,...w()]}function $3(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:te(`${qi(e).zh} 回購率`,`${qi(e).en} renewal rate`),question:te("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:te("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:O3,validRange:ss,benchmarks:k3(),sanityRules:[Or(),Y3(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function Q3(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:te(`${qi(e).zh} 流失率`,`${qi(e).en} churn rate`),question:te("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:te("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:w3,sanityRules:[Or()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function Z3(e){const n=Og[e];return[G3(e),...p3.flatMap(t=>V3(e,t,n.elements[t])),$3(e,n.elements.mainProduct),Q3(e)]}function X3(){const e={id:"product.capex.method",session:1,unit:"enum",label:te("資本支出算法","Capex method"),question:te("資本支出要系統算，還是你自己填？","Should the system work out capex, or do you enter it?"),why:te("選 N：系統用營收百分比算，但不會低於下面的地板值。選 Y：你自己填每年的金額。","Choose N: the system uses a percent of revenue and never goes below the floor below. Choose Y: you type each year yourself."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:te("資本支出最低金額","Capex floor"),question:te("不管有沒有賺錢，一年至少要花多少資本支出？","However much you earn, what is the least you will spend on capex in a year?"),why:te("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Kv,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:te("資本支出佔營收比例","Capex share of revenue"),question:te("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:te("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:ss,sanityRules:[Or()],leverage:"low",source:"T1!F36"},a=b3.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:te(`第 ${r} 年資本支出（自己填）`,`Capex you enter, year ${r}`),question:te(`第 ${r} 年你打算花多少資本支出？`,`How much capex do you plan to spend in year ${r}?`),why:te("只有上面的算法選成 Y 時，才會用到這個數字。","This number is used only when the method above is set to Y."),affects:["cashflow","valuation"],default:0,validRange:Kv,leverage:"low",source:`T1!${R3[i]}37`,repeat:"year"}));return[e,n,t,...a]}function F3(e,n,t){const a=Ng[e],r=`product.${e}.role.${n}`,i=te(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),u={id:`${r}.name`,session:1,unit:"text",label:te(`${i.zh}名稱`,`${i.en} name`),question:te("這個職位叫什麼名字？","What is this role called?"),why:te("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},f={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:te(`${i.zh}月薪`,`${i.en} monthly salary`),question:te("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:te("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:_g,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:te(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:te("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:te("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:ss,sanityRules:[Or()],leverage:"low",source:`T1!F${t}`,repeat:"role"},y={id:`${r}.manualFlag`,session:1,unit:"enum",label:te(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:te("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:te("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},w=x3.map((z,p)=>({id:`${r}.headcount.${z}`,session:1,unit:"count",label:te(`${i.zh}人數（${yu[z].zh}）`,`${i.en} headcount (${yu[z].en})`),question:te(`${yu[z].zh}這一期的起始人數是多少？`,`How many people do you start ${yu[z].en} with?`),why:te("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:T3,leverage:"low",source:`T1!${M3[p]}${t}`,repeat:"period"}));return[u,f,m,y,...w]}function Pv(e){const n=Ng[e],t=[{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:te(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:te("主管每一個月要付多少錢？","What does a manager cost per month?"),why:te("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:_g,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:te(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:te("一個主管最多帶多少人？","How many people can one manager lead?"),why:te("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:C3,validRange:_3,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,i)=>F3(e,i+1,n.roleFirstRow+i)).flat();return[...t,...a]}const J3=[...v3.flatMap(Z3),...X3(),...Pv("dev"),...Pv("support")].map(U3),t0=["q1","q2","q3","q4","y2","y3","y4","y5"],W3={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},jg={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},a0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},r0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},eE={1:0,2:25,3:50},Lt={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},nE={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function tE(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const aE={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},i0=[0,1e4],rE=[0,1e3],Dg=[0,1e6],iE=[0,1e5],Iv=[0,1e8],lE=[1,100],sE=[0,1],uE=10,oE=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],cE=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:oE},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],fE="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function dE(){const e=[];for(const n of[1,2,3])for(const t of cE)for(const a of t0){const r=t.id==="direct.local.unitsPerHC",i=[Lt];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&i.push(nE),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(tE(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${a0[a]}）`,en:`${t.labelEn} (${r0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?i0:rE,benchmarks:t.benchmarks,sanityRules:i,leverage:t.leverage,source:`T2!${W3[a]}${t.row+eE[n]}`,repeat:fE})}return e}const hE=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],Ag="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function mE(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:Ag}}function vE(){const e=[];for(const n of hE){const t=mE();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:Dg,sanityRules:[Lt],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:uE,validRange:lE,sanityRules:[Lt],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of t0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${a0[a]}）`,en:`${n.roleEn} headcount (${r0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:i0,sanityRules:[Lt],source:`T2!${jg[a]}${n.row}`,repeat:Ag})}return e}const pE=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],yE={1:"K",2:"L",3:"M",4:"N",5:"O"};function gE(){const e=[];for(const n of pE){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:Dg,sanityRules:[Lt],source:`T2!D${n.row}`});for(const t of t0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${a0[t]}）`,en:`${n.roleEn} headcount (${r0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:i0,sanityRules:[Lt],source:`T2!${jg[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Iv,sanityRules:[Lt],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:sE,sanityRules:[Lt,aE],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Iv,sanityRules:[Lt],source:`T2!${yE[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:iE,sanityRules:[Lt],source:"T2!D117"}),e}const bE=[...dE(),...vE(),...gE()],ki=[0,1],Lr=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),xE="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",SE=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:xE}),wE=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:ki,sanityRules:[Lr()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:ki,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[Lr(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],EE=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],TE=EE.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:ki,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[Lr(),SE()],leverage:"high",source:`T3!${e.cell}`})),Rg=[1,2,3,4,5],Mg=["D","E","F","G","H"],zE=Rg.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:ki,sanityRules:[Lr()],leverage:"low",source:`T3!${Mg[n]}18`,repeat:"y=1..5"})),CE=Rg.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:ki,sanityRules:[Lr(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${Mg[n]}19`,repeat:"y=1..5"})),_E=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:ki,sanityRules:[Lr()],leverage:"high",source:"T3!D13"},...TE,...zE,...CE],l0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],OE=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],Xo=[];l0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;Xo.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});l0.forEach(({row:e},n)=>{const t=n+1;Xo.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});l0.forEach(({row:e},n)=>{const t=n+1;OE.forEach(a=>{Xo.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const NE=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[Lr()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],jE=[...wE,..._E,...Xo,...NE],Ss=[...J3,...bE,...jE];function DE(e){return Ss.filter(n=>n.session===e)}var Bg={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(J0,function(){var t=function(l,s){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,d){o.__proto__=d}||function(o,d){for(var h in d)Object.prototype.hasOwnProperty.call(d,h)&&(o[h]=d[h])},t(l,s)};function a(l,s){if(typeof s!="function"&&s!==null)throw new TypeError("Class extends value "+String(s)+" is not a constructor or null");t(l,s);function o(){this.constructor=l}l.prototype=s===null?Object.create(s):(o.prototype=s.prototype,new o)}var r=function(){return r=Object.assign||function(s){for(var o,d=1,h=arguments.length;d<h;d++){o=arguments[d];for(var v in o)Object.prototype.hasOwnProperty.call(o,v)&&(s[v]=o[v])}return s},r.apply(this,arguments)};function i(l,s,o){for(var d=0,h=s.length,v;d<h;d++)(v||!(d in s))&&(v||(v=Array.prototype.slice.call(s,0,d)),v[d]=s[d]);return l.concat(v||Array.prototype.slice.call(s))}typeof SuppressedError=="function"&&SuppressedError;var u=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:J0,f=Object.keys,m=Array.isArray;typeof Promise<"u"&&!u.Promise&&(u.Promise=Promise);function y(l,s){return typeof s!="object"||f(s).forEach(function(o){l[o]=s[o]}),l}var w=Object.getPrototypeOf,z={}.hasOwnProperty;function p(l,s){return z.call(l,s)}function S(l,s){typeof s=="function"&&(s=s(w(l))),(typeof Reflect>"u"?f:Reflect.ownKeys)(s).forEach(function(o){j(l,o,s[o])})}var D=Object.defineProperty;function j(l,s,o,d){D(l,s,y(o&&p(o,"get")&&typeof o.get=="function"?{get:o.get,set:o.set,configurable:!0}:{value:o,configurable:!0,writable:!0},d))}function V(l){return{from:function(s){return l.prototype=Object.create(s.prototype),j(l.prototype,"constructor",l),{extend:S.bind(null,l.prototype)}}}}var C=Object.getOwnPropertyDescriptor;function _(l,s){var o=C(l,s),d;return o||(d=w(l))&&_(d,s)}var N=[].slice;function M(l,s,o){return N.call(l,s,o)}function Z(l,s){return s(l)}function J(l){if(!l)throw new Error("Assertion Failed")}function X(l){u.setImmediate?setImmediate(l):setTimeout(l,0)}function F(l,s){return l.reduce(function(o,d,h){var v=s(d,h);return v&&(o[v[0]]=v[1]),o},{})}function oe(l,s){if(typeof s=="string"&&p(l,s))return l[s];if(!s)return l;if(typeof s!="string"){for(var o=[],d=0,h=s.length;d<h;++d){var v=oe(l,s[d]);o.push(v)}return o}var g=s.indexOf(".");if(g!==-1){var E=l[s.substr(0,g)];return E==null?void 0:oe(E,s.substr(g+1))}}function ue(l,s,o){if(!(!l||s===void 0)&&!("isFrozen"in Object&&Object.isFrozen(l)))if(typeof s!="string"&&"length"in s){J(typeof o!="string"&&"length"in o);for(var d=0,h=s.length;d<h;++d)ue(l,s[d],o[d])}else{var v=s.indexOf(".");if(v!==-1){var g=s.substr(0,v),E=s.substr(v+1);if(E==="")o===void 0?m(l)&&!isNaN(parseInt(g))?l.splice(g,1):delete l[g]:l[g]=o;else{var T=l[g];if(!T||!p(l,g)){if(o===void 0)return;T=l[g]={}}ue(T,E,o)}}else o===void 0?m(l)&&!isNaN(parseInt(s))?l.splice(s,1):delete l[s]:l[s]=o}}function Ne(l,s){typeof s=="string"?ue(l,s,void 0):"length"in s&&[].map.call(s,function(o){ue(l,o,void 0)})}function an(l){var s={};for(var o in l)p(l,o)&&(s[o]=l[o]);return s}var Le=[].concat;function ze(l){return Le.apply([],l)}var Ue="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(ze([8,16,32,64].map(function(l){return["Int","Uint","Float"].map(function(s){return s+l+"Array"})}))).filter(function(l){return u[l]}),ee=new Set(Ue.map(function(l){return u[l]}));function me(l){var s={};for(var o in l)if(p(l,o)){var d=l[o];s[o]=!d||typeof d!="object"||ee.has(d.constructor)?d:me(d)}return s}var ge=null;function Ce(l){ge=new WeakMap;var s=Q(l);return ge=null,s}function Q(l){if(!l||typeof l!="object")return l;var s=ge.get(l);if(s)return s;if(m(l)){s=[],ge.set(l,s);for(var o=0,d=l.length;o<d;++o)s.push(Q(l[o]))}else if(ee.has(l.constructor))s=l;else{var h=w(l);s=h===Object.prototype?{}:Object.create(h),ge.set(l,s);for(var v in l)p(l,v)&&(s[v]=Q(l[v]))}return s}var ie={}.toString;function be(l){return ie.call(l).slice(8,-1)}var Ye=typeof Symbol<"u"?Symbol.iterator:"@@iterator",cn=typeof Ye=="symbol"?function(l){var s;return l!=null&&(s=l[Ye])&&s.apply(l)}:function(){return null};function Ze(l,s){var o=l.indexOf(s);return o>=0&&l.splice(o,1),o>=0}var kn={};function W(l){var s,o,d,h;if(arguments.length===1){if(m(l))return l.slice();if(this===kn&&typeof l=="string")return[l];if(h=cn(l)){for(o=[];d=h.next(),!d.done;)o.push(d.value);return o}if(l==null)return[l];if(s=l.length,typeof s=="number"){for(o=new Array(s);s--;)o[s]=l[s];return o}return[l]}for(s=arguments.length,o=new Array(s);s--;)o[s]=arguments[s];return o}var we=typeof Symbol<"u"?function(l){return l[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},un=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],ne=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],rn=un.concat(ne),nt={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function ce(l,s){this.name=l,this.message=s}V(ce).from(Error).extend({toString:function(){return this.name+": "+this.message}});function Me(l,s){return l+". Errors: "+Object.keys(s).map(function(o){return s[o].toString()}).filter(function(o,d,h){return h.indexOf(o)===d}).join(`
`)}function gn(l,s,o,d){this.failures=s,this.failedKeys=d,this.successCount=o,this.message=Me(l,s)}V(gn).from(ce);function En(l,s){this.name="BulkError",this.failures=Object.keys(s).map(function(o){return s[o]}),this.failuresByPos=s,this.message=Me(l,this.failures)}V(En).from(ce);var tr=rn.reduce(function(l,s){return l[s]=s+"Error",l},{}),Es=ce,fe=rn.reduce(function(l,s){var o=s+"Error";function d(h,v){this.name=o,h?typeof h=="string"?(this.message="".concat(h).concat(v?`
 `+v:""),this.inner=v||null):typeof h=="object"&&(this.message="".concat(h.name," ").concat(h.message),this.inner=h):(this.message=nt[s]||o,this.inner=null)}return V(d).from(Es),l[s]=d,l},{});fe.Syntax=SyntaxError,fe.Type=TypeError,fe.Range=RangeError;var ar=ne.reduce(function(l,s){return l[s+"Error"]=fe[s],l},{});function Fi(l,s){if(!l||l instanceof ce||l instanceof TypeError||l instanceof SyntaxError||!l.name||!ar[l.name])return l;var o=new ar[l.name](s||l.message,l);return"stack"in l&&j(o,"stack",{get:function(){return this.inner.stack}}),o}var Ts=rn.reduce(function(l,s){return["Syntax","Type","Range"].indexOf(s)===-1&&(l[s+"Error"]=fe[s]),l},{});Ts.ModifyError=gn,Ts.DexieError=ce,Ts.BulkError=En;function $e(){}function Ji(l){return l}function u2(l,s){return l==null||l===Ji?s:function(o){return s(l(o))}}function rr(l,s){return function(){l.apply(this,arguments),s.apply(this,arguments)}}function o2(l,s){return l===$e?s:function(){var o=l.apply(this,arguments);o!==void 0&&(arguments[0]=o);var d=this.onsuccess,h=this.onerror;this.onsuccess=null,this.onerror=null;var v=s.apply(this,arguments);return d&&(this.onsuccess=this.onsuccess?rr(d,this.onsuccess):d),h&&(this.onerror=this.onerror?rr(h,this.onerror):h),v!==void 0?v:o}}function c2(l,s){return l===$e?s:function(){l.apply(this,arguments);var o=this.onsuccess,d=this.onerror;this.onsuccess=this.onerror=null,s.apply(this,arguments),o&&(this.onsuccess=this.onsuccess?rr(o,this.onsuccess):o),d&&(this.onerror=this.onerror?rr(d,this.onerror):d)}}function f2(l,s){return l===$e?s:function(){var o=l.apply(this,arguments),d=arguments[0];y(d,o);var h=this.onsuccess,v=this.onerror;this.onsuccess=null,this.onerror=null;var g=s.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?rr(h,this.onsuccess):h),v&&(this.onerror=this.onerror?rr(v,this.onerror):v),o===void 0?g===void 0?void 0:g:y(o,g)}}function d2(l,s){return l===$e?s:function(){return s.apply(this,arguments)===!1?!1:l.apply(this,arguments)}}function Fo(l,s){return l===$e?s:function(){var o=l.apply(this,arguments);if(o&&typeof o.then=="function"){for(var d=this,h=arguments.length,v=new Array(h);h--;)v[h]=arguments[h];return o.then(function(){return s.apply(d,v)})}return s.apply(this,arguments)}}var Rt=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function h0(l,s){Rt=l}var Wi={},m0=100,Jo=typeof Promise>"u"?[]:function(){var l=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[l,w(l),l];var s=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[s,w(s),l]}(),v0=Jo[0],p0=Jo[1],h2=Jo[2],m2=p0&&p0.then,ir=v0&&v0.constructor,Wo=!!h2;function v2(){queueMicrotask(y2)}var el=function(l,s){nl.push([l,s]),zs&&(v2(),zs=!1)},ec=!0,zs=!0,lr=[],Cs=[],nc=Ji,Ft={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:$e,pgp:!1,env:{},finalize:$e},ve=Ft,nl=[],sr=0,_s=[];function se(l){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var s=this._PSD=ve;if(typeof l!="function"){if(l!==Wi)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&ac(this,this._value);return}this._state=null,this._value=null,++s.ref,g0(this,l)}var tc={get:function(){var l=ve,s=Ds;function o(d,h){var v=this,g=!l.global&&(l!==ve||s!==Ds),E=g&&!ya(),T=new se(function(O,A){rc(v,new y0(S0(d,l,g,E),S0(h,l,g,E),O,A,l))});return this._consoleTask&&(T._consoleTask=this._consoleTask),T}return o.prototype=Wi,o},set:function(l){j(this,"then",l&&l.prototype===Wi?tc:{get:function(){return l},set:tc.set})}};S(se.prototype,{then:tc,_then:function(l,s){rc(this,new y0(null,null,l,s,ve))},catch:function(l){if(arguments.length===1)return this.then(null,l);var s=arguments[0],o=arguments[1];return typeof s=="function"?this.then(null,function(d){return d instanceof s?o(d):Os(d)}):this.then(null,function(d){return d&&d.name===s?o(d):Os(d)})},finally:function(l){return this.then(function(s){return se.resolve(l()).then(function(){return s})},function(s){return se.resolve(l()).then(function(){return Os(s)})})},timeout:function(l,s){var o=this;return l<1/0?new se(function(d,h){var v=setTimeout(function(){return h(new fe.Timeout(s))},l);o.then(d,h).finally(clearTimeout.bind(null,v))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&j(se.prototype,Symbol.toStringTag,"Dexie.Promise"),Ft.env=x0();function y0(l,s,o,d,h){this.onFulfilled=typeof l=="function"?l:null,this.onRejected=typeof s=="function"?s:null,this.resolve=o,this.reject=d,this.psd=h}S(se,{all:function(){var l=W.apply(null,arguments).map(As);return new se(function(s,o){l.length===0&&s([]);var d=l.length;l.forEach(function(h,v){return se.resolve(h).then(function(g){l[v]=g,--d||s(l)},o)})})},resolve:function(l){if(l instanceof se)return l;if(l&&typeof l.then=="function")return new se(function(o,d){l.then(o,d)});var s=new se(Wi,!0,l);return s},reject:Os,race:function(){var l=W.apply(null,arguments).map(As);return new se(function(s,o){l.map(function(d){return se.resolve(d).then(s,o)})})},PSD:{get:function(){return ve},set:function(l){return ve=l}},totalEchoes:{get:function(){return Ds}},newPSD:pa,usePSD:ur,scheduler:{get:function(){return el},set:function(l){el=l}},rejectionMapper:{get:function(){return nc},set:function(l){nc=l}},follow:function(l,s){return new se(function(o,d){return pa(function(h,v){var g=ve;g.unhandleds=[],g.onunhandled=v,g.finalize=rr(function(){var E=this;g2(function(){E.unhandleds.length===0?h():v(E.unhandleds[0])})},g.finalize),l()},s,o,d)})}}),ir&&(ir.allSettled&&j(se,"allSettled",function(){var l=W.apply(null,arguments).map(As);return new se(function(s){l.length===0&&s([]);var o=l.length,d=new Array(o);l.forEach(function(h,v){return se.resolve(h).then(function(g){return d[v]={status:"fulfilled",value:g}},function(g){return d[v]={status:"rejected",reason:g}}).then(function(){return--o||s(d)})})})}),ir.any&&typeof AggregateError<"u"&&j(se,"any",function(){var l=W.apply(null,arguments).map(As);return new se(function(s,o){l.length===0&&o(new AggregateError([]));var d=l.length,h=new Array(d);l.forEach(function(v,g){return se.resolve(v).then(function(E){return s(E)},function(E){h[g]=E,--d||o(new AggregateError(h))})})})}),ir.withResolvers&&(se.withResolvers=ir.withResolvers));function g0(l,s){try{s(function(o){if(l._state===null){if(o===l)throw new TypeError("A promise cannot be resolved with itself.");var d=l._lib&&Ir();o&&typeof o.then=="function"?g0(l,function(h,v){o instanceof se?o._then(h,v):o.then(h,v)}):(l._state=!0,l._value=o,b0(l)),d&&Gr()}},ac.bind(null,l))}catch(o){ac(l,o)}}function ac(l,s){if(Cs.push(s),l._state===null){var o=l._lib&&Ir();s=nc(s),l._state=!1,l._value=s,b2(l),b0(l),o&&Gr()}}function b0(l){var s=l._listeners;l._listeners=[];for(var o=0,d=s.length;o<d;++o)rc(l,s[o]);var h=l._PSD;--h.ref||h.finalize(),sr===0&&(++sr,el(function(){--sr===0&&ic()},[]))}function rc(l,s){if(l._state===null){l._listeners.push(s);return}var o=l._state?s.onFulfilled:s.onRejected;if(o===null)return(l._state?s.resolve:s.reject)(l._value);++s.psd.ref,++sr,el(p2,[o,l,s])}function p2(l,s,o){try{var d,h=s._value;!s._state&&Cs.length&&(Cs=[]),d=Rt&&s._consoleTask?s._consoleTask.run(function(){return l(h)}):l(h),!s._state&&Cs.indexOf(h)===-1&&x2(s),o.resolve(d)}catch(v){o.reject(v)}finally{--sr===0&&ic(),--o.psd.ref||o.psd.finalize()}}function y2(){ur(Ft,function(){Ir()&&Gr()})}function Ir(){var l=ec;return ec=!1,zs=!1,l}function Gr(){var l,s,o;do for(;nl.length>0;)for(l=nl,nl=[],o=l.length,s=0;s<o;++s){var d=l[s];d[0].apply(null,d[1])}while(nl.length>0);ec=!0,zs=!0}function ic(){var l=lr;lr=[],l.forEach(function(d){d._PSD.onunhandled.call(null,d._value,d)});for(var s=_s.slice(0),o=s.length;o;)s[--o]()}function g2(l){function s(){l(),_s.splice(_s.indexOf(s),1)}_s.push(s),++sr,el(function(){--sr===0&&ic()},[])}function b2(l){lr.some(function(s){return s._value===l._value})||lr.push(l)}function x2(l){for(var s=lr.length;s;)if(lr[--s]._value===l._value){lr.splice(s,1);return}}function Os(l){return new se(Wi,!1,l)}function ln(l,s){var o=ve;return function(){var d=Ir(),h=ve;try{return ga(o,!0),l.apply(this,arguments)}catch(v){s&&s(v)}finally{ga(h,!1),d&&Gr()}}}var Tn={awaits:0,echoes:0,id:0},S2=0,Ns=[],js=0,Ds=0,w2=0;function pa(l,s,o,d){var h=ve,v=Object.create(h);v.parent=h,v.ref=0,v.global=!1,v.id=++w2,Ft.env,v.env=Wo?{Promise:se,PromiseProp:{value:se,configurable:!0,writable:!0},all:se.all,race:se.race,allSettled:se.allSettled,any:se.any,resolve:se.resolve,reject:se.reject}:{},s&&y(v,s),++h.ref,v.finalize=function(){--this.parent.ref||this.parent.finalize()};var g=ur(v,l,o,d);return v.ref===0&&v.finalize(),g}function Vr(){return Tn.id||(Tn.id=++S2),++Tn.awaits,Tn.echoes+=m0,Tn.id}function ya(){return Tn.awaits?(--Tn.awaits===0&&(Tn.id=0),Tn.echoes=Tn.awaits*m0,!0):!1}(""+m2).indexOf("[native code]")===-1&&(Vr=ya=$e);function As(l){return Tn.echoes&&l&&l.constructor===ir?(Vr(),l.then(function(s){return ya(),s},function(s){return ya(),hn(s)})):l}function E2(l){++Ds,(!Tn.echoes||--Tn.echoes===0)&&(Tn.echoes=Tn.awaits=Tn.id=0),Ns.push(ve),ga(l,!0)}function T2(){var l=Ns[Ns.length-1];Ns.pop(),ga(l,!1)}function ga(l,s){var o=ve;if((s?Tn.echoes&&(!js++||l!==ve):js&&(!--js||l!==ve))&&queueMicrotask(s?E2.bind(null,l):T2),l!==ve&&(ve=l,o===Ft&&(Ft.env=x0()),Wo)){var d=Ft.env.Promise,h=l.env;(o.global||l.global)&&(Object.defineProperty(u,"Promise",h.PromiseProp),d.all=h.all,d.race=h.race,d.resolve=h.resolve,d.reject=h.reject,h.allSettled&&(d.allSettled=h.allSettled),h.any&&(d.any=h.any))}}function x0(){var l=u.Promise;return Wo?{Promise:l,PromiseProp:Object.getOwnPropertyDescriptor(u,"Promise"),all:l.all,race:l.race,allSettled:l.allSettled,any:l.any,resolve:l.resolve,reject:l.reject}:{}}function ur(l,s,o,d,h){var v=ve;try{return ga(l,!0),s(o,d,h)}finally{ga(v,!1)}}function S0(l,s,o,d){return typeof l!="function"?l:function(){var h=ve;o&&Vr(),ga(s,!0);try{return l.apply(this,arguments)}finally{ga(h,!1),d&&queueMicrotask(ya)}}}function lc(l){Promise===ir&&Tn.echoes===0?js===0?l():enqueueNativeMicroTask(l):setTimeout(l,0)}var hn=se.reject;function sc(l,s,o,d){if(!l.idbdb||!l._state.openComplete&&!ve.letThrough&&!l._vip){if(l._state.openComplete)return hn(new fe.DatabaseClosed(l._state.dbOpenError));if(!l._state.isBeingOpened){if(!l._state.autoOpen)return hn(new fe.DatabaseClosed);l.open().catch($e)}return l._state.dbReadyPromise.then(function(){return sc(l,s,o,d)})}else{var h=l._createTransaction(s,o,l._dbSchema);try{h.create(),l._state.PR1398_maxLoop=3}catch(v){return v.name===tr.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return sc(l,s,o,d)})):hn(v)}return h._promise(s,function(v,g){return pa(function(){return ve.trans=h,d(v,g,h)})}).then(function(v){if(s==="readwrite")try{h.idbtrans.commit()}catch{}return s==="readonly"?v:h._completion.then(function(){return v})})}}var w0="4.4.7",or="￿",uc=-1/0,Jt="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",E0="String expected.",T0=1e3,Rs="__dbnames",oc="readonly",cc="readwrite";function cr(l,s){return l?s?function(){return l.apply(this,arguments)&&s.apply(this,arguments)}:l:s}var z0={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Ms(l){return typeof l=="string"&&!/\./.test(l)?function(s){return s[l]===void 0&&l in s&&(s=Ce(s),delete s[l]),s}:function(s){return s}}function C0(){throw fe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Be(l,s){try{var o=_0(l),d=_0(s);if(o!==d)return o==="Array"?1:d==="Array"?-1:o==="binary"?1:d==="binary"?-1:o==="string"?1:d==="string"?-1:o==="Date"?1:d!=="Date"?NaN:-1;switch(o){case"number":case"Date":case"string":return l>s?1:l<s?-1:0;case"binary":return C2(O0(l),O0(s));case"Array":return z2(l,s)}}catch{}return NaN}function z2(l,s){for(var o=l.length,d=s.length,h=o<d?o:d,v=0;v<h;++v){var g=Be(l[v],s[v]);if(g!==0)return g}return o===d?0:o<d?-1:1}function C2(l,s){for(var o=l.length,d=s.length,h=o<d?o:d,v=0;v<h;++v)if(l[v]!==s[v])return l[v]<s[v]?-1:1;return o===d?0:o<d?-1:1}function _0(l){var s=typeof l;if(s!=="object")return s;if(ArrayBuffer.isView(l))return"binary";var o=be(l);return o==="ArrayBuffer"?"binary":o}function O0(l){return l instanceof Uint8Array?l:ArrayBuffer.isView(l)?new Uint8Array(l.buffer,l.byteOffset,l.byteLength):new Uint8Array(l)}function Bs(l,s,o){var d=l.schema.yProps;return d?(s&&o.numFailures>0&&(s=s.filter(function(h,v){return!o.failures[v]})),Promise.all(d.map(function(h){var v=h.updatesTable;return s?l.db.table(v).where("k").anyOf(s).delete():l.db.table(v).clear()})).then(function(){return o})):o}var tl=function(){function l(s){this["@@propmod"]=s}return l.prototype.execute=function(s){var o,d=this["@@propmod"];if(d.add!==void 0){var h=d.add;if(m(h))return i(i([],m(s)?s:[],!0),h).sort();if(typeof h=="number")return(Number(s)||0)+h;if(typeof h=="bigint")try{return BigInt(s)+h}catch{return BigInt(0)+h}throw new TypeError("Invalid term ".concat(h))}if(d.remove!==void 0){var v=d.remove;if(m(v))return m(s)?s.filter(function(E){return!v.includes(E)}).sort():[];if(typeof v=="number")return Number(s)-v;if(typeof v=="bigint")try{return BigInt(s)-v}catch{return BigInt(0)-v}throw new TypeError("Invalid subtrahend ".concat(v))}var g=(o=d.replacePrefix)===null||o===void 0?void 0:o[0];return g&&typeof s=="string"&&s.startsWith(g)?d.replacePrefix[1]+s.substring(g.length):s},l}();function N0(l,s){for(var o=f(s),d=o.length,h=!1,v=0;v<d;++v){var g=o[v],E=s[g],T=oe(l,g);E instanceof tl?(ue(l,g,E.execute(T)),h=!0):T!==E&&(ue(l,g,E),h=!0)}return h}var j0=function(){function l(){}return l.prototype._trans=function(s,o,d){var h=this._tx||ve.trans,v=this.name,g=Rt&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(s==="readonly"?"read":"write"," ").concat(this.name));function E(A,U,H){if(!H.schema[v])throw new fe.NotFound("Table "+v+" not part of transaction");return o(H.idbtrans,H)}var T=Ir();try{var O=h&&h.db._novip===this.db._novip?h===ve.trans?h._promise(s,E,d):pa(function(){return h._promise(s,E,d)},{trans:h,transless:ve.transless||ve}):sc(this.db,s,[this.name],E);return g&&(O._consoleTask=g,O=O.catch(function(A){return console.trace(A),hn(A)})),O}finally{T&&Gr()}},l.prototype.get=function(s,o){var d=this;return s&&s.constructor===Object?this.where(s).first(o):s==null?hn(new fe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(h){return d.core.get({trans:h,key:s}).then(function(v){return d.hook.reading.fire(v)})}).then(o)},l.prototype.where=function(s){if(typeof s=="string")return new this.db.WhereClause(this,s);if(m(s))return new this.db.WhereClause(this,"[".concat(s.join("+"),"]"));var o=f(s);if(o.length===1)return this.where(o[0]).equals(s[o[0]]);var d=this.schema.indexes.concat(this.schema.primKey).filter(function(A){if(A.compound&&o.every(function(H){return A.keyPath.indexOf(H)>=0})){for(var U=0;U<o.length;++U)if(o.indexOf(A.keyPath[U])===-1)return!1;return!0}return!1}).sort(function(A,U){return A.keyPath.length-U.keyPath.length})[0];if(d&&this.db._maxKey!==or){var h=d.keyPath.slice(0,o.length);return this.where(h).equals(h.map(function(A){return s[A]}))}!d&&Rt&&console.warn("The query ".concat(JSON.stringify(s)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(o.join("+"),"]"));var v=this.schema.idxByName;function g(A,U){return Be(A,U)===0}var E=o.reduce(function(A,U){var H=A[0],P=A[1],R=v[U],B=s[U];return[H||R,H||!R?cr(P,R&&R.multi?function(Y){var L=oe(Y,U);return m(L)&&L.some(function($){return g(B,$)})}:function(Y){return g(B,oe(Y,U))}):P]},[null,null]),T=E[0],O=E[1];return T?this.where(T.name).equals(s[T.keyPath]).filter(O):d?this.filter(O):this.where(o).equals("")},l.prototype.filter=function(s){return this.toCollection().and(s)},l.prototype.count=function(s){return this.toCollection().count(s)},l.prototype.offset=function(s){return this.toCollection().offset(s)},l.prototype.limit=function(s){return this.toCollection().limit(s)},l.prototype.each=function(s){return this.toCollection().each(s)},l.prototype.toArray=function(s){return this.toCollection().toArray(s)},l.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},l.prototype.orderBy=function(s){return new this.db.Collection(new this.db.WhereClause(this,m(s)?"[".concat(s.join("+"),"]"):s))},l.prototype.reverse=function(){return this.toCollection().reverse()},l.prototype.mapToClass=function(s){var o=this,d=o.db,h=o.name;this.schema.mappedClass=s,s.prototype instanceof C0&&(s=function(T){a(O,T);function O(){return T!==null&&T.apply(this,arguments)||this}return Object.defineProperty(O.prototype,"db",{get:function(){return d},enumerable:!1,configurable:!0}),O.prototype.table=function(){return h},O}(s));for(var v=new Set,g=s.prototype;g;g=w(g))Object.getOwnPropertyNames(g).forEach(function(T){return v.add(T)});var E=function(T){if(!T)return T;var O=Object.create(s.prototype);for(var A in T)if(!v.has(A))try{O[A]=T[A]}catch{}return O};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=E,this.hook("reading",E),s},l.prototype.defineClass=function(){function s(o){y(this,o)}return this.mapToClass(s)},l.prototype.add=function(s,o){var d=this,h=this.schema.primKey,v=h.auto,g=h.keyPath,E=s;return g&&v&&(E=Ms(g)(s)),this._trans("readwrite",function(T){return d.core.mutate({trans:T,type:"add",keys:o!=null?[o]:null,values:[E]})}).then(function(T){return T.numFailures?se.reject(T.failures[0]):T.lastResult}).then(function(T){if(g)try{ue(s,g,T)}catch{}return T})},l.prototype.upsert=function(s,o){var d=this,h=this.schema.primKey.keyPath;return this._trans("readwrite",function(v){return d.core.get({trans:v,key:s}).then(function(g){var E=g??{};return N0(E,o),h&&ue(E,h,s),d.core.mutate({trans:v,type:"put",values:[E],keys:[s],upsert:!0,updates:{keys:[s],changeSpecs:[o]}}).then(function(T){return T.numFailures?se.reject(T.failures[0]):!!g})})})},l.prototype.update=function(s,o){if(typeof s=="object"&&!m(s)){var d=oe(s,this.schema.primKey.keyPath);return d===void 0?hn(new fe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(d).modify(o)}else return this.where(":id").equals(s).modify(o)},l.prototype.put=function(s,o){var d=this,h=this.schema.primKey,v=h.auto,g=h.keyPath,E=s;return g&&v&&(E=Ms(g)(s)),this._trans("readwrite",function(T){return d.core.mutate({trans:T,type:"put",values:[E],keys:o!=null?[o]:null})}).then(function(T){return T.numFailures?se.reject(T.failures[0]):T.lastResult}).then(function(T){if(g)try{ue(s,g,T)}catch{}return T})},l.prototype.delete=function(s){var o=this;return this._trans("readwrite",function(d){return o.core.mutate({trans:d,type:"delete",keys:[s]}).then(function(h){return Bs(o,[s],h)}).then(function(h){return h.numFailures?se.reject(h.failures[0]):void 0})})},l.prototype.clear=function(){var s=this;return this._trans("readwrite",function(o){return s.core.mutate({trans:o,type:"deleteRange",range:z0}).then(function(d){return Bs(s,null,d)})}).then(function(o){return o.numFailures?se.reject(o.failures[0]):void 0})},l.prototype.bulkGet=function(s){var o=this;return this._trans("readonly",function(d){return o.core.getMany({keys:s,trans:d}).then(function(h){return h.map(function(v){return o.hook.reading.fire(v)})})})},l.prototype.bulkAdd=function(s,o,d){var h=this,v=Array.isArray(o)?o:void 0;d=d||(v?void 0:o);var g=d?d.allKeys:void 0;return this._trans("readwrite",function(E){var T=h.schema.primKey,O=T.auto,A=T.keyPath;if(A&&v)throw new fe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(v&&v.length!==s.length)throw new fe.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,H=A&&O?s.map(Ms(A)):s;return h.core.mutate({trans:E,type:"add",keys:v,values:H,wantResults:g}).then(function(P){var R=P.numFailures,B=P.results,Y=P.lastResult,L=P.failures,$=g?B:Y;if(R===0)return $;throw new En("".concat(h.name,".bulkAdd(): ").concat(R," of ").concat(U," operations failed"),L)})})},l.prototype.bulkPut=function(s,o,d){var h=this,v=Array.isArray(o)?o:void 0;d=d||(v?void 0:o);var g=d?d.allKeys:void 0;return this._trans("readwrite",function(E){var T=h.schema.primKey,O=T.auto,A=T.keyPath;if(A&&v)throw new fe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(v&&v.length!==s.length)throw new fe.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,H=A&&O?s.map(Ms(A)):s;return h.core.mutate({trans:E,type:"put",keys:v,values:H,wantResults:g}).then(function(P){var R=P.numFailures,B=P.results,Y=P.lastResult,L=P.failures,$=g?B:Y;if(R===0)return $;throw new En("".concat(h.name,".bulkPut(): ").concat(R," of ").concat(U," operations failed"),L)})})},l.prototype.bulkUpdate=function(s){var o=this,d=s.map(function(g){return g.key}),h=s.map(function(g){return g.changes}),v=[];return this._trans("readwrite",function(g){var E=o.core;return E.getMany({trans:g,keys:d,cache:"clone"}).then(function(T){var O=E.schema.primaryKey,A=O.outbound,U=O.extractKey,H=[],P=[];s.forEach(function(B,Y){var L=B.key,$=B.changes,I=T[Y];if(I){for(var q=0,K=Object.keys($);q<K.length;q++){var le=K[q];ue(I,le,$[le])}if(!A&&Be(U(I),L)!==0)throw new fe.Constraint("Cannot update primary key in bulkUpdate()");v.push(Y),H.push(L),P.push(I)}});var R=H.length;return E.mutate({trans:g,type:"put",keys:H,values:P,updates:{keys:d,changeSpecs:h}}).then(function(B){var Y=B.numFailures,L=B.failures;if(Y===0)return R;for(var $=0,I=Object.keys(L);$<I.length;$++){var q=I[$],K=v[Number(q)];if(K!=null){var le=L[q];delete L[q],L[K]=le}}throw new En("".concat(o.name,".bulkUpdate(): ").concat(Y," of ").concat(R," operations failed"),L)})})})},l.prototype.bulkDelete=function(s){var o=this,d=s.length;return this._trans("readwrite",function(h){return o.core.mutate({trans:h,type:"delete",keys:s}).then(function(v){return Bs(o,s,v)})}).then(function(h){var v=h.numFailures,g=h.lastResult,E=h.failures;if(v===0)return g;throw new En("".concat(o.name,".bulkDelete(): ").concat(v," of ").concat(d," operations failed"),E)})},l}();function al(l){var s={},o=function(E,T){if(T){for(var O=arguments.length,A=new Array(O-1);--O;)A[O-1]=arguments[O];return s[E].subscribe.apply(null,A),l}else if(typeof E=="string")return s[E]};o.addEventType=v;for(var d=1,h=arguments.length;d<h;++d)v(arguments[d]);return o;function v(E,T,O){if(typeof E=="object")return g(E);T||(T=d2),O||(O=$e);var A={subscribers:[],fire:O,subscribe:function(U){A.subscribers.indexOf(U)===-1&&(A.subscribers.push(U),A.fire=T(A.fire,U))},unsubscribe:function(U){A.subscribers=A.subscribers.filter(function(H){return H!==U}),A.fire=A.subscribers.reduce(T,O)}};return s[E]=o[E]=A,A}function g(E){f(E).forEach(function(T){var O=E[T];if(m(O))v(T,E[T][0],E[T][1]);else if(O==="asap")var A=v(T,Ji,function(){for(var H=arguments.length,P=new Array(H);H--;)P[H]=arguments[H];A.subscribers.forEach(function(R){X(function(){R.apply(null,P)})})});else throw new fe.InvalidArgument("Invalid event config")})}}function rl(l,s){return V(s).from({prototype:l}),s}function _2(l){return rl(j0.prototype,function(o,d,h){this.db=l,this._tx=h,this.name=o,this.schema=d,this.hook=l._allTables[o]?l._allTables[o].hook:al(null,{creating:[o2,$e],reading:[u2,Ji],updating:[f2,$e],deleting:[c2,$e]})})}function $r(l,s){return!(l.filter||l.algorithm||l.or)&&(s?l.justLimit:!l.replayFilter)}function fc(l,s){l.filter=cr(l.filter,s)}function dc(l,s,o){var d=l.replayFilter;l.replayFilter=d?function(){return cr(d(),s())}:s,l.justLimit=o&&!d}function O2(l,s){l.isMatch=cr(l.isMatch,s)}function Us(l,s){if(l.isPrimKey)return s.primaryKey;var o=s.getIndexByKeyPath(l.index);if(!o)throw new fe.Schema("KeyPath "+l.index+" on object store "+s.name+" is not indexed");return o}function D0(l,s,o){var d=Us(l,s.schema);return s.openCursor({trans:o,values:!l.keysOnly,reverse:l.dir==="prev",unique:!!l.unique,query:{index:d,range:l.range}})}function Hs(l,s,o,d){var h=l.replayFilter?cr(l.filter,l.replayFilter()):l.filter;if(l.or){var v={},g=function(E,T,O){if(!h||h(T,O,function(H){return T.stop(H)},function(H){return T.fail(H)})){var A=T.primaryKey,U=""+A;U==="[object ArrayBuffer]"&&(U=""+new Uint8Array(A)),p(v,U)||(v[U]=!0,s(E,T,O))}};return Promise.all([l.or._iterate(g,o),A0(D0(l,d,o),l.algorithm,g,!l.keysOnly&&l.valueMapper)])}else return A0(D0(l,d,o),cr(l.algorithm,h),s,!l.keysOnly&&l.valueMapper)}function A0(l,s,o,d){var h=d?function(g,E,T){return o(d(g),E,T)}:o,v=ln(h);return l.then(function(g){if(g)return g.start(function(){var E=function(){return g.continue()};(!s||s(g,function(T){return E=T},function(T){g.stop(T),E=$e},function(T){g.fail(T),E=$e}))&&v(g.value,g,function(T){return E=T}),E()})})}var N2=function(){function l(){}return l.prototype._read=function(s,o){var d=this._ctx;return d.error?d.table._trans(null,hn.bind(null,d.error)):d.table._trans("readonly",s).then(o)},l.prototype._write=function(s){var o=this._ctx;return o.error?o.table._trans(null,hn.bind(null,o.error)):o.table._trans("readwrite",s,"locked")},l.prototype._addAlgorithm=function(s){var o=this._ctx;o.algorithm=cr(o.algorithm,s)},l.prototype._iterate=function(s,o){return Hs(this._ctx,s,o,this._ctx.table.core)},l.prototype.clone=function(s){var o=Object.create(this.constructor.prototype),d=Object.create(this._ctx);return s&&y(d,s),o._ctx=d,o},l.prototype.raw=function(){return this._ctx.valueMapper=null,this},l.prototype.each=function(s){var o=this._ctx;return this._read(function(d){return Hs(o,s,d,o.table.core)})},l.prototype.count=function(s){var o=this;return this._read(function(d){var h=o._ctx,v=h.table.core;if($r(h,!0))return v.count({trans:d,query:{index:Us(h,v.schema),range:h.range}}).then(function(E){return Math.min(E,h.limit)});var g=0;return Hs(h,function(){return++g,!1},d,v).then(function(){return g})}).then(s)},l.prototype.sortBy=function(s,o){var d=s.split(".").reverse(),h=d[0],v=d.length-1;function g(O,A){return A?g(O[d[A]],A-1):O[h]}var E=this._ctx.dir==="next"?1:-1;function T(O,A){var U=g(O,v),H=g(A,v);return Be(U,H)*E}return this.toArray(function(O){return O.slice().sort(T)}).then(o)},l.prototype.toArray=function(s){var o=this;return this._read(function(d){var h=o._ctx;if($r(h,!0)&&h.limit>0){var v=h.valueMapper,g=Us(h,h.table.core.schema);return h.table.core.query({trans:d,limit:h.limit,values:!0,direction:h.dir==="prev"?"prev":void 0,query:{index:g,range:h.range}}).then(function(T){var O=T.result;return v?O.map(v):O})}else{var E=[];return Hs(h,function(T){return E.push(T)},d,h.table.core).then(function(){return E})}},s)},l.prototype.offset=function(s){var o=this._ctx;return s<=0?this:(o.offset+=s,$r(o)?dc(o,function(){var d=s;return function(h,v){return d===0?!0:d===1?(--d,!1):(v(function(){h.advance(d),d=0}),!1)}}):dc(o,function(){var d=s;return function(){return--d<0}}),this)},l.prototype.limit=function(s){return this._ctx.limit=Math.min(this._ctx.limit,s),dc(this._ctx,function(){var o=s;return function(d,h,v){return--o<=0&&h(v),o>=0}},!0),this},l.prototype.until=function(s,o){return fc(this._ctx,function(d,h,v){return s(d.value)?(h(v),o):!0}),this},l.prototype.first=function(s){return this.limit(1).toArray(function(o){return o[0]}).then(s)},l.prototype.last=function(s){return this.reverse().first(s)},l.prototype.filter=function(s){return fc(this._ctx,function(o){return s(o.value)}),O2(this._ctx,s),this},l.prototype.and=function(s){return this.filter(s)},l.prototype.or=function(s){return new this.db.WhereClause(this._ctx.table,s,this)},l.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},l.prototype.desc=function(){return this.reverse()},l.prototype.eachKey=function(s){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(d,h){s(h.key,h)})},l.prototype.eachUniqueKey=function(s){return this._ctx.unique="unique",this.eachKey(s)},l.prototype.eachPrimaryKey=function(s){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(d,h){s(h.primaryKey,h)})},l.prototype.keys=function(s){var o=this._ctx;o.keysOnly=!o.isMatch;var d=[];return this.each(function(h,v){d.push(v.key)}).then(function(){return d}).then(s)},l.prototype.primaryKeys=function(s){var o=this._ctx;if($r(o,!0)&&o.limit>0)return this._read(function(h){var v=Us(o,o.table.core.schema);return o.table.core.query({trans:h,values:!1,limit:o.limit,direction:o.dir==="prev"?"prev":void 0,query:{index:v,range:o.range}})}).then(function(h){var v=h.result;return v}).then(s);o.keysOnly=!o.isMatch;var d=[];return this.each(function(h,v){d.push(v.primaryKey)}).then(function(){return d}).then(s)},l.prototype.uniqueKeys=function(s){return this._ctx.unique="unique",this.keys(s)},l.prototype.firstKey=function(s){return this.limit(1).keys(function(o){return o[0]}).then(s)},l.prototype.lastKey=function(s){return this.reverse().firstKey(s)},l.prototype.distinct=function(){var s=this._ctx,o=s.index&&s.table.schema.idxByName[s.index];if(!o||!o.multi)return this;var d={};return fc(this._ctx,function(h){var v=h.primaryKey.toString(),g=p(d,v);return d[v]=!0,!g}),this},l.prototype.modify=function(s){var o=this,d=this._ctx;return this._write(function(h){var v;typeof s=="function"?v=s:v=function(L){return N0(L,s)};var g=d.table.core,E=g.schema.primaryKey,T=E.outbound,O=E.extractKey,A=200,U=o.db._options.modifyChunkSize;U&&(typeof U=="object"?A=U[g.name]||U["*"]||200:A=U);var H=[],P=0,R=[],B=function(L,$){var I=$.failures,q=$.numFailures;P+=L-q;for(var K=0,le=f(I);K<le.length;K++){var ae=le[K];H.push(I[ae])}},Y=s===R0;return o.clone().primaryKeys().then(function(L){var $=$r(d)&&d.limit===1/0&&(typeof s!="function"||Y)&&{index:d.index,range:d.range},I=function(q){var K=Math.min(A,L.length-q),le=L.slice(q,q+K);return(Y?Promise.resolve([]):g.getMany({trans:h,keys:le,cache:"immutable"})).then(function(ae){var re=[],de=[],Ae=T?[]:null,pe=Y?le:[];if(!Y)for(var he=0;he<K;++he){var xe=ae[he],Ee={value:Ce(xe),primKey:L[q+he]};v.call(Ee,Ee.value,Ee)!==!1&&(Ee.value==null?pe.push(L[q+he]):!T&&Be(O(xe),O(Ee.value))!==0?(pe.push(L[q+he]),re.push(Ee.value)):(de.push(Ee.value),T&&Ae.push(L[q+he])))}return Promise.resolve(re.length>0&&g.mutate({trans:h,type:"add",values:re}).then(function(Je){for(var ye in Je.failures)pe.splice(parseInt(ye),1);B(re.length,Je)})).then(function(){return(de.length>0||$&&typeof s=="object")&&g.mutate({trans:h,type:"put",keys:Ae,values:de,criteria:$,changeSpec:typeof s!="function"&&s,isAdditionalChunk:q>0}).then(function(Je){return B(de.length,Je)})}).then(function(){return(pe.length>0||$&&Y)&&g.mutate({trans:h,type:"delete",keys:pe,criteria:$,isAdditionalChunk:q>0}).then(function(Je){return Bs(d.table,pe,Je)}).then(function(Je){return B(pe.length,Je)})}).then(function(){return L.length>q+K&&I(q+A)})})};return I(0).then(function(){if(H.length>0)throw new gn("Error modifying one or more objects",H,P,R);return L.length})})})},l.prototype.delete=function(){var s=this._ctx,o=s.range;return $r(s)&&!s.table.schema.yProps&&(s.isPrimKey||o.type===3)?this._write(function(d){var h=s.table.core.schema.primaryKey,v=o;return s.table.core.count({trans:d,query:{index:h,range:v}}).then(function(g){return s.table.core.mutate({trans:d,type:"deleteRange",range:v}).then(function(E){var T=E.failures,O=E.numFailures;if(O)throw new gn("Could not delete some values",Object.keys(T).map(function(A){return T[A]}),g-O);return g-O})})}):this.modify(R0)},l}(),R0=function(l,s){return s.value=null};function j2(l){return rl(N2.prototype,function(o,d){this.db=l;var h=z0,v=null;if(d)try{h=d()}catch(O){v=O}var g=o._ctx,E=g.table,T=E.hook.reading.fire;this._ctx={table:E,index:g.index,isPrimKey:!g.index||E.schema.primKey.keyPath&&g.index===E.schema.primKey.name,range:h,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:v,or:g.or,valueMapper:T!==Ji?T:null}})}function D2(l,s){return l<s?-1:l===s?0:1}function A2(l,s){return l>s?-1:l===s?0:1}function tt(l,s,o){var d=l instanceof B0?new l.Collection(l):l;return d._ctx.error=o?new o(s):new TypeError(s),d}function Qr(l){var s=new l.Collection(l,function(){return M0("")});return s._addAlgorithm(function(){return!1}),s}function R2(l){return l==="next"?function(s){return s.toUpperCase()}:function(s){return s.toLowerCase()}}function M2(l){return l==="next"?function(s){return s.toLowerCase()}:function(s){return s.toUpperCase()}}function B2(l,s,o,d,h,v){for(var g=Math.min(l.length,d.length),E=-1,T=0;T<g;++T){var O=s[T];if(O!==d[T])return h(l[T],o[T])<0?l.substr(0,T)+o[T]+o.substr(T+1):h(l[T],d[T])<0?l.substr(0,T)+d[T]+o.substr(T+1):E>=0?l.substr(0,E)+s[E]+o.substr(E+1):null;h(l[T],O)<0&&(E=T)}return g<d.length&&v==="next"?l+o.substr(l.length):g<l.length&&v==="prev"?l.substr(0,o.length):E<0?null:l.substr(0,E)+d[E]+o.substr(E+1)}function Ls(l,s,o,d){var h,v,g,E,T,O,A,U=o.length;if(!o.every(function(B){return typeof B=="string"}))return tt(l,E0);function H(B){h=R2(B),v=M2(B),g=B==="next"?D2:A2;var Y=o.map(function(L){return{lower:v(L),upper:h(L)}}).sort(function(L,$){return g(L.lower,$.lower)});E=Y.map(function(L){return L.upper}),T=Y.map(function(L){return L.lower}),O=B,A=B==="next"?"":d}H("next");var P=new l.Collection(l,function(){return ba(E[0],T[U-1]+d)});P._ondirectionchange=function(B){H(B)};var R=0;return P._addAlgorithm(function(B,Y,L){var $=B.key;if(typeof $!="string")return!1;var I=v($);if(s(I,T,R))return!0;for(var q=null,K=R;K<U;++K){var le=B2($,I,E[K],T[K],g,O);le===null&&q===null?R=K+1:(q===null||g(q,le)>0)&&(q=le)}return Y(q!==null?function(){B.continue(q+A)}:L),!1}),P}function ba(l,s,o,d){return{type:2,lower:l,upper:s,lowerOpen:o,upperOpen:d}}function M0(l){return{type:1,lower:l,upper:l}}var B0=function(){function l(){}return Object.defineProperty(l.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),l.prototype.between=function(s,o,d,h){d=d!==!1,h=h===!0;try{return this._cmp(s,o)>0||this._cmp(s,o)===0&&(d||h)&&!(d&&h)?Qr(this):new this.Collection(this,function(){return ba(s,o,!d,!h)})}catch{return tt(this,Jt)}},l.prototype.equals=function(s){return s==null?tt(this,Jt):new this.Collection(this,function(){return M0(s)})},l.prototype.above=function(s){return s==null?tt(this,Jt):new this.Collection(this,function(){return ba(s,void 0,!0)})},l.prototype.aboveOrEqual=function(s){return s==null?tt(this,Jt):new this.Collection(this,function(){return ba(s,void 0,!1)})},l.prototype.below=function(s){return s==null?tt(this,Jt):new this.Collection(this,function(){return ba(void 0,s,!1,!0)})},l.prototype.belowOrEqual=function(s){return s==null?tt(this,Jt):new this.Collection(this,function(){return ba(void 0,s)})},l.prototype.startsWith=function(s){return typeof s!="string"?tt(this,E0):this.between(s,s+or,!0,!0)},l.prototype.startsWithIgnoreCase=function(s){return s===""?this.startsWith(s):Ls(this,function(o,d){return o.indexOf(d[0])===0},[s],or)},l.prototype.equalsIgnoreCase=function(s){return Ls(this,function(o,d){return o===d[0]},[s],"")},l.prototype.anyOfIgnoreCase=function(){var s=W.apply(kn,arguments);return s.length===0?Qr(this):Ls(this,function(o,d){return d.indexOf(o)!==-1},s,"")},l.prototype.startsWithAnyOfIgnoreCase=function(){var s=W.apply(kn,arguments);return s.length===0?Qr(this):Ls(this,function(o,d){return d.some(function(h){return o.indexOf(h)===0})},s,or)},l.prototype.anyOf=function(){var s=this,o=W.apply(kn,arguments),d=this._cmp;try{o.sort(d)}catch{return tt(this,Jt)}if(o.length===0)return Qr(this);var h=new this.Collection(this,function(){return ba(o[0],o[o.length-1])});h._ondirectionchange=function(g){d=g==="next"?s._ascending:s._descending,o.sort(d)};var v=0;return h._addAlgorithm(function(g,E,T){for(var O=g.key;d(O,o[v])>0;)if(++v,v===o.length)return E(T),!1;return d(O,o[v])===0?!0:(E(function(){g.continue(o[v])}),!1)}),h},l.prototype.notEqual=function(s){return this.inAnyRange([[uc,s],[s,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},l.prototype.noneOf=function(){var s=W.apply(kn,arguments);if(s.length===0)return new this.Collection(this);try{s.sort(this._ascending)}catch{return tt(this,Jt)}var o=s.reduce(function(d,h){return d?d.concat([[d[d.length-1][1],h]]):[[uc,h]]},null);return o.push([s[s.length-1],this.db._maxKey]),this.inAnyRange(o,{includeLowers:!1,includeUppers:!1})},l.prototype.inAnyRange=function(s,o){var d=this,h=this._cmp,v=this._ascending,g=this._descending,E=this._min,T=this._max;if(s.length===0)return Qr(this);if(!s.every(function(K){return K[0]!==void 0&&K[1]!==void 0&&v(K[0],K[1])<=0}))return tt(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",fe.InvalidArgument);var O=!o||o.includeLowers!==!1,A=o&&o.includeUppers===!0;function U(K,le){for(var ae=0,re=K.length;ae<re;++ae){var de=K[ae];if(h(le[0],de[1])<0&&h(le[1],de[0])>0){de[0]=E(de[0],le[0]),de[1]=T(de[1],le[1]);break}}return ae===re&&K.push(le),K}var H=v;function P(K,le){return H(K[0],le[0])}var R;try{R=s.reduce(U,[]),R.sort(P)}catch{return tt(this,Jt)}var B=0,Y=A?function(K){return v(K,R[B][1])>0}:function(K){return v(K,R[B][1])>=0},L=O?function(K){return g(K,R[B][0])>0}:function(K){return g(K,R[B][0])>=0};function $(K){return!Y(K)&&!L(K)}var I=Y,q=new this.Collection(this,function(){return ba(R[0][0],R[R.length-1][1],!O,!A)});return q._ondirectionchange=function(K){K==="next"?(I=Y,H=v):(I=L,H=g),R.sort(P)},q._addAlgorithm(function(K,le,ae){for(var re=K.key;I(re);)if(++B,B===R.length)return le(ae),!1;return $(re)?!0:(d._cmp(re,R[B][1])===0||d._cmp(re,R[B][0])===0||le(function(){H===v?K.continue(R[B][0]):K.continue(R[B][1])}),!1)}),q},l.prototype.startsWithAnyOf=function(){var s=W.apply(kn,arguments);return s.every(function(o){return typeof o=="string"})?s.length===0?Qr(this):this.inAnyRange(s.map(function(o){return[o,o+or]})):tt(this,"startsWithAnyOf() only works with strings")},l}();function U2(l){return rl(B0.prototype,function(o,d,h){if(this.db=l,this._ctx={table:o,index:d===":id"?null:d,or:h},this._cmp=this._ascending=Be,this._descending=function(v,g){return Be(g,v)},this._max=function(v,g){return Be(v,g)>0?v:g},this._min=function(v,g){return Be(v,g)<0?v:g},this._IDBKeyRange=l._deps.IDBKeyRange,!this._IDBKeyRange)throw new fe.MissingAPI})}function zt(l){return ln(function(s){return il(s),l(s.target.error),!1})}function il(l){l.stopPropagation&&l.stopPropagation(),l.preventDefault&&l.preventDefault()}var Ys="storagemutated",hc="x-storagemutated-1",xa=al(null,Ys),H2=function(){function l(){}return l.prototype._lock=function(){return J(!ve.global),++this._reculock,this._reculock===1&&!ve.global&&(ve.lockOwnerFor=this),this},l.prototype._unlock=function(){if(J(!ve.global),--this._reculock===0)for(ve.global||(ve.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var s=this._blockedFuncs.shift();try{ur(s[1],s[0])}catch{}}return this},l.prototype._locked=function(){return this._reculock&&ve.lockOwnerFor!==this},l.prototype.create=function(s){var o=this;if(!this.mode)return this;var d=this.db.idbdb,h=this.db._state.dbOpenError;if(J(!this.idbtrans),!s&&!d)switch(h&&h.name){case"DatabaseClosedError":throw new fe.DatabaseClosed(h);case"MissingAPIError":throw new fe.MissingAPI(h.message,h);default:throw new fe.OpenFailed(h)}if(!this.active)throw new fe.TransactionInactive;return J(this._completion._state===null),s=this.idbtrans=s||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):d.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),s.onerror=ln(function(v){il(v),o._reject(s.error)}),s.onabort=ln(function(v){il(v),o.active&&o._reject(new fe.Abort(s.error)),o.active=!1,o.on("abort").fire(v)}),s.oncomplete=ln(function(){o.active=!1,o._resolve(),"mutatedParts"in s&&xa.storagemutated.fire(s.mutatedParts)}),this},l.prototype._promise=function(s,o,d){var h=this;if(s==="readwrite"&&this.mode!=="readwrite")return hn(new fe.ReadOnly("Transaction is readonly"));if(!this.active)return hn(new fe.TransactionInactive);if(this._locked())return new se(function(g,E){h._blockedFuncs.push([function(){h._promise(s,o,d).then(g,E)},ve])});if(d)return pa(function(){var g=new se(function(E,T){h._lock();var O=o(E,T,h);O&&O.then&&O.then(E,T)});return g.finally(function(){return h._unlock()}),g._lib=!0,g});var v=new se(function(g,E){var T=o(g,E,h);T&&T.then&&T.then(g,E)});return v._lib=!0,v},l.prototype._root=function(){return this.parent?this.parent._root():this},l.prototype.waitFor=function(s){var o=this._root(),d=se.resolve(s);if(o._waitingFor)o._waitingFor=o._waitingFor.then(function(){return d});else{o._waitingFor=d,o._waitingQueue=[];var h=o.idbtrans.objectStore(o.storeNames[0]);(function g(){for(++o._spinCount;o._waitingQueue.length;)o._waitingQueue.shift()();o._waitingFor&&(h.get(-1/0).onsuccess=g)})()}var v=o._waitingFor;return new se(function(g,E){d.then(function(T){return o._waitingQueue.push(ln(g.bind(null,T)))},function(T){return o._waitingQueue.push(ln(E.bind(null,T)))}).finally(function(){o._waitingFor===v&&(o._waitingFor=null)})})},l.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new fe.Abort))},l.prototype.table=function(s){var o=this._memoizedTables||(this._memoizedTables={});if(p(o,s))return o[s];var d=this.schema[s];if(!d)throw new fe.NotFound("Table "+s+" not part of transaction");var h=new this.db.Table(s,d,this);return h.core=this.db.core.table(s),o[s]=h,h},l}();function L2(l){return rl(H2.prototype,function(o,d,h,v,g){var E=this;o!=="readonly"&&d.forEach(function(T){var O,A=(O=h[T])===null||O===void 0?void 0:O.yProps;A&&(d=d.concat(A.map(function(U){return U.updatesTable})))}),this.db=l,this.mode=o,this.storeNames=d,this.schema=h,this.chromeTransactionDurability=v,this.idbtrans=null,this.on=al(this,"complete","error","abort"),this.parent=g||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new se(function(T,O){E._resolve=T,E._reject=O}),this._completion.then(function(){E.active=!1,E.on.complete.fire()},function(T){var O=E.active;return E.active=!1,E.on.error.fire(T),E.parent?E.parent._reject(T):O&&E.idbtrans&&E.idbtrans.abort(),hn(T)})})}function mc(l,s,o,d,h,v,g,E){return{name:l,keyPath:s,unique:o,multi:d,auto:h,compound:v,src:(o&&!g?"&":"")+(d?"*":"")+(h?"++":"")+U0(s),type:E}}function U0(l){return typeof l=="string"?l:l?"["+[].join.call(l,"+")+"]":""}function vc(l,s,o){return{name:l,primKey:s,indexes:o,mappedClass:null,idxByName:F(o,function(d){return[d.name,d]})}}function Y2(l){return l.length===1?l[0]:l}var ll=function(l){try{return l.only([[]]),ll=function(){return[[]]},[[]]}catch{return ll=function(){return or},or}};function pc(l){return l==null?function(){}:typeof l=="string"?q2(l):function(s){return oe(s,l)}}function q2(l){var s=l.split(".");return s.length===1?function(o){return o[l]}:function(o){return oe(o,l)}}function H0(l){return[].slice.call(l)}var k2=0;function sl(l){return l==null?":id":typeof l=="string"?l:"[".concat(l.join("+"),"]")}function K2(l,s,o){function d(H,P){var R=H0(H.objectStoreNames),B=R.length>0?P.objectStore(R[0]):{};return{schema:{name:H.name,tables:R.map(function(Y){return P.objectStore(Y)}).map(function(Y){var L=Y.keyPath,$=Y.autoIncrement,I=m(L),q=L==null,K={},le={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:q,compound:I,keyPath:L,autoIncrement:$,unique:!0,extractKey:pc(L)},indexes:H0(Y.indexNames).map(function(ae){return Y.index(ae)}).map(function(ae){var re=ae.name,de=ae.unique,Ae=ae.multiEntry,pe=ae.keyPath,he=m(pe),xe={name:re,compound:he,keyPath:pe,unique:de,multiEntry:Ae,extractKey:pc(pe)};return K[sl(pe)]=xe,xe}),getIndexByKeyPath:function(ae){return K[sl(ae)]}};return K[":id"]=le.primaryKey,L!=null&&(K[sl(L)]=le.primaryKey),le})},hasGetAll:R.length>0&&"getAll"in B&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in B}}function h(H){if(H.type===3)return null;if(H.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var P=H.lower,R=H.upper,B=H.lowerOpen,Y=H.upperOpen,L=P===void 0?R===void 0?null:s.upperBound(R,!!Y):R===void 0?s.lowerBound(P,!!B):s.bound(P,R,!!B,!!Y);return L}function v(H){var P=H.name;function R(L){var $=L.trans,I=L.type,q=L.keys,K=L.values,le=L.range;return new Promise(function(ae,re){ae=ln(ae);var de=$.objectStore(P),Ae=de.keyPath==null,pe=I==="put"||I==="add";if(!pe&&I!=="delete"&&I!=="deleteRange")throw new Error("Invalid operation type: "+I);var he=(q||K||{length:1}).length;if(q&&K&&q.length!==K.length)throw new Error("Given keys array must have same length as given values array.");if(he===0)return ae({numFailures:0,failures:{},results:[],lastResult:void 0});var xe,Ee=[],Je=[],ye=0,bn=function(Nn){++ye,il(Nn)};if(I==="deleteRange"){if(le.type===4)return ae({numFailures:ye,failures:Je,results:[],lastResult:void 0});le.type===3?Ee.push(xe=de.clear()):Ee.push(xe=de.delete(h(le)))}else{var mt=pe?Ae?[K,q]:[K,null]:[q,null],Kn=mt[0],hr=mt[1];if(pe)for(var Ln=0;Ln<he;++Ln)Ee.push(xe=hr&&hr[Ln]!==void 0?de[I](Kn[Ln],hr[Ln]):de[I](Kn[Ln])),xe.onerror=bn;else for(var Ln=0;Ln<he;++Ln)Ee.push(xe=de[I](Kn[Ln])),xe.onerror=bn}var vt=function(Nn){var mr=Nn.target.result;Ee.forEach(function(Ct,Fs){return Ct.error!=null&&(Je[Fs]=Ct.error)}),ae({numFailures:ye,failures:Je,results:I==="delete"?q:Ee.map(function(Ct){return Ct.result}),lastResult:mr})};xe.onerror=function(Nn){bn(Nn),vt(Nn)},xe.onsuccess=vt})}function B(L){var $=L.trans,I=L.values,q=L.query,K=L.reverse,le=L.unique;return new Promise(function(ae,re){ae=ln(ae);var de=q.index,Ae=q.range,pe=$.objectStore(P),he=de.isPrimaryKey?pe:pe.index(de.name),xe=K?le?"prevunique":"prev":le?"nextunique":"next",Ee=I||!("openKeyCursor"in he)?he.openCursor(h(Ae),xe):he.openKeyCursor(h(Ae),xe);Ee.onerror=zt(re),Ee.onsuccess=ln(function(Je){var ye=Ee.result;if(!ye){ae(null);return}ye.___id=++k2,ye.done=!1;var bn=ye.continue.bind(ye),mt=ye.continuePrimaryKey;mt&&(mt=mt.bind(ye));var Kn=ye.advance.bind(ye),hr=function(){throw new Error("Cursor not started")},Ln=function(){throw new Error("Cursor not stopped")};ye.trans=$,ye.stop=ye.continue=ye.continuePrimaryKey=ye.advance=hr,ye.fail=ln(re),ye.next=function(){var vt=this,Nn=1;return this.start(function(){return Nn--?vt.continue():vt.stop()}).then(function(){return vt})},ye.start=function(vt){var Nn=new Promise(function(Ct,Fs){Ct=ln(Ct),Ee.onerror=zt(Fs),ye.fail=Fs,ye.stop=function(jb){ye.stop=ye.continue=ye.continuePrimaryKey=ye.advance=Ln,Ct(jb)}}),mr=function(){if(Ee.result)try{vt()}catch(Ct){ye.fail(Ct)}else ye.done=!0,ye.start=function(){throw new Error("Cursor behind last entry")},ye.stop()};return Ee.onsuccess=ln(function(Ct){Ee.onsuccess=mr,mr()}),ye.continue=bn,ye.continuePrimaryKey=mt,ye.advance=Kn,mr(),Nn},ae(ye)},re)})}function Y(L,$){return function(I){return new Promise(function(q,K){var le;q=ln(q);var ae=I.trans,re=I.values,de=I.limit,Ae=I.query,pe=(le=I.direction)!==null&&le!==void 0?le:"next",he=de===1/0?void 0:de,xe=Ae.index,Ee=Ae.range,Je=ae.objectStore(P),ye=xe.isPrimaryKey?Je:Je.index(xe.name),bn=h(Ee);if(de===0)return q({result:[]});if($){var mt={query:bn,count:he,direction:pe},Kn=re?ye.getAll(mt):ye.getAllKeys(mt);Kn.onsuccess=function(Nn){return q({result:Nn.target.result})},Kn.onerror=zt(K)}else if(L&&pe==="next"){var Kn=re?ye.getAll(bn,he):ye.getAllKeys(bn,he);Kn.onsuccess=function(mr){return q({result:mr.target.result})},Kn.onerror=zt(K)}else{var hr=0,Ln=re||!("openKeyCursor"in ye)?ye.openCursor(bn,pe):ye.openKeyCursor(bn,pe),vt=[];Ln.onsuccess=function(){var Nn=Ln.result;if(!Nn)return q({result:vt});if(vt.push(re?Nn.value:Nn.primaryKey),++hr===de)return q({result:vt});Nn.continue()},Ln.onerror=zt(K)}})}}return{name:P,schema:H,mutate:R,getMany:function(L){var $=L.trans,I=L.keys;return new Promise(function(q,K){q=ln(q);for(var le=$.objectStore(P),ae=I.length,re=new Array(ae),de=0,Ae=0,pe,he=function(ye){var bn=ye.target;(re[bn._pos]=bn.result)!=null,++Ae===de&&q(re)},xe=zt(K),Ee=0;Ee<ae;++Ee){var Je=I[Ee];Je!=null&&(pe=le.get(I[Ee]),pe._pos=Ee,pe.onsuccess=he,pe.onerror=xe,++de)}de===0&&q(re)})},get:function(L){var $=L.trans,I=L.key;return new Promise(function(q,K){q=ln(q);var le=$.objectStore(P),ae=le.get(I);ae.onsuccess=function(re){return q(re.target.result)},ae.onerror=zt(K)})},query:Y(T,O),openCursor:B,count:function(L){var $=L.query,I=L.trans,q=$.index,K=$.range;return new Promise(function(le,ae){var re=I.objectStore(P),de=q.isPrimaryKey?re:re.index(q.name),Ae=h(K),pe=Ae?de.count(Ae):de.count();pe.onsuccess=ln(function(he){return le(he.target.result)}),pe.onerror=zt(ae)})}}}var g=d(l,o),E=g.schema,T=g.hasGetAll,O=g.hasIdb3Features,A=E.tables.map(function(H){return v(H)}),U={};return A.forEach(function(H){return U[H.name]=H}),{stack:"dbcore",transaction:l.transaction.bind(l),table:function(H){var P=U[H];if(!P)throw new Error("Table '".concat(H,"' not found"));return U[H]},MIN_KEY:-1/0,MAX_KEY:ll(s),schema:E}}function P2(l,s){return s.reduce(function(o,d){var h=d.create;return r(r({},o),h(o))},l)}function I2(l,s,o,d){var h=o.IDBKeyRange;o.indexedDB;var v=P2(K2(s,h,d),l.dbcore);return{dbcore:v}}function qs(l,s){var o=s.db,d=I2(l._middlewares,o,l._deps,s);l.core=d.dbcore,l.tables.forEach(function(h){var v=h.name;l.core.schema.tables.some(function(g){return g.name===v})&&(h.core=l.core.table(v),l[v]instanceof l.Table&&(l[v].core=h.core))})}function ks(l,s,o,d){o.forEach(function(h){var v=d[h];s.forEach(function(g){var E=_(g,h);(!E||"value"in E&&E.value===void 0)&&(g===l.Transaction.prototype||g instanceof l.Transaction?j(g,h,{get:function(){return this.table(h)},set:function(T){D(this,h,{value:T,writable:!0,configurable:!0,enumerable:!0})}}):g[h]=new l.Table(h,v))})})}function yc(l,s){s.forEach(function(o){for(var d in o)o[d]instanceof l.Table&&delete o[d]})}function G2(l,s){return l._cfg.version-s._cfg.version}function V2(l,s,o,d){var h=l._dbSchema;o.objectStoreNames.contains("$meta")&&!h.$meta&&(h.$meta=vc("$meta",Y0("")[0],[]),l._storeNames.push("$meta"));var v=l._createTransaction("readwrite",l._storeNames,h);v.create(o),v._completion.catch(d);var g=v._reject.bind(v),E=ve.transless||ve;pa(function(){if(ve.trans=v,ve.transless=E,s===0)f(h).forEach(function(T){bc(o,T,h[T].primKey,h[T].indexes)}),qs(l,o),se.follow(function(){return l.on.populate.fire(v)}).catch(g);else return qs(l,o),Q2(l,v,s).then(function(T){return Z2(l,T,v,o)}).catch(g)})}function $2(l,s){L0(l._dbSchema,s),s.db.version%10===0&&!s.objectStoreNames.contains("$meta")&&s.db.createObjectStore("$meta").add(Math.ceil(s.db.version/10-1),"version");var o=Ps(l,l.idbdb,s);Is(l,l._dbSchema,s);for(var d=gc(o,l._dbSchema),h=function(O){if(O.change.length||O.recreate)return console.warn("Unable to patch indexes of table ".concat(O.name," because it has changes on the type of index or primary key.")),{value:void 0};var A=s.objectStore(O.name);O.add.forEach(function(U){Rt&&console.debug("Dexie upgrade patch: Creating missing index ".concat(O.name,".").concat(U.src)),Ks(A,U)})},v=0,g=d.change;v<g.length;v++){var E=g[v],T=h(E);if(typeof T=="object")return T.value}}function Q2(l,s,o){return s.storeNames.includes("$meta")?s.table("$meta").get("version").then(function(d){return d??o}):se.resolve(o)}function Z2(l,s,o,d){var h=[],v=l._versions,g=l._dbSchema=Ps(l,l.idbdb,d),E=v.filter(function(O){return O._cfg.version>=s});if(E.length===0)return se.resolve();E.forEach(function(O){h.push(function(){var A=g,U=O._cfg.dbschema;Is(l,A,d),Is(l,U,d),g=l._dbSchema=U;var H=gc(A,U);H.add.forEach(function($){bc(d,$[0],$[1].primKey,$[1].indexes)}),H.change.forEach(function($){if($.recreate)throw new fe.Upgrade("Not yet support for changing primary key");var I=d.objectStore($.name);$.add.forEach(function(q){return Ks(I,q)}),$.change.forEach(function(q){I.deleteIndex(q.name),Ks(I,q)}),$.del.forEach(function(q){return I.deleteIndex(q)})});var P=O._cfg.contentUpgrade;if(P&&O._cfg.version>s){qs(l,d),o._memoizedTables={};var R=an(U);H.del.forEach(function($){R[$]=A[$]}),yc(l,[l.Transaction.prototype]),ks(l,[l.Transaction.prototype],f(R),R),o.schema=R;var B=we(P);B&&Vr();var Y,L=se.follow(function(){if(Y=P(o),Y&&B){var $=ya.bind(null,null);Y.then($,$)}});return Y&&typeof Y.then=="function"?se.resolve(Y):L.then(function(){return Y})}}),h.push(function(A){var U=O._cfg.dbschema;X2(U,A),yc(l,[l.Transaction.prototype]),ks(l,[l.Transaction.prototype],l._storeNames,l._dbSchema),o.schema=l._dbSchema}),h.push(function(A){l.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(l.idbdb.version/10)===O._cfg.version?(l.idbdb.deleteObjectStore("$meta"),delete l._dbSchema.$meta,l._storeNames=l._storeNames.filter(function(U){return U!=="$meta"})):A.objectStore("$meta").put(O._cfg.version,"version"))})});function T(){return h.length?se.resolve(h.shift()(o.idbtrans)).then(T):se.resolve()}return T().then(function(){L0(g,d)})}function gc(l,s){var o={del:[],add:[],change:[]},d;for(d in l)s[d]||o.del.push(d);for(d in s){var h=l[d],v=s[d];if(!h)o.add.push([d,v]);else{var g={name:d,def:v,recreate:!1,del:[],add:[],change:[]};if(""+(h.primKey.keyPath||"")!=""+(v.primKey.keyPath||"")||h.primKey.auto!==v.primKey.auto)g.recreate=!0,o.change.push(g);else{var E=h.idxByName,T=v.idxByName,O=void 0;for(O in E)T[O]||g.del.push(O);for(O in T){var A=E[O],U=T[O];A?A.src!==U.src&&g.change.push(U):g.add.push(U)}(g.del.length>0||g.add.length>0||g.change.length>0)&&o.change.push(g)}}}return o}function bc(l,s,o,d){var h=l.db.createObjectStore(s,o.keyPath?{keyPath:o.keyPath,autoIncrement:o.auto}:{autoIncrement:o.auto});return d.forEach(function(v){return Ks(h,v)}),h}function L0(l,s){f(l).forEach(function(o){s.db.objectStoreNames.contains(o)||(Rt&&console.debug("Dexie: Creating missing table",o),bc(s,o,l[o].primKey,l[o].indexes))})}function X2(l,s){[].slice.call(s.db.objectStoreNames).forEach(function(o){return l[o]==null&&s.db.deleteObjectStore(o)})}function Ks(l,s){l.createIndex(s.name,s.keyPath,{unique:s.unique,multiEntry:s.multi})}function Ps(l,s,o){var d={},h=M(s.objectStoreNames,0);return h.forEach(function(v){for(var g=o.objectStore(v),E=g.keyPath,T=mc(U0(E),E||"",!0,!1,!!g.autoIncrement,E&&typeof E!="string",!0),O=[],A=0;A<g.indexNames.length;++A){var U=g.index(g.indexNames[A]);E=U.keyPath;var H=mc(U.name,E,!!U.unique,!!U.multiEntry,!1,E&&typeof E!="string",!1);O.push(H)}d[v]=vc(v,T,O)}),d}function F2(l,s,o){l.verno=s.version/10;var d=l._dbSchema=Ps(l,s,o);l._storeNames=M(s.objectStoreNames,0),ks(l,[l._allTables],f(d),d)}function J2(l,s){var o=Ps(l,l.idbdb,s),d=gc(o,l._dbSchema);return!(d.add.length||d.change.some(function(h){return h.add.length||h.change.length}))}function Is(l,s,o){for(var d=o.db.objectStoreNames,h=0;h<d.length;++h){var v=d[h],g=o.objectStore(v);l._hasGetAll="getAll"in g;for(var E=0;E<g.indexNames.length;++E){var T=g.indexNames[E],O=g.index(T).keyPath,A=typeof O=="string"?O:"["+M(O).join("+")+"]";if(s[v]){var U=s[v].idxByName[A];U&&(U.name=T,delete s[v].idxByName[A],s[v].idxByName[T]=U)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&u.WorkerGlobalScope&&u instanceof u.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(l._hasGetAll=!1)}function Y0(l){return l.split(",").map(function(s,o){var d,h=s.split(":"),v=(d=h[1])===null||d===void 0?void 0:d.trim();s=h[0].trim();var g=s.replace(/([&*]|\+\+)/g,""),E=/^\[/.test(g)?g.match(/^\[(.*)\]$/)[1].split("+"):g;return mc(g,E||null,/\&/.test(s),/\*/.test(s),/\+\+/.test(s),m(E),o===0,v)})}var W2=function(){function l(){}return l.prototype._createTableSchema=function(s,o,d){return vc(s,o,d)},l.prototype._parseIndexSyntax=function(s){return Y0(s)},l.prototype._parseStoresSpec=function(s,o){var d=this;f(s).forEach(function(h){if(s[h]!==null){var v=d._parseIndexSyntax(s[h]),g=v.shift();if(!g)throw new fe.Schema("Invalid schema for table "+h+": "+s[h]);if(g.unique=!0,g.multi)throw new fe.Schema("Primary key cannot be multiEntry*");v.forEach(function(T){if(T.auto)throw new fe.Schema("Only primary key can be marked as autoIncrement (++)");if(!T.keyPath)throw new fe.Schema("Index must have a name and cannot be an empty string")});var E=d._createTableSchema(h,g,v);o[h]=E}})},l.prototype.stores=function(s){var o=this.db;this._cfg.storesSource=this._cfg.storesSource?y(this._cfg.storesSource,s):s;var d=o._versions,h={},v={};return d.forEach(function(g){y(h,g._cfg.storesSource),v=g._cfg.dbschema={},g._parseStoresSpec(h,v)}),o._dbSchema=v,yc(o,[o._allTables,o,o.Transaction.prototype]),ks(o,[o._allTables,o,o.Transaction.prototype,this._cfg.tables],f(v),v),o._storeNames=f(v),this},l.prototype.upgrade=function(s){return this._cfg.contentUpgrade=Fo(this._cfg.contentUpgrade||$e,s),this},l}();function eb(l){return rl(W2.prototype,function(o){this.db=l,this._cfg={version:o,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var ul=nb();function nb(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var l=new Set,s=new FinalizationRegistry(function(g){l.delete(g)}),o=function(){return Array.from(l).map(function(g){return g.deref()}).filter(function(g){return g!==void 0})},d=function(g){var E=new WeakRef(g._novip);if(l.add(E),s.register(g._novip,E,E),l.size>g._options.maxConnections){var T=l.values().next().value;l.delete(T),s.unregister(T)}},h=function(g){if(g)for(var E=l.values(),T=E.next();!T.done;){var O=T.value;if(O.deref()===g._novip){l.delete(O),s.unregister(O);return}T=E.next()}};return{toArray:o,add:d,remove:h}}else{var v=[],o=function(){return v},d=function(O){v.push(O._novip)},h=function(O){if(O){var A=v.indexOf(O._novip);A!==-1&&v.splice(A,1)}};return{toArray:o,add:d,remove:h}}}function xc(l,s){var o=l._dbNamesDB;return o||(o=l._dbNamesDB=new Wt(Rs,{addons:[],indexedDB:l,IDBKeyRange:s}),o.version(1).stores({dbnames:"name"})),o.table("dbnames")}function Sc(l){return l&&typeof l.databases=="function"}function tb(l){var s=l.indexedDB,o=l.IDBKeyRange;return Sc(s)?Promise.resolve(s.databases()).then(function(d){return d.map(function(h){return h.name}).filter(function(h){return h!==Rs})}):xc(s,o).toCollection().primaryKeys()}function ab(l,s){var o=l.indexedDB,d=l.IDBKeyRange;!Sc(o)&&s!==Rs&&xc(o,d).put({name:s}).catch($e)}function rb(l,s){var o=l.indexedDB,d=l.IDBKeyRange;!Sc(o)&&s!==Rs&&xc(o,d).delete(s).catch($e)}function wc(l){return pa(function(){return ve.letThrough=!0,l()})}function ib(){var l=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!l||!indexedDB.databases)return Promise.resolve();var s;return new Promise(function(o){var d=function(){return indexedDB.databases().finally(o)};s=setInterval(d,100),d()}).finally(function(){return clearInterval(s)})}var Ec;function Tc(l){return!("from"in l)}var Hn=function(l,s){if(this)y(this,arguments.length?{d:1,from:l,to:arguments.length>1?s:l}:{d:0});else{var o=new Hn;return l&&"d"in l&&y(o,l),o}};S(Hn.prototype,(Ec={add:function(l){return cl(this,l),this},addKey:function(l){return ol(this,l,l),this},addKeys:function(l){var s=this;return l.forEach(function(o){return ol(s,o,o)}),this},hasKey:function(l){var s=Gs(this).next(l).value;return s&&Be(s.from,l)<=0&&Be(s.to,l)>=0}},Ec[Ye]=function(){return Gs(this)},Ec));function ol(l,s,o){var d=Be(s,o);if(!isNaN(d)){if(d>0)throw RangeError();if(Tc(l))return y(l,{from:s,to:o,d:1});var h=l.l,v=l.r;if(Be(o,l.from)<0)return h?ol(h,s,o):l.l={from:s,to:o,d:1,l:null,r:null},k0(l);if(Be(s,l.to)>0)return v?ol(v,s,o):l.r={from:s,to:o,d:1,l:null,r:null},k0(l);Be(s,l.from)<0&&(l.from=s,l.l=null,l.d=v?v.d+1:1),Be(o,l.to)>0&&(l.to=o,l.r=null,l.d=l.l?l.l.d+1:1);var g=!l.r;h&&!l.l&&cl(l,h),v&&g&&cl(l,v)}}function cl(l,s){function o(d,h){var v=h.from,g=h.to,E=h.l,T=h.r;ol(d,v,g),E&&o(d,E),T&&o(d,T)}Tc(s)||o(l,s)}function q0(l,s){var o=Gs(s),d=o.next();if(d.done)return!1;for(var h=d.value,v=Gs(l),g=v.next(h.from),E=g.value;!d.done&&!g.done;){if(Be(E.from,h.to)<=0&&Be(E.to,h.from)>=0)return!0;Be(h.from,E.from)<0?h=(d=o.next(E.from)).value:E=(g=v.next(h.from)).value}return!1}function Gs(l){var s=Tc(l)?null:{s:0,n:l};return{next:function(o){for(var d=arguments.length>0;s;)switch(s.s){case 0:if(s.s=1,d)for(;s.n.l&&Be(o,s.n.from)<0;)s={up:s,n:s.n.l,s:1};else for(;s.n.l;)s={up:s,n:s.n.l,s:1};case 1:if(s.s=2,!d||Be(o,s.n.to)<=0)return{value:s.n,done:!1};case 2:if(s.n.r){s.s=3,s={up:s,n:s.n.r,s:0};continue}case 3:s=s.up}return{done:!0}}}}function k0(l){var s,o,d=(((s=l.r)===null||s===void 0?void 0:s.d)||0)-(((o=l.l)===null||o===void 0?void 0:o.d)||0),h=d>1?"r":d<-1?"l":"";if(h){var v=h==="r"?"l":"r",g=r({},l),E=l[h];l.from=E.from,l.to=E.to,l[h]=E[h],g[h]=E[v],l[v]=g,g.d=K0(g)}l.d=K0(l)}function K0(l){var s=l.r,o=l.l;return(s?o?Math.max(s.d,o.d):s.d:o?o.d:0)+1}function Vs(l,s){return f(s).forEach(function(o){l[o]?cl(l[o],s[o]):l[o]=me(s[o])}),l}function zc(l,s){return l.all||s.all||Object.keys(l).some(function(o){return s[o]&&q0(s[o],l[o])})}var fr={},Cc={},_c=!1;function $s(l,s){Vs(Cc,l),_c||(_c=!0,setTimeout(function(){_c=!1;var o=Cc;Cc={},Oc(o,!1)},0))}function Oc(l,s){s===void 0&&(s=!1);var o=new Set;if(l.all)for(var d=0,h=Object.values(fr);d<h.length;d++){var v=h[d];P0(v,l,o,s)}else for(var g in l){var E=/^idb\:\/\/(.*)\/(.*)\//.exec(g);if(E){var T=E[1],O=E[2],v=fr["idb://".concat(T,"/").concat(O)];v&&P0(v,l,o,s)}}o.forEach(function(A){return A()})}function P0(l,s,o,d){for(var h=[],v=0,g=Object.entries(l.queries.query);v<g.length;v++){for(var E=g[v],T=E[0],O=E[1],A=[],U=0,H=O;U<H.length;U++){var P=H[U];zc(s,P.obsSet)?P.subscribers.forEach(function(L){return o.add(L)}):d&&A.push(P)}d&&h.push([T,A])}if(d)for(var R=0,B=h;R<B.length;R++){var Y=B[R],T=Y[0],A=Y[1];l.queries.query[T]=A}}function lb(l){var s=l._state,o=l._deps.indexedDB;if(s.isBeingOpened||l.idbdb)return s.dbReadyPromise.then(function(){return s.dbOpenError?hn(s.dbOpenError):l});s.isBeingOpened=!0,s.dbOpenError=null,s.openComplete=!1;var d=s.openCanceller,h=Math.round(l.verno*10),v=!1;function g(){if(s.openCanceller!==d)throw new fe.DatabaseClosed("db.open() was cancelled")}var E=s.dbReadyResolve,T=null,O=!1,A=function(){return new se(function(H,P){if(g(),!o)throw new fe.MissingAPI;var R=l.name,B=s.autoSchema||!h?o.open(R):o.open(R,h);if(!B)throw new fe.MissingAPI;B.onerror=zt(P),B.onblocked=ln(l._fireOnBlocked),B.onupgradeneeded=ln(function(Y){if(T=B.transaction,s.autoSchema&&!l._options.allowEmptyDB){B.onerror=il,T.abort(),B.result.close();var L=o.deleteDatabase(R);L.onsuccess=L.onerror=ln(function(){P(new fe.NoSuchDatabase("Database ".concat(R," doesnt exist")))})}else{T.onerror=zt(P);var $=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;O=$<1,l.idbdb=B.result,v&&$2(l,T),V2(l,$/10,T,P)}},P),B.onsuccess=ln(function(){T=null;var Y=l.idbdb=B.result,L=M(Y.objectStoreNames);if(L.length>0)try{var $=Y.transaction(Y2(L),"readonly");if(s.autoSchema)F2(l,Y,$);else if(Is(l,l._dbSchema,$),!J2(l,$)&&!v)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),h=Y.version+1,v=!0,H(A());qs(l,$)}catch{}ul.add(l),Y.onversionchange=ln(function(I){s.vcFired=!0,l.on("versionchange").fire(I)}),Y.onclose=ln(function(){l.close({disableAutoOpen:!1})}),O&&ab(l._deps,R),H()},P)}).catch(function(H){switch(H==null?void 0:H.name){case"UnknownError":if(s.PR1398_maxLoop>0)return s.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),A();break;case"VersionError":if(h>0)return h=0,A();break}return se.reject(H)})},U=typeof navigator<"u"&&!!o&&o===u.indexedDB;return se.race([d,(U?ib():se.resolve()).then(A)]).then(function(){return g(),s.onReadyBeingFired=[],se.resolve(wc(function(){return l.on.ready.fire(l.vip)})).then(function H(){if(s.onReadyBeingFired.length>0){var P=s.onReadyBeingFired.reduce(Fo,$e);return s.onReadyBeingFired=[],se.resolve(wc(function(){return P(l.vip)})).then(H)}})}).finally(function(){s.openCanceller===d&&(s.onReadyBeingFired=null,s.isBeingOpened=!1)}).catch(function(H){s.dbOpenError=H;try{T&&T.abort()}catch{}return d===s.openCanceller&&l._close(),hn(H)}).finally(function(){s.openComplete=!0,E()}).then(function(){if(O){var H={};l.tables.forEach(function(P){P.schema.indexes.forEach(function(R){R.name&&(H["idb://".concat(l.name,"/").concat(P.name,"/").concat(R.name)]=new Hn(-1/0,[[[]]]))}),H["idb://".concat(l.name,"/").concat(P.name,"/")]=H["idb://".concat(l.name,"/").concat(P.name,"/:dels")]=new Hn(-1/0,[[[]]])}),xa(Ys).fire(H),Oc(H,!0)}return l})}function Nc(l){var s=function(g){return l.next(g)},o=function(g){return l.throw(g)},d=v(s),h=v(o);function v(g){return function(E){var T=g(E),O=T.value;return T.done?O:!O||typeof O.then!="function"?m(O)?Promise.all(O).then(d,h):d(O):O.then(d,h)}}return v(s)()}function sb(l,s,o){var d=arguments.length;if(d<2)throw new fe.InvalidArgument("Too few arguments");for(var h=new Array(d-1);--d;)h[d-1]=arguments[d];o=h.pop();var v=ze(h);return[l,v,o]}function I0(l,s,o,d,h){return se.resolve().then(function(){var v=ve.transless||ve,g=l._createTransaction(s,o,l._dbSchema,d);g.explicit=!0;var E={trans:g,transless:v};if(d)g.idbtrans=d.idbtrans;else try{g.create(),g.idbtrans._explicit=!0,l._state.PR1398_maxLoop=3}catch(U){return U.name===tr.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return I0(l,s,o,null,h)})):hn(U)}var T=we(h);T&&Vr();var O,A=se.follow(function(){if(O=h.call(g,g),O)if(T){var U=ya.bind(null,null);O.then(U,U)}else typeof O.next=="function"&&typeof O.throw=="function"&&(O=Nc(O))},E);return(O&&typeof O.then=="function"?se.resolve(O).then(function(U){return g.active?U:hn(new fe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):A.then(function(){return O})).then(function(U){return d&&g._resolve(),g._completion.then(function(){return U})}).catch(function(U){return g._reject(U),hn(U)})})}function Qs(l,s,o){for(var d=m(l)?l.slice():[l],h=0;h<o;++h)d.push(s);return d}function ub(l){return r(r({},l),{table:function(s){var o=l.table(s),d=o.schema,h=Object.create(null),v=[];function g(B,Y,L){var $=sl(B),I=h[$]=h[$]||[],q=B==null?0:typeof B=="string"?1:B.length,K=Y>0,le=r(r({},L),{name:K?"".concat($,"(virtual-from:").concat(L.name,")"):L.name,lowLevelIndex:L,isVirtual:K,keyTail:Y,keyLength:q,extractKey:pc(B),unique:!K&&L.unique});if(I.push(le),le.isPrimaryKey||v.push(le),q>1){var ae=q===2?B[0]:B.slice(0,q-1);g(ae,Y+1,L)}return I.sort(function(re,de){return re.keyTail-de.keyTail}),le}var E=g(d.primaryKey.keyPath,0,d.primaryKey);h[":id"]=[E];for(var T=0,O=d.indexes;T<O.length;T++){var A=O[T];g(A.keyPath,0,A)}function U(B){var Y=h[sl(B)];return Y&&Y[0]}function H(B,Y){return{type:B.type===1?2:B.type,lower:Qs(B.lower,B.lowerOpen?l.MAX_KEY:l.MIN_KEY,Y),lowerOpen:!0,upper:Qs(B.upper,B.upperOpen?l.MIN_KEY:l.MAX_KEY,Y),upperOpen:!0}}function P(B){var Y=B.query.index;return Y.isVirtual?r(r({},B),{query:{index:Y.lowLevelIndex,range:H(B.query.range,Y.keyTail)}}):B}var R=r(r({},o),{schema:r(r({},d),{primaryKey:E,indexes:v,getIndexByKeyPath:U}),count:function(B){return o.count(P(B))},query:function(B){return o.query(P(B))},openCursor:function(B){var Y=B.query.index,L=Y.keyTail,$=Y.isVirtual,I=Y.keyLength;if(!$)return o.openCursor(B);function q(K){function le(re){re!=null?K.continue(Qs(re,B.reverse?l.MAX_KEY:l.MIN_KEY,L)):B.unique?K.continue(K.key.slice(0,I).concat(B.reverse?l.MIN_KEY:l.MAX_KEY,L)):K.continue()}var ae=Object.create(K,{continue:{value:le},continuePrimaryKey:{value:function(re,de){K.continuePrimaryKey(Qs(re,l.MAX_KEY,L),de)}},primaryKey:{get:function(){return K.primaryKey}},key:{get:function(){var re=K.key;return I===1?re[0]:re.slice(0,I)}},value:{get:function(){return K.value}}});return ae}return o.openCursor(P(B)).then(function(K){return K&&q(K)})}});return R}})}var ob={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:ub};function jc(l,s,o,d){return o=o||{},d=d||"",f(l).forEach(function(h){if(!p(s,h))o[d+h]=void 0;else{var v=l[h],g=s[h];if(typeof v=="object"&&typeof g=="object"&&v&&g){var E=be(v),T=be(g);E!==T?o[d+h]=s[h]:E==="Object"?jc(v,g,o,d+h+"."):v!==g&&(o[d+h]=s[h])}else v!==g&&(o[d+h]=s[h])}}),f(s).forEach(function(h){p(l,h)||(o[d+h]=s[h])}),o}function Dc(l,s){return s.type==="delete"?s.keys:s.keys||s.values.map(l.extractKey)}var cb={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(l){return r(r({},l),{table:function(s){var o=l.table(s),d=o.schema.primaryKey,h=r(r({},o),{mutate:function(v){var g=ve.trans,E=g.table(s).hook,T=E.deleting,O=E.creating,A=E.updating;switch(v.type){case"add":if(O.fire===$e)break;return g._promise("readwrite",function(){return U(v)},!0);case"put":if(O.fire===$e&&A.fire===$e)break;return g._promise("readwrite",function(){return U(v)},!0);case"delete":if(T.fire===$e)break;return g._promise("readwrite",function(){return U(v)},!0);case"deleteRange":if(T.fire===$e)break;return g._promise("readwrite",function(){return H(v)},!0)}return o.mutate(v);function U(R){var B=ve.trans,Y=R.keys||Dc(d,R);if(!Y)throw new Error("Keys missing");return R=R.type==="add"||R.type==="put"?r(r({},R),{keys:Y}):r({},R),R.type!=="delete"&&(R.values=i([],R.values)),R.keys&&(R.keys=i([],R.keys)),fb(o,R,Y).then(function(L){var $=Y.map(function(I,q){var K=L[q],le={onerror:null,onsuccess:null};if(R.type==="delete")T.fire.call(le,I,K,B);else if(R.type==="add"||K===void 0){var ae=O.fire.call(le,I,R.values[q],B);I==null&&ae!=null&&(I=ae,R.keys[q]=I,d.outbound||ue(R.values[q],d.keyPath,I))}else{var re=jc(K,R.values[q]),de=A.fire.call(le,re,I,K,B);if(de){var Ae=R.values[q];Object.keys(de).forEach(function(pe){p(Ae,pe)?Ae[pe]=de[pe]:ue(Ae,pe,de[pe])})}}return le});return o.mutate(R).then(function(I){for(var q=I.failures,K=I.results,le=I.numFailures,ae=I.lastResult,re=0;re<Y.length;++re){var de=K?K[re]:Y[re],Ae=$[re];de==null?Ae.onerror&&Ae.onerror(q[re]):Ae.onsuccess&&Ae.onsuccess(R.type==="put"&&L[re]?R.values[re]:de)}return{failures:q,results:K,numFailures:le,lastResult:ae}}).catch(function(I){return $.forEach(function(q){return q.onerror&&q.onerror(I)}),Promise.reject(I)})})}function H(R){return P(R.trans,R.range,1e4)}function P(R,B,Y){return o.query({trans:R,values:!1,query:{index:d,range:B},limit:Y}).then(function(L){var $=L.result;return U({type:"delete",keys:$,trans:R}).then(function(I){return I.numFailures>0?Promise.reject(I.failures[0]):$.length<Y?{failures:[],numFailures:0,lastResult:void 0}:P(R,r(r({},B),{lower:$[$.length-1],lowerOpen:!0}),Y)})})}}});return h}})}};function fb(l,s,o){return s.type==="add"?Promise.resolve([]):l.getMany({trans:s.trans,keys:o,cache:"immutable"})}function G0(l,s,o){try{if(!s||s.keys.length<l.length)return null;for(var d=[],h=0,v=0;h<s.keys.length&&v<l.length;++h)Be(s.keys[h],l[v])===0&&(d.push(o?Ce(s.values[h]):s.values[h]),++v);return d.length===l.length?d:null}catch{return null}}var db={stack:"dbcore",level:-1,create:function(l){return{table:function(s){var o=l.table(s);return r(r({},o),{getMany:function(d){if(!d.cache)return o.getMany(d);var h=G0(d.keys,d.trans._cache,d.cache==="clone");return h?se.resolve(h):o.getMany(d).then(function(v){return d.trans._cache={keys:d.keys,values:d.cache==="clone"?Ce(v):v},v})},mutate:function(d){return d.type!=="add"&&(d.trans._cache=null),o.mutate(d)}})}}}};function V0(l,s){return l.trans.mode==="readonly"&&!!l.subscr&&!l.trans.explicit&&l.trans.db._options.cache!=="disabled"&&!s.schema.primaryKey.outbound}function $0(l,s){switch(l){case"query":return s.values&&!s.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var hb={stack:"dbcore",level:0,name:"Observability",create:function(l){var s=l.schema.name,o=new Hn(l.MIN_KEY,l.MAX_KEY);return r(r({},l),{transaction:function(d,h,v){if(ve.subscr&&h!=="readonly")throw new fe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(ve.querier));return l.transaction(d,h,v)},table:function(d){var h=l.table(d),v=h.schema,g=v.primaryKey,E=v.indexes,T=g.extractKey,O=g.outbound,A=g.autoIncrement&&E.filter(function(R){return R.compound&&R.keyPath.includes(g.keyPath)}),U=r(r({},h),{mutate:function(R){var B,Y,L=R.trans,$=R.mutatedParts||(R.mutatedParts={}),I=function(xe){var Ee="idb://".concat(s,"/").concat(d,"/").concat(xe);return $[Ee]||($[Ee]=new Hn)},q=I(""),K=I(":dels"),le=R.type,ae=R.type==="deleteRange"?[R.range]:R.type==="delete"?[R.keys]:R.values.length<50?[Dc(g,R).filter(function(xe){return xe!=null}),R.values]:[],re=ae[0],de=ae[1],Ae=R.trans._cache;if(m(re)){q.addKeys(re);var pe=le==="delete"||re.length===de.length?G0(re,Ae):null;pe||K.addKeys(re),(pe||de)&&mb(I,v,pe,de)}else if(re){var he={from:(B=re.lower)!==null&&B!==void 0?B:l.MIN_KEY,to:(Y=re.upper)!==null&&Y!==void 0?Y:l.MAX_KEY};K.add(he),q.add(he)}else q.add(o),K.add(o),v.indexes.forEach(function(xe){return I(xe.name).add(o)});return h.mutate(R).then(function(xe){return re&&(R.type==="add"||R.type==="put")&&(q.addKeys(xe.results),A&&A.forEach(function(Ee){for(var Je=R.values.map(function(Kn){return Ee.extractKey(Kn)}),ye=Ee.keyPath.findIndex(function(Kn){return Kn===g.keyPath}),bn=0,mt=xe.results.length;bn<mt;++bn)Je[bn][ye]=xe.results[bn];I(Ee.name).addKeys(Je)})),L.mutatedParts=Vs(L.mutatedParts||{},$),xe})}}),H=function(R){var B,Y,L=R.query,$=L.index,I=L.range;return[$,new Hn((B=I.lower)!==null&&B!==void 0?B:l.MIN_KEY,(Y=I.upper)!==null&&Y!==void 0?Y:l.MAX_KEY)]},P={get:function(R){return[g,new Hn(R.key)]},getMany:function(R){return[g,new Hn().addKeys(R.keys)]},count:H,query:H,openCursor:H};return f(P).forEach(function(R){U[R]=function(B){var Y=ve.subscr,L=!!Y,$=V0(ve,h)&&$0(R,B),I=$?B.obsSet={}:Y;if(L){var q=function(pe){var he="idb://".concat(s,"/").concat(d,"/").concat(pe);return I[he]||(I[he]=new Hn)},K=q(""),le=q(":dels"),ae=P[R](B),re=ae[0],de=ae[1];if(R==="query"&&re.isPrimaryKey&&!B.values?le.add(de):q(re.name||"").add(de),!re.isPrimaryKey)if(R==="count")le.add(o);else{var Ae=R==="query"&&O&&B.values&&h.query(r(r({},B),{values:!1}));return h[R].apply(this,arguments).then(function(pe){if(R==="query"){if(O&&B.values)return Ae.then(function(Je){var ye=Je.result;return K.addKeys(ye),pe});var he=B.values?pe.result.map(T):pe.result;B.values?K.addKeys(he):le.addKeys(he)}else if(R==="openCursor"){var xe=pe,Ee=B.values;return xe&&Object.create(xe,{key:{get:function(){return le.addKey(xe.primaryKey),xe.key}},primaryKey:{get:function(){var Je=xe.primaryKey;return le.addKey(Je),Je}},value:{get:function(){return Ee&&K.addKey(xe.primaryKey),xe.value}}})}return pe})}}return h[R].apply(this,arguments)}}),U}})}};function mb(l,s,o,d){function h(v){var g=l(v.name||"");function E(O){return O!=null?v.extractKey(O):null}var T=function(O){return v.multiEntry&&m(O)?O.forEach(function(A){return g.addKey(A)}):g.addKey(O)};(o||d).forEach(function(O,A){var U=o&&E(o[A]),H=d&&E(d[A]);Be(U,H)!==0&&(U!=null&&T(U),H!=null&&T(H))})}s.indexes.forEach(h)}function Q0(l,s,o){if(o.numFailures===0)return s;if(s.type==="deleteRange")return null;var d=s.keys?s.keys.length:"values"in s&&s.values?s.values.length:1;if(o.numFailures===d)return null;var h=r({},s);return m(h.keys)&&(h.keys=h.keys.filter(function(v,g){return!(g in o.failures)})),"values"in h&&m(h.values)&&(h.values=h.values.filter(function(v,g){return!(g in o.failures)})),h}function vb(l,s){return s.lower===void 0?!0:s.lowerOpen?Be(l,s.lower)>0:Be(l,s.lower)>=0}function pb(l,s){return s.upper===void 0?!0:s.upperOpen?Be(l,s.upper)<0:Be(l,s.upper)<=0}function Ac(l,s){return vb(l,s)&&pb(l,s)}function Z0(l,s,o,d,h,v){if(!o||o.length===0)return l;var g=s.query.index,E=g.multiEntry,T=s.query.range,O=d.schema.primaryKey,A=O.extractKey,U=g.extractKey,H=(g.lowLevelIndex||g).extractKey,P=o.reduce(function(B,Y){var L=B,$=[];if(Y.type==="add"||Y.type==="put")for(var I=new Hn,q=Y.values.length-1;q>=0;--q){var K=Y.values[q],le=A(K);if(!I.hasKey(le)){var ae=U(K);(E&&m(ae)?ae.some(function(he){return Ac(he,T)}):Ac(ae,T))&&(I.addKey(le),$.push(K))}}switch(Y.type){case"add":{var re=new Hn().addKeys(s.values?B.map(function(he){return A(he)}):B);L=B.concat(s.values?$.filter(function(he){var xe=A(he);return re.hasKey(xe)?!1:(re.addKey(xe),!0)}):$.map(function(he){return A(he)}).filter(function(he){return re.hasKey(he)?!1:(re.addKey(he),!0)}));break}case"put":{var de=new Hn().addKeys(Y.values.map(function(he){return A(he)}));L=B.filter(function(he){return!de.hasKey(s.values?A(he):he)}).concat(s.values?$:$.map(function(he){return A(he)}));break}case"delete":var Ae=new Hn().addKeys(Y.keys);L=B.filter(function(he){return!Ae.hasKey(s.values?A(he):he)});break;case"deleteRange":var pe=Y.range;L=B.filter(function(he){return!Ac(A(he),pe)});break}return L},l);if(P===l)return l;var R=function(B,Y){return Be(H(B),H(Y))||Be(A(B),A(Y))};return P.sort(s.direction==="prev"||s.direction==="prevunique"?function(B,Y){return R(Y,B)}:R),s.limit&&s.limit<1/0&&(P.length>s.limit?P.length=s.limit:l.length===s.limit&&P.length<s.limit&&(h.dirty=!0)),v?Object.freeze(P):P}function X0(l,s){return Be(l.lower,s.lower)===0&&Be(l.upper,s.upper)===0&&!!l.lowerOpen==!!s.lowerOpen&&!!l.upperOpen==!!s.upperOpen}function yb(l,s,o,d){if(l===void 0)return s!==void 0?-1:0;if(s===void 0)return 1;var h=Be(l,s);if(h===0){if(o&&d)return 0;if(o)return 1;if(d)return-1}return h}function gb(l,s,o,d){if(l===void 0)return s!==void 0?1:0;if(s===void 0)return-1;var h=Be(l,s);if(h===0){if(o&&d)return 0;if(o)return-1;if(d)return 1}return h}function bb(l,s){return yb(l.lower,s.lower,l.lowerOpen,s.lowerOpen)<=0&&gb(l.upper,s.upper,l.upperOpen,s.upperOpen)>=0}function xb(l,s,o,d){var h,v=fr["idb://".concat(l,"/").concat(s)];if(!v)return[];var g=v.queries[o];if(!g)return[null,!1,v,null];var E=d.query?d.query.index.name:null,T=g[E||""];if(!T)return[null,!1,v,null];switch(o){case"query":var O=(h=d.direction)!==null&&h!==void 0?h:"next",A=T.find(function(P){var R;return P.req.limit===d.limit&&P.req.values===d.values&&((R=P.req.direction)!==null&&R!==void 0?R:"next")===O&&X0(P.req.query.range,d.query.range)});if(A)return[A,!0,v,T];var U=T.find(function(P){var R,B="limit"in P.req?P.req.limit:1/0;return B>=d.limit&&((R=P.req.direction)!==null&&R!==void 0?R:"next")===O&&(d.values?P.req.values:!0)&&bb(P.req.query.range,d.query.range)});return[U,!1,v,T];case"count":var H=T.find(function(P){return X0(P.req.query.range,d.query.range)});return[H,!!H,v,T]}}function Sb(l,s,o,d){l.subscribers.add(o),d.addEventListener("abort",function(){l.subscribers.delete(o),l.subscribers.size===0&&wb(l,s)})}function wb(l,s){setTimeout(function(){l.subscribers.size===0&&Ze(s,l)},3e3)}var Eb={stack:"dbcore",level:0,name:"Cache",create:function(l){var s=l.schema.name,o=r(r({},l),{transaction:function(d,h,v){var g=l.transaction(d,h,v);if(h==="readwrite"){var E=new AbortController,T=E.signal,O=function(A){return function(){if(E.abort(),h==="readwrite"){for(var U=new Set,H=0,P=d;H<P.length;H++){var R=P[H],B=fr["idb://".concat(s,"/").concat(R)];if(B){var Y=l.table(R),L=B.optimisticOps.filter(function(Ee){return Ee.trans===g});if(g._explicit&&A&&g.mutatedParts)for(var $=0,I=Object.values(B.queries.query);$<I.length;$++)for(var q=I[$],K=0,le=q.slice();K<le.length;K++){var ae=le[K];zc(ae.obsSet,g.mutatedParts)&&(Ze(q,ae),ae.subscribers.forEach(function(Ee){return U.add(Ee)}))}else if(L.length>0){B.optimisticOps=B.optimisticOps.filter(function(Ee){return Ee.trans!==g});for(var re=0,de=Object.values(B.queries.query);re<de.length;re++)for(var q=de[re],Ae=0,pe=q.slice();Ae<pe.length;Ae++){var ae=pe[Ae];if(ae.res!=null&&g.mutatedParts)if(A&&!ae.dirty){var he=Object.isFrozen(ae.res),xe=Z0(ae.res,ae.req,L,Y,ae,he);ae.dirty?(Ze(q,ae),ae.subscribers.forEach(function(ye){return U.add(ye)})):xe!==ae.res&&(ae.res=xe,ae.promise=se.resolve({result:xe}))}else ae.dirty&&Ze(q,ae),ae.subscribers.forEach(function(ye){return U.add(ye)})}}}}U.forEach(function(Ee){return Ee()})}}};g.addEventListener("abort",O(!1),{signal:T}),g.addEventListener("error",O(!1),{signal:T}),g.addEventListener("complete",O(!0),{signal:T})}return g},table:function(d){var h=l.table(d),v=h.schema.primaryKey,g=r(r({},h),{mutate:function(E){var T=ve.trans;if(v.outbound||T.db._options.cache==="disabled"||T.explicit||T.idbtrans.mode!=="readwrite")return h.mutate(E);var O=fr["idb://".concat(s,"/").concat(d)];if(!O)return h.mutate(E);var A=h.mutate(E);return(E.type==="add"||E.type==="put")&&(E.values.length>=50||Dc(v,E).some(function(U){return U==null}))?A.then(function(U){var H=r(r({},E),{values:E.values.map(function(R,B){var Y;if(U.failures[B])return R;var L=!((Y=v.keyPath)===null||Y===void 0)&&Y.includes(".")?Ce(R):r({},R);return ue(L,v.keyPath,U.results[B]),L})}),P=Q0(O,H,U);O.optimisticOps.push(P),queueMicrotask(function(){return E.mutatedParts&&$s(E.mutatedParts)})}):(O.optimisticOps.push(E),E.mutatedParts&&$s(E.mutatedParts),A.then(function(U){if(U.numFailures>0){Ze(O.optimisticOps,E);var H=Q0(O,E,U);H&&O.optimisticOps.push(H),E.mutatedParts&&$s(E.mutatedParts)}}),A.catch(function(){Ze(O.optimisticOps,E),E.mutatedParts&&$s(E.mutatedParts)})),A},query:function(E){var T;if(!V0(ve,h)||!$0("query",E))return h.query(E);var O=((T=ve.trans)===null||T===void 0?void 0:T.db._options.cache)==="immutable",A=ve,U=A.requery,H=A.signal,P=xb(s,d,"query",E),R=P[0],B=P[1],Y=P[2],L=P[3];if(R&&B)R.obsSet=E.obsSet;else{var $=h.query(E).then(function(I){var q=I.result;if(R&&(R.res=q),O){for(var K=0,le=q.length;K<le;++K)Object.freeze(q[K]);Object.freeze(q)}return I}).catch(function(I){return L&&R&&Ze(L,R),Promise.reject(I)});R={obsSet:E.obsSet,promise:$,subscribers:new Set,type:"query",req:E,dirty:!1},L?L.push(R):(L=[R],Y||(Y=fr["idb://".concat(s,"/").concat(d)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[E.query.index.name||""]=L)}return Sb(R,L,U,H),R.promise.then(function(I){var q=Z0(I.result,E,Y==null?void 0:Y.optimisticOps,h,R,O);return{result:O?q:Ce(q)}})}});return g}});return o}};function Zs(l,s){return new Proxy(l,{get:function(o,d,h){return d==="db"?s:Reflect.get(o,d,h)}})}var Wt=function(){function l(s,o){var d=this;this._middlewares={},this.verno=0;var h=l.dependencies;this._options=o=r({addons:l.addons,autoOpen:!0,indexedDB:h.indexedDB,IDBKeyRange:h.IDBKeyRange,cache:"cloned",maxConnections:T0},o),this._deps={indexedDB:o.indexedDB,IDBKeyRange:o.IDBKeyRange};var v=o.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var g={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:$e,dbReadyPromise:null,cancelOpen:$e,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:o.autoOpen};g.dbReadyPromise=new se(function(T){g.dbReadyResolve=T}),g.openCanceller=new se(function(T,O){g.cancelOpen=O}),this._state=g,this.name=s,this.on=al(this,"populate","blocked","versionchange","close",{ready:[Fo,$e]}),this.once=function(T,O){var A=function(){for(var U=[],H=0;H<arguments.length;H++)U[H]=arguments[H];d.on(T).unsubscribe(A),O.apply(d,U)};return d.on(T,A)},this.on.ready.subscribe=Z(this.on.ready.subscribe,function(T){return function(O,A){l.vip(function(){var U=d._state;if(U.openComplete)U.dbOpenError||se.resolve().then(O),A&&T(O);else if(U.onReadyBeingFired)U.onReadyBeingFired.push(O),A&&T(O);else{T(O);var H=d;A||T(function P(){H.on.ready.unsubscribe(O),H.on.ready.unsubscribe(P)})}})}}),this.Collection=j2(this),this.Table=_2(this),this.Transaction=L2(this),this.Version=eb(this),this.WhereClause=U2(this),this.on("versionchange",function(T){T.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(d.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(d.name,"'. Closing db now to resume the delete request.")),d.close({disableAutoOpen:!1})}),this.on("blocked",function(T){!T.newVersion||T.newVersion<T.oldVersion?console.warn("Dexie.delete('".concat(d.name,"') was blocked")):console.warn("Upgrade '".concat(d.name,"' blocked by other connection holding version ").concat(T.oldVersion/10))}),this._maxKey=ll(o.IDBKeyRange),this._createTransaction=function(T,O,A,U){return new d.Transaction(T,O,A,d._options.chromeTransactionDurability,U)},this._fireOnBlocked=function(T){d.on("blocked").fire(T),ul.toArray().filter(function(O){return O.name===d.name&&O!==d&&!O._state.vcFired}).map(function(O){return O.on("versionchange").fire(T)})},this.use(db),this.use(Eb),this.use(hb),this.use(ob),this.use(cb);var E=new Proxy(this,{get:function(T,O,A){if(O==="_vip")return!0;if(O==="table")return function(H){return Zs(d.table(H),E)};var U=Reflect.get(T,O,A);return U instanceof j0?Zs(U,E):O==="tables"?U.map(function(H){return Zs(H,E)}):O==="_createTransaction"?function(){var H=U.apply(this,arguments);return Zs(H,E)}:U}});this.vip=E,v.forEach(function(T){return T(d)})}return l.prototype.version=function(s){if(isNaN(s)||s<.1)throw new fe.Type("Given version is not a positive number");if(s=Math.round(s*10)/10,this.idbdb||this._state.isBeingOpened)throw new fe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,s);var o=this._versions,d=o.filter(function(h){return h._cfg.version===s})[0];return d||(d=new this.Version(s),o.push(d),o.sort(G2),d.stores({}),this._state.autoSchema=!1,d)},l.prototype._whenReady=function(s){var o=this;return this.idbdb&&(this._state.openComplete||ve.letThrough||this._vip)?s():new se(function(d,h){if(o._state.openComplete)return h(new fe.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen){h(new fe.DatabaseClosed);return}o.open().catch($e)}o._state.dbReadyPromise.then(d,h)}).then(s)},l.prototype.use=function(s){var o=s.stack,d=s.create,h=s.level,v=s.name;v&&this.unuse({stack:o,name:v});var g=this._middlewares[o]||(this._middlewares[o]=[]);return g.push({stack:o,create:d,level:h??10,name:v}),g.sort(function(E,T){return E.level-T.level}),this},l.prototype.unuse=function(s){var o=s.stack,d=s.name,h=s.create;return o&&this._middlewares[o]&&(this._middlewares[o]=this._middlewares[o].filter(function(v){return h?v.create!==h:d?v.name!==d:!1})),this},l.prototype.open=function(){var s=this;return ur(Ft,function(){return lb(s)})},l.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var s=this._state;if(ul.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}s.isBeingOpened||(s.dbReadyPromise=new se(function(o){s.dbReadyResolve=o}),s.openCanceller=new se(function(o,d){s.cancelOpen=d}))},l.prototype.close=function(s){var o=s===void 0?{disableAutoOpen:!0}:s,d=o.disableAutoOpen,h=this._state;d?(h.isBeingOpened&&h.cancelOpen(new fe.DatabaseClosed),this._close(),h.autoOpen=!1,h.dbOpenError=new fe.DatabaseClosed):(this._close(),h.autoOpen=this._options.autoOpen||h.isBeingOpened,h.openComplete=!1,h.dbOpenError=null)},l.prototype.delete=function(s){var o=this;s===void 0&&(s={disableAutoOpen:!0});var d=arguments.length>0&&typeof arguments[0]!="object",h=this._state;return new se(function(v,g){var E=function(){o.close(s);var T=o._deps.indexedDB.deleteDatabase(o.name);T.onsuccess=ln(function(){rb(o._deps,o.name),v()}),T.onerror=zt(g),T.onblocked=o._fireOnBlocked};if(d)throw new fe.InvalidArgument("Invalid closeOptions argument to db.delete()");h.isBeingOpened?h.dbReadyPromise.then(E):E()})},l.prototype.backendDB=function(){return this.idbdb},l.prototype.isOpen=function(){return this.idbdb!==null},l.prototype.hasBeenClosed=function(){var s=this._state.dbOpenError;return s&&s.name==="DatabaseClosedError"},l.prototype.hasFailed=function(){return this._state.dbOpenError!==null},l.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(l.prototype,"tables",{get:function(){var s=this;return f(this._allTables).map(function(o){return s._allTables[o]})},enumerable:!1,configurable:!0}),l.prototype.transaction=function(){var s=sb.apply(this,arguments);return this._transaction.apply(this,s)},l.prototype._transaction=function(s,o,d){var h=this,v=ve.trans;(!v||v.db!==this||s.indexOf("!")!==-1)&&(v=null);var g=s.indexOf("?")!==-1;s=s.replace("!","").replace("?","");var E,T;try{if(T=o.map(function(A){var U=A instanceof h.Table?A.name:A;if(typeof U!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return U}),s=="r"||s===oc)E=oc;else if(s=="rw"||s==cc)E=cc;else throw new fe.InvalidArgument("Invalid transaction mode: "+s);if(v){if(v.mode===oc&&E===cc)if(g)v=null;else throw new fe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");v&&T.forEach(function(A){if(v&&v.storeNames.indexOf(A)===-1)if(g)v=null;else throw new fe.SubTransaction("Table "+A+" not included in parent transaction.")}),g&&v&&!v.active&&(v=null)}}catch(A){return v?v._promise(null,function(U,H){H(A)}):hn(A)}var O=I0.bind(null,this,E,T,v,d);return v?v._promise(E,O,"lock"):ve.trans?ur(ve.transless,function(){return h._whenReady(O)}):this._whenReady(O)},l.prototype.table=function(s){if(!p(this._allTables,s))throw new fe.InvalidTable("Table ".concat(s," does not exist"));return this._allTables[s]},l}(),Tb=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",zb=function(){function l(s){this._subscribe=s}return l.prototype.subscribe=function(s,o,d){return this._subscribe(!s||typeof s=="function"?{next:s,error:o,complete:d}:s)},l.prototype[Tb]=function(){return this},l}(),Xs;try{Xs={indexedDB:u.indexedDB||u.mozIndexedDB||u.webkitIndexedDB||u.msIndexedDB,IDBKeyRange:u.IDBKeyRange||u.webkitIDBKeyRange}}catch{Xs={indexedDB:null,IDBKeyRange:null}}function F0(l){var s=!1,o,d=new zb(function(h){var v=we(l);function g(L){var $=Ir();try{v&&Vr();var I=pa(l,L);return v&&(I=I.finally(ya)),I}finally{$&&Gr()}}var E=!1,T,O={},A={},U={get closed(){return E},unsubscribe:function(){E||(E=!0,T&&T.abort(),H&&xa.storagemutated.unsubscribe(B))}};h.start&&h.start(U);var H=!1,P=function(){return lc(Y)};function R(){return zc(A,O)}var B=function(L){Vs(O,L),R()&&P()},Y=function(){if(!(E||!Xs.indexedDB)){O={};var L={};T&&T.abort(),T=new AbortController;var $={subscr:L,signal:T.signal,requery:P,querier:l,trans:null},I=g($);H||(xa.storagemutated.subscribe(B),H=!0),Promise.resolve(I).then(function(q){s=!0,o=q,!(E||$.signal.aborted)&&(R()?P():(A=L,R()?P():(O={},lc(function(){return!E&&h.next&&h.next(q)}))))},function(q){E||$.signal.aborted||(s=!1,["DatabaseClosedError","AbortError"].includes(q==null?void 0:q.name)||E||lc(function(){E||h.error&&h.error(q)}))})}};return setTimeout(P,0),U});return d.hasValue=function(){return s},d.getValue=function(){return o},d}var dr=Wt;S(dr,r(r({},Ts),{delete:function(l){var s=new dr(l,{addons:[]});return s.delete()},exists:function(l){return new dr(l,{addons:[]}).open().then(function(s){return s.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(l){try{return tb(dr.dependencies).then(l)}catch{return hn(new fe.MissingAPI)}},defineClass:function(){function l(s){y(this,s)}return l},ignoreTransaction:function(l){return ve.trans?ur(ve.transless||Ft,l):l()},vip:wc,async:function(l){return function(){try{var s=Nc(l.apply(this,arguments));return!s||typeof s.then!="function"?se.resolve(s):s}catch(o){return hn(o)}}},spawn:function(l,s,o){try{var d=Nc(l.apply(o,s||[]));return!d||typeof d.then!="function"?se.resolve(d):d}catch(h){return hn(h)}},currentTransaction:{get:function(){return ve.trans||null}},waitFor:function(l,s){var o=se.resolve(typeof l=="function"?dr.ignoreTransaction(l):l).timeout(s||6e4);return ve.trans?ve.trans.waitFor(o):o},Promise:se,debug:{get:function(){return Rt},set:function(l){h0(l)}},derive:V,extend:y,props:S,override:Z,Events:al,on:xa,liveQuery:F0,extendObservabilitySet:Vs,getByKeyPath:oe,setByKeyPath:ue,delByKeyPath:Ne,shallowClone:an,deepClone:Ce,getObjectDiff:jc,cmp:Be,asap:X,minKey:uc,addons:[],connections:{get:ul.toArray},errnames:tr,dependencies:Xs,cache:fr,semVer:w0,version:w0.split(".").map(function(l){return parseInt(l)}).reduce(function(l,s,o){return l+s/Math.pow(10,o*2)})})),dr.maxKey=ll(dr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(xa(Ys,function(l){if(!Sa){var s;s=new CustomEvent(hc,{detail:l}),Sa=!0,dispatchEvent(s),Sa=!1}}),addEventListener(hc,function(l){var s=l.detail;Sa||Rc(s)}));function Rc(l){var s=Sa;try{Sa=!0,xa.storagemutated.fire(l),Oc(l,!0)}finally{Sa=s}}var Sa=!1,wa,Mc=function(){};typeof BroadcastChannel<"u"&&(Mc=function(){wa=new BroadcastChannel(hc),wa.onmessage=function(l){return l.data&&Rc(l.data)}},Mc(),typeof wa.unref=="function"&&wa.unref(),xa(Ys,function(l){Sa||wa.postMessage(l)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(l){if(!Wt.disableBfCache&&l.persisted){Rt&&console.debug("Dexie: handling persisted pagehide"),wa==null||wa.close();for(var s=0,o=ul.toArray();s<o.length;s++){var d=o[s];d.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(l){!Wt.disableBfCache&&l.persisted&&(Rt&&console.debug("Dexie: handling persisted pageshow"),Mc(),Rc({all:new Hn(-1/0,[[]])}))}));function Cb(l){return new tl({add:l})}function _b(l){return new tl({remove:l})}function Ob(l,s){return new tl({replacePrefix:[l,s]})}se.rejectionMapper=Fi,h0(Rt);var Nb=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:T0,Dexie:Wt,Entity:C0,PropModification:tl,RangeSet:Hn,add:Cb,cmp:Be,default:Wt,liveQuery:F0,mergeRanges:cl,rangesOverlap:q0,remove:_b,replacePrefix:Ob});return r(Wt,Nb,{default:Wt}),Wt})})(Bg);var AE=Bg.exports;const Hd=Rb(AE),Gv=Symbol.for("Dexie"),So=globalThis[Gv]||(globalThis[Gv]=Hd);if(Hd.semVer!==So.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Hd.semVer} and ${So.semVer}`);const{liveQuery:d5,mergeRanges:h5,rangesOverlap:m5,RangeSet:v5,cmp:p5,Entity:y5,PropModification:g5,replacePrefix:b5,add:x5,remove:S5,DexieYProvider:w5}=So;class RE extends So{constructor(){super("bpc");Zr(this,"plans");Zr(this,"videos");Zr(this,"scriptOverrides");Zr(this,"settings");Zr(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const Ke=new RE;function Nr(){return new Date().toISOString()}function Ug(e,n=""){const t=Nr();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const Hg="course-intro",Lg=e=>`module:${e}`,Kl=e=>`handout:${e}`,Ku="brand-logo",Ld=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function Yg(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function aa(e){return Ke.videos.get(e)}async function s0(e,n){await Ke.videos.put({unitId:e,url:n})}async function yf(e,n){await Ke.videos.put({unitId:e,blob:n})}async function Vv(e){await Ke.videos.delete(e)}async function qg(e){var n;return(n=await Ke.scriptOverrides.get(e))==null?void 0:n.markdown}async function ME(e,n){await Ke.scriptOverrides.put({unitId:e,markdown:n})}async function $v(e){await Ke.scriptOverrides.delete(e)}async function wo(e){var n;return(n=await Ke.settings.get(e))==null?void 0:n.value}async function Yd(e,n){await Ke.settings.put({key:e,value:n})}async function BE(e){await Ke.settings.delete(e)}async function Da(){return(await Ke.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function Pu(e){return Ke.plans.get(e)}async function gf(e,n,t,a={}){const r=Kg(),i={...Ug(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:Nr()}:{}};return await Ke.plans.put(i),i}function kg(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${i+1}`}async function UE(e,n){const t=Kg(),a={...e,id:t,createdAt:Nr(),updatedAt:Nr(),name:n.name,version:kg(e.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:e.versionFamilyId??e.id,savedAt:Nr(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await Ke.plans.put(a),a}async function u0(e,n){const t=await Ke.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:Nr()};return await Ke.plans.put(a),a}async function HE(e){await Ke.plans.delete(e)}const Qv="savedat-migration-v1",Zv="savedat-strict-v2",LE="2026-12-23T10:06:29Z";async function YE(){if(await wo(Qv)===void 0){const a=await Da();for(const r of a)r.savedAt===void 0&&await Ke.plans.update(r.id,{savedAt:r.updatedAt});await Yd(Qv,"done")}if(await wo(Zv)===void 0){const a=Date.parse(LE),r=await Da();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await Ke.plans.update(i.id,{savedAt:void 0});await Yd(Zv,"done")}const t=await Da();for(const a of t)a.savedAt===void 0&&await Ke.plans.delete(a.id)}function qE(){const e={};for(const n of Ss){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function Kg(){return crypto.randomUUID()}const kE="zh";function b(e,n){return e[n]}function Pg(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))Pg(n);return Object.freeze(e)}const x=Pg({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{previous:{zh:"上一場",en:"Previous session"},next:{zh:"下一場",en:"Next session"},finish:{zh:"看結果",en:"See the result"},unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},why:{zh:"為什麼問這個",en:"Why we ask"},range:{zh:"可填範圍",en:"Allowed range"},benchmark:{zh:"業界參考",en:"Industry benchmark"},unverified:{zh:"未驗證",en:"Unverified"},leverage:{zh:"高槓桿",en:"High leverage"},leverageHint:{zh:"這個數字對結果影響很大，值得多花時間。",en:"This number moves the result a lot. Worth your time."},defaults:{zh:"預設",en:"Default"},reset:{zh:"還原預設",en:"Reset to default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},sharedNote:{zh:"此收入流共用",en:"Shared across this revenue stream"},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"channel-promise":{zh:"通路",en:"Channel"},"capacity-vs-demand":{zh:"產能",en:"Capacity"},"sales-ramp":{zh:"爬坡",en:"Ramp"},"own-vs-third-party":{zh:"自有通路",en:"Own ch."},"marketing-floor":{zh:"行銷",en:"Mktg"},"store-rent":{zh:"店租",en:"Rent"},"reseller-discount":{zh:"經銷折扣",en:"Discount"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function zl(){return Ke.users.toArray()}async function Cl(e){return Ke.users.get(e)}async function Xv(e,n,t,a){await Ke.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}})}async function KE(){(await Ke.users.toArray()).some(n=>n.role==="admin")||await Ke.users.put({username:"Admin",password:"123456",role:"admin"})}async function PE(e,n){await Ke.users.update(e,{lang:n})}async function Ig(e,n){const t=await Cl(e);return t!==void 0&&t.password===n}async function IE(e,n){await Ke.users.update(e,{password:n})}async function GE(e,n){await Ke.users.update(e,{company:n})}function VE({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=G.useState(""),[i,u]=G.useState(""),[f,m]=G.useState(!1),[y,w]=G.useState(!1);G.useEffect(()=>{let p=!1;return(async()=>(await KE(),p||await zl()))(),()=>{p=!0}},[]);const z=()=>{(async()=>await Ig(a.trim(),i)?n(a.trim()):m(!0))()};return c.jsxs("div",{className:"shell","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[c.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:c.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&c.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),c.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:b(x.brand,e)}),c.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:b(x.home.designedBy,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.startup.name,e),c.jsx("input",{"data-su-user":!0,value:a,onChange:p=>{r(p.currentTarget.value),m(!1)},autoComplete:"username",style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.startup.password,e),c.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:p=>{u(p.currentTarget.value),m(!1)},autoComplete:"current-password",onKeyDown:p=>{p.key==="Enter"&&z()},style:{marginTop:2}})]}),f&&c.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:b(x.startup.wrong,e)}),c.jsx("button",{type:"button","data-su-enter":!0,onClick:z,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:b(x.startup.signIn,e)}),c.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>w(p=>!p),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:b(x.startup.forgot,e)}),y&&c.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:b(x.startup.forgotHint,e)})]})}),c.jsx("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:c.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:b(x.home.copyright,e)})})]})}const Gg="bpc.lang";function $E(e=Vg()){const n=(e==null?void 0:e.getItem(Gg))??"";return n==="zh"||n==="en"?n:kE}function Fv(e,n=Vg()){try{n==null||n.setItem(Gg,e)}catch{}}function Vg(){return typeof localStorage>"u"?void 0:localStorage}const o0=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資",en:"Technology Investment"},lessons:[],fields:[],reserved:!0},{id:"support-service",title:{zh:"支援／服務決策",en:"Support & Service Decision"},lessons:[],fields:[],reserved:!0}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],yl=x.handouts.titles,us=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:yl[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:yl[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:yl[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:yl[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:yl[4]}],QE=`---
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
`,ZE=`---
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
`,XE=`---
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
`,FE=`---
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
`,JE=`---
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
`,WE=`---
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
`,eT=`---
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
`,nT=`---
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
`,rT=`---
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
`,iT=`---
id: s1.12-pricing-model
session: 1
order: 12
title:
  zh: 收費模式：合約期與回購率
  en: Charging Model: Contract Term and Renewal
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
`,sT=`---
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
`,uT=`---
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
`,oT=`---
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
`,cT=`---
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
`,fT=`---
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
`,dT=`---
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
`,hT=`---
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
`,mT=`---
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
`,vT=`---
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
`,pT=`---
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
`,yT=`---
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
`,gT=`---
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
`,bT=`---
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
`,xT=`---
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
`,ST=`---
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
`;function wT(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function Iu(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const qd=/^([^:]+):\s*(.*)$/;function $g(e,n,t){return e[n].text.startsWith("- ")?TT(e,n,t):ET(e,n,t)}function ET(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const i=qd.exec(e[r].text);if(!i)break;const u=i[1].trim();if(i[2]!==""){a[u]=Iu(i[2]),r+=1;continue}const f=e[r+1];if(f&&f.indent>t){const[m,y]=$g(e,r+1,f.indent);a[u]=m,r=y}else a[u]="",r+=1}return[a,r]}function TT(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),u=qd.exec(i);if(!u){a.push(Iu(i)),r+=1;continue}const f={[u[1].trim()]:Iu(u[2])};r+=1;const m=t+2;for(;r<e.length&&e[r].indent===m&&!e[r].text.startsWith("- ");){const y=qd.exec(e[r].text);if(!y)break;f[y[1].trim()]=Iu(y[2]),r+=1}a.push(f)}return[a,r]}function zT(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=$g(wT(n[1]),0,0),a=f=>typeof f=="string"?f:"",r=f=>{const m=f??{};return{zh:a(m.zh),en:a(m.en)}},i=f=>{const m=a(f),y=Number(m);return m!==""&&Number.isFinite(y)?y:0},u=f=>Array.isArray(f)?f.map(a):[];return{id:a(t.id),session:i(t.session),order:i(t.order),title:r(t.title),drivers:u(t.drivers),runtimeMinutes:i(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const CT=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":QE,"../../content/s1-product/s1.02-bundling.mdx":ZE,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":XE,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":FE,"../../content/s1-product/s1.05-net-realization.mdx":JE,"../../content/s1-product/s1.06-renewal-math.mdx":WE,"../../content/s1-product/s1.07-renewal-leverage.mdx":eT,"../../content/s1-product/s1.08-rd-investment.mdx":nT,"../../content/s1-product/s1.09-team-and-span.mdx":tT,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":aT,"../../content/s1-product/s1.11-opportunity-analysis.mdx":rT,"../../content/s1-product/s1.12-pricing-model.mdx":iT,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":lT,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":sT,"../../content/s2-gtm/s2.03-sales-ramp.mdx":uT,"../../content/s2-gtm/s2.04-channel-discount.mdx":oT,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":cT,"../../content/s2-gtm/s2.06-marketing-floor.mdx":fT,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":dT,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":hT,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":mT,"../../content/s3-mgmt/s3.02-span-of-control.mdx":vT,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":pT,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":yT,"../../content/s3-mgmt/s3.05-depreciation.mdx":gT,"../../content/s3-mgmt/s3.06-discount-rate.mdx":bT,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":xT,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":ST}),ws=Object.values(CT).map(zT).sort((e,n)=>e.session-n.session||e.order-n.order);function kd(e){return ws.filter(n=>n.session===e)}const _T=new Map(ws.map(e=>[e.id,e.session]));function OT(e,n){const t=e[n];return t==="read"||t==="done"}const Eo={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},NT={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function Pl(e,n){const t=NT[e];return t?b(t,n):e}const jT=(()=>{const e=new Map;for(const n of ws)for(const t of n.drivers){const a=e.get(t)??[];a.includes(n.id)||a.push(n.id),e.set(t,a)}return e})();function DT(e){return jT.get(e)??[]}function Kd(e){const n=_T.get(e);if(n!==1&&n!==2&&n!==3)return;const a=kd(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function AT(e,n){var f;const t=e.fields.length,a=e.fields.filter(m=>n.values[m]!==void 0).length,r=(((f=e.plannedLessons)==null?void 0:f.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const i=e.lessons.every(m=>OT(n.progress,m));return{status:i&&a===t?"done":a>0||i?"partial":"todo",filled:a,total:t,planned:r}}function Pd(e){const n=e.filter(t=>!t.progress.planned&&t.item.reserved!==!0).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function Jv(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function c0(e,n){const t=e.map(m=>{const y=m.items.map(z=>({item:z,progress:AT(z,n),target:z.lessons.length>0?Kd(z.lessons[0]):void 0})),w=y.filter(Jv);return{section:m,rows:y,done:w.filter(z=>z.progress.status==="done").length,total:w.length}}),a=t.flatMap(m=>m.rows).filter(Jv),r=a.filter(m=>m.progress.status==="done").length,i=a.length,u=i===0?0:Math.round(r/i*100),f=a.find(m=>m.progress.status!=="done"&&m.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:i,overallPct:u,next:f}}const RT={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},Il={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},bf={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},MT=x.menu.abbr;function BT(e,n){const t=MT[e.id];return b(t??e.title,n)}const UT={flex:"0 0 auto",alignSelf:"stretch",display:"inline-flex",alignItems:"center",padding:"0 10px",borderRadius:8,color:"#ffffff",fontSize:12,whiteSpace:"nowrap"},HT={template:"#4f46e5",course:"#0f766e",stream:"#b45309"},LT={product:1,gtm:2,operation:3};function YT({activeSectionId:e,currentSession:n,progress:t,values:a,streams:r,lang:i,onJump:u,onSelectSection:f}){const[m,y]=G.useState(e);G.useEffect(()=>{y(e)},[e]);const w=c0(o0,{progress:t,values:a}),z=w.sections.find(j=>j.section.id===m)??w.sections[0],p=j=>{f!==void 0?f(j):y(j)},S=j=>c.jsx("span",{"data-status-dot":!0,"aria-label":Pl(j,i),style:{background:Eo[j]??Eo.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}}),D=(j,V)=>c.jsx("div",{"data-layer":j,children:c.jsxs("div",{"data-layer-row":!0,style:RT,children:[c.jsx("span",{style:{...UT,background:HT[j]},children:b(x.menu.layers[j],i)}),V]})});return c.jsxs("nav",{className:"menu-layers","data-menu-layers":!0,"aria-label":b(x.menu.navAria,i),children:[D("template",w.sections.map(j=>{const V=Pd(j.rows),C=LT[j.section.id]===n;return c.jsxs("button",{type:"button","aria-current":C?"true":void 0,onClick:()=>p(j.section.id),style:Il,children:[S(V),c.jsx("span",{style:bf,children:b(j.section.title,i)})]},j.section.id)})),D("course",z.rows.map(j=>{const V=j.item.lessons.length>0?Kd(j.item.lessons[0]):void 0,C=j.progress.planned||V===void 0;return c.jsxs("button",{type:"button",disabled:C,"aria-label":`${b(j.item.title,i)}：${Pl(j.progress.status,i)}`,onClick:()=>{V!==void 0&&u(V)},style:{...Il,opacity:C?.55:1},children:[S(j.progress.status),c.jsxs("span",{style:bf,children:[BT(j.item,i),j.progress.planned?c.jsxs("span",{className:"menu-planned",children:[" ",b(x.menu.planned,i)]}):j.item.reserved===!0?c.jsxs("span",{className:"menu-planned",children:[" ",b(x.menu.reserved,i)]}):null]})]},j.item.id)})),D("stream",r.map(j=>c.jsxs("button",{type:"button",disabled:j.locked===!0,"aria-label":`${b(x.bundling.streamTab,i).replace("{n}",String(j.index))}：${Pl(j.complete?"done":"todo",i)}`,onClick:()=>{const V=Kd("s1.11-opportunity-analysis");V!==void 0&&u(V)},style:{...Il,opacity:j.locked?.55:1},children:[S(j.complete?"done":"todo"),c.jsx("span",{style:bf,children:b(x.bundling.streamTab,i).replace("{n}",String(j.index))})]},j.index)))]})}const qT=["kpi","projection","investment","customers","funding"],Jr={...Il,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},gl={...Il,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},gu={display:"flex",flexDirection:"column",gap:6,marginTop:6},kT={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function KT({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:u,plansList:f,planOpened:m=!1,onSwitchPlan:y,onDeletePlan:w,onNewPlan:z,onLogout:p,mediaHasVideo:S,mediaHasHandout:D,onPlayVideo:j,onOpenHandout:V,onOpenAdmin:C,isAdmin:_=!1,logoUrl:N,onOpenReport:M,companyName:Z,userName:J,disclaimer:X}){const F=c0(o0,{progress:e,values:n}),oe=b(x.brand,a),[ue,Ne]=G.useState({}),[an,Le]=G.useState(!1),[ze,Ue]=G.useState(""),[ee,me]=G.useState(""),[ge,Ce]=G.useState(""),[Q,ie]=G.useState("0.0"),[be,Ye]=G.useState(null),[cn,Ze]=G.useState(""),[kn,W]=G.useState(!1),we=ne=>ue[ne]===!0,un=ne=>{Ne(rn=>({...rn,[ne]:!(rn[ne]??!1)}))};return c.jsxs("div",{className:"shell menu-shell",children:[c.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[J!==void 0&&J!==""&&c.jsxs("span",{"data-welcome-back":!0,style:{fontSize:16,fontWeight:600,color:"#111827"},children:[b(x.home.welcomeBack,a),J]}),N!==void 0&&c.jsx("img",{"data-brand-logo":!0,src:N,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),c.jsx("span",{className:"header-spacer"}),c.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[b(x.language,a),c.jsxs("select",{id:"menu-lang",value:a,onChange:ne=>r==null?void 0:r(ne.currentTarget.value),children:[c.jsx("option",{value:"zh",children:"中文"}),c.jsx("option",{value:"en",children:"English"})]})]}),c.jsx("button",{type:"button","data-logout":!0,onClick:p,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:b(x.home.logout,a)})]}),c.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":oe,children:[F.sections.map(ne=>{const rn=`course:${ne.section.id}`,nt=we(rn);return c.jsxs("div",{"data-nav-id":rn,"data-nav-expanded":nt?"true":"false",children:[c.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>un(rn),style:Jr,children:[c.jsx("span",{style:{fontWeight:700},children:b(ne.section.title,a)}),c.jsx("span",{"data-section-status":!0,style:{...kT,background:Eo[Pd(ne.rows)]??"#cbd5e1",color:"#ffffff"},children:Pl(Pd(ne.rows),a)}),c.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",ne.done," / ",ne.total,"）"]})]}),nt&&c.jsx("div",{"data-nav-children":!0,style:gu,children:ne.rows.map(ce=>c.jsx(PT,{row:ce,lang:a,onOpenItem:t},ce.item.id))})]},rn)}),c.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:Jr,children:b(x.tools.simulation,a)}),c.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":we("reporting")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>un("reporting"),style:Jr,children:c.jsx("span",{style:{fontWeight:700},children:b(x.tools.reporting,a)})}),we("reporting")&&c.jsx("div",{"data-nav-children":!0,style:gu,children:qT.map(ne=>c.jsx("button",{type:"button","data-nav-id":`report:${ne}`,onClick:()=>M==null?void 0:M(ne),style:gl,children:b(x.reports[ne],a)},ne))})]}),c.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":we("videos")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>un("videos"),style:Jr,children:c.jsx("span",{style:{fontWeight:700},children:b(x.downloads.videoHeading,a)})}),we("videos")&&c.jsxs("div",{"data-nav-children":!0,style:gu,children:[c.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":S!=null&&S.intro?void 0:"true",disabled:!(S!=null&&S.intro),onClick:()=>j==null?void 0:j("course-intro"),style:{...gl,opacity:S!=null&&S.intro?1:.55},children:b(x.teaching.videoTemplate,a)}),us.map((ne,rn)=>{var ce;const nt=((ce=S==null?void 0:S.modules)==null?void 0:ce[ne.id])??!1;return c.jsx("button",{type:"button","data-nav-id":`video:module:${ne.id}`,"data-video-module-slot":ne.id,"data-nav-dim":nt?void 0:"true",disabled:!nt,onClick:()=>j==null?void 0:j(`module:${ne.id}`),style:{...gl,opacity:nt?1:.55},children:b(x.downloads.videoSlot,a).replace("{n}",String(rn+1))},ne.id)})]})]}),c.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":we("scripts")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>un("scripts"),style:Jr,children:c.jsx("span",{style:{fontWeight:700},children:b(x.downloads.scriptHeading,a)})}),we("scripts")&&c.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:gu,children:us.map((ne,rn)=>D!=null&&D[ne.id]?c.jsxs("button",{type:"button","data-handout-override":ne.id,onClick:()=>V==null?void 0:V(ne.id),style:{...gl},children:[rn+1,". ",b(ne.title,a)]},ne.id):c.jsxs("a",{"data-handout-id":ne.id,href:`./handouts/${ne.file}`,download:!0,style:{...gl,textDecoration:"none"},children:[rn+1,". ",b(ne.title,a)]},ne.id))})]}),_&&c.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>C==null?void 0:C(),style:Jr,children:b(x.admin.entry,a)})]}),c.jsxs("main",{className:"shell-main menu-main",children:[c.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:c.jsx("h1",{style:{margin:0},children:oe})}),c.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:b(x.home.designedBy,a)}),Z!==void 0&&Z!==""&&c.jsx("p",{"data-company-name":!0,style:{margin:"2px 0 0",fontSize:13,fontWeight:600},children:Z}),m&&u!==void 0&&c.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[c.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:u.name!==""?u.name:b(x.reporting.notFilled,a)}),c.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[b(x.version.label,a)," ",u.version??"—"]}),c.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[b(x.home.totalProgress,a)," ",F.overallPct,"%"]})]}),f!==void 0&&c.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":b(x.version.plansHeading,a),children:[c.jsx("h2",{style:{fontSize:16},children:b(x.version.plansHeading,a)}),c.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[c.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[c.jsx("span",{children:b(x.version.nameCol,a)}),c.jsx("span",{children:b(x.version.usage,a)}),c.jsx("span",{children:b(x.version.completedBy,a)}),c.jsx("span",{children:b(x.version.label,a)}),c.jsx("span",{children:b(x.version.lastUsed,a)}),c.jsx("span",{})]}),f.map(ne=>c.jsxs("div",{"data-plan-row":!0,"data-plan-current":ne.id===(u==null?void 0:u.id)?"true":void 0,"data-plan-highlight":m&&ne.id===(u==null?void 0:u.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:m&&ne.id===(u==null?void 0:u.id)?"#ecfdf5":"#ffffff",boxShadow:m&&ne.id===(u==null?void 0:u.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[c.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:m&&ne.id===(u==null?void 0:u.id)?700:void 0},children:[ne.name!==""?ne.name:b(x.reporting.notFilled,a),ne.id===(u==null?void 0:u.id)&&c.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:b(x.version.current,a)})]}),c.jsx("span",{"data-plan-usage":!0,children:ne.versionNote!==void 0&&ne.versionNote!==""?ne.versionNote:b(x.reporting.notFilled,a)}),c.jsx("span",{"data-plan-completedby":!0,children:ne.preparedByName!==void 0&&ne.preparedByName!==""?ne.preparedByName:b(x.reporting.notFilled,a)}),c.jsx("span",{"data-plan-cell-version":!0,children:ne.version??"—"}),c.jsx("span",{"data-plan-lastused":!0,children:ne.updatedAt!==void 0?ne.updatedAt.slice(0,10):"—"}),c.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[c.jsx("button",{type:"button","data-plan-open":ne.id,"aria-label":b(x.version.open,a),title:b(x.version.open,a),onClick:()=>y==null?void 0:y(ne.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:c.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:c.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),c.jsx("button",{type:"button","data-plan-delete":ne.id,"aria-label":b(x.version.delete,a),title:b(x.version.delete,a),onClick:()=>{Ye(ne),Ze(""),W(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:c.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[c.jsx("path",{d:"M3 6h18"}),c.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),c.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),c.jsx("path",{d:"M10 11v6"}),c.jsx("path",{d:"M14 11v6"})]})})]})]},ne.id))]}),be!==null&&c.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":b(x.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[b(x.version.deleteHeading,a),be.name!==""?be.name:b(x.reporting.notFilled,a)]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.startup.password,a),c.jsx("input",{type:"password","data-delete-password":!0,value:cn,onChange:ne=>Ze(ne.currentTarget.value),style:{marginTop:2}})]}),kn&&c.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:b(x.version.deleteWrong,a)}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-delete-confirm":!0,disabled:cn==="",onClick:()=>{(async()=>await(w==null?void 0:w(be.id,cn))?(Ye(null),Ze(""),W(!1)):W(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:b(x.version.delete,a)}),c.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Ye(null),Ze(""),W(!1)},style:{fontSize:12,padding:"4px 10px"},children:b(x.version.cancel,a)})]})]}),c.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{Le(!0),Ue(""),me(""),Ce(""),ie("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:b(x.version.newPlan,a)}),an&&c.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":b(x.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.planName,a),c.jsx("input",{"data-newplan-name":!0,value:ze,onChange:ne=>Ue(ne.currentTarget.value),placeholder:b(x.version.planName,a),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.usage,a),c.jsx("input",{"data-newplan-usage":!0,value:ee,onChange:ne=>me(ne.currentTarget.value),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.completedBy,a),c.jsx("input",{"data-newplan-completedby":!0,value:ge,onChange:ne=>Ce(ne.currentTarget.value),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.label,a),c.jsx("input",{"data-newplan-version":!0,value:Q,onChange:ne=>ie(ne.currentTarget.value),style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:ze.trim()==="",onClick:()=>{z==null||z({name:ze.trim(),usage:ee.trim(),completedBy:ge.trim(),version:Q.trim()!==""?Q.trim():"0.0"}),Le(!1),Ue(""),me(""),Ce(""),ie("0.0")},style:{fontSize:12,padding:"4px 10px"},children:b(x.version.create,a)}),c.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{Le(!1),Ue(""),me(""),Ce(""),ie("0.0")},style:{fontSize:12,padding:"4px 10px"},children:b(x.version.cancel,a)})]})]})]}),c.jsxs("p",{style:{marginTop:16},children:[b(x.home.totalProgress,a)," ",c.jsxs("strong",{children:[F.overallPct,"%"]}),b(x.home.doneOf,a).replace("{done}",String(F.overallDone)).replace("{total}",String(F.overallTotal))]}),c.jsx("div",{role:"progressbar","aria-label":b(x.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":F.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:c.jsx("div",{style:{width:`${F.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),c.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[c.jsx("h2",{style:{fontSize:16},children:b(x.disclaimer.heading,a)}),c.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:X??Ld})]})]}),c.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[c.jsx("span",{children:b(x.home.footer,a)}),c.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:b(x.home.copyright,a)})]})]})}function PT({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:i}=e,u=r.planned||a.reserved===!0||i===void 0,f=r.planned?b(x.menu.planned,n):a.reserved===!0?b(x.menu.reserved,n):r.total>0?b(x.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return c.jsxs("button",{type:"button","data-item-row":!0,disabled:u,"aria-label":`${b(a.title,n)}：${Pl(r.status,n)}`,onClick:()=>{i!==void 0&&t(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:u?.55:1},children:[c.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:Eo[r.status]??"#cbd5e1",flex:"none"}}),c.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:b(a.title,n)}),f!==""&&c.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:f})]})}function IT(){return ws.map(e=>({unitId:e.id,title:e.title}))}const Wv=IT(),ep=us.map(e=>e.id);function GT({lang:e,onBack:n,onChanged:t,onLogout:a}){const[r,i]=G.useState(!1),[u,f]=G.useState(!1),[m,y]=G.useState({}),[w,z]=G.useState(null),[p,S]=G.useState({}),[D,j]=G.useState([]),[V,C]=G.useState(""),[_,N]=G.useState(""),[M,Z]=G.useState(""),[J,X]=G.useState("user");G.useEffect(()=>{let W=!1;return(async()=>{f(await aa(Ku)!==void 0),i(!0);const we={};for(const rn of Wv){const nt=await qg(rn.unitId);nt!==void 0&&(we[rn.unitId]=nt)}W||y(we);const un={};for(const rn of ep)un[rn]=await aa(Kl(rn))!==void 0;W||S(un);const ne=await wo("disclaimer");W||z(ne??Ld),W||j(await zl())})(),()=>{W=!0}},[]);const F=()=>{t==null||t()},oe=(W,we)=>{we!==""&&(async()=>(await s0(W,we),F()))()},ue=(W,we)=>{(async()=>(await yf(W,we),F()))()},Ne=(W,we)=>{(async()=>(we===""?await $v(W):await ME(W,we),y(un=>({...un,[W]:we})),F()))()},an=W=>{(async()=>(await $v(W),y(we=>{const un={...we};return delete un[W],un}),F()))()},Le=()=>{w===null||w===""||(async()=>(await Yd("disclaimer",w),F()))()},ze=()=>{(async()=>(await BE("disclaimer"),z(Ld),F()))()},Ue=(W,we)=>{(async()=>(await yf(Kl(W),we),S(un=>({...un,[W]:!0})),F()))()},ee=W=>{(async()=>(await Vv(Kl(W)),S(we=>({...we,[W]:!1})),F()))()},me=(W,we)=>{(async()=>(await IE(W,we),F()))()},ge=()=>{V===""||_===""||(async()=>(await Xv(V,_,M===""?void 0:M,J==="admin"?"admin":void 0),j(await zl()),C(""),N(""),Z(""),X("user")))()},[Ce,Q]=G.useState(""),[ie,be]=G.useState(""),Ye=()=>{Ce===""||ie===""||(async()=>(await Xv(Ce.trim(),ie,void 0,"admin"),j(await zl()),Q(""),be("")))()},cn=W=>{(async()=>(await yf(Ku,W),f(!0),F()))()},Ze=()=>{(async()=>(await Vv(Ku),f(!1),F()))()},kn=(W,we)=>{(async()=>(await GE(W,we),j(await zl())))()};return c.jsx("div",{className:"shell",children:c.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[c.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[c.jsx("h1",{style:{margin:0},children:b(x.admin.title,e)}),c.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:b(x.home.backToMenu,e)}),c.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:b(x.home.logout,e)})]}),r&&c.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[c.jsxs("section",{"data-admin-logo-section":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.logoHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:b(x.admin.logoHint,e)}),c.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[c.jsxs("label",{style:{fontSize:12},children:[b(x.admin.logoUpload,e),c.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:W=>{var un;const we=(un=W.currentTarget.files)==null?void 0:un[0];we!==void 0&&cn(we),W.currentTarget.value=""},style:{marginLeft:6}})]}),u&&c.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:Ze,style:{fontSize:12,padding:"4px 10px"},children:b(x.admin.logoClear,e)})]})]}),c.jsxs("section",{"data-admin-disclaimer-section":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.disclaimerHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:b(x.admin.disclaimerHint,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[c.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:w??"",onChange:W=>z(W.currentTarget.value),style:{fontSize:12}}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:w===null||w==="",onClick:Le,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:b(x.admin.saveDisclaimer,e)}),c.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:ze,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:b(x.admin.resetDisclaimer,e)})]})]})]}),c.jsxs("section",{"data-admin-intro-row":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.courseIntro,e)}),c.jsx(VT,{lang:e,onSaved:F})]}),c.jsxs("section",{children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.moduleVideos,e)}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:ep.map((W,we)=>c.jsx($T,{handoutId:W,index:we+1,lang:e,hasPdf:p[W]??!1,onPdf:un=>Ue(W,un),onClearPdf:()=>ee(W),onSaved:F},W))})]}),c.jsxs("section",{children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.lessonVideos,e)}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Wv.map(W=>c.jsx(ZT,{lesson:W,lang:e,override:m[W.unitId]??"",onUrl:we=>oe(W.unitId,we),onUpload:we=>ue(W.unitId,we),onSaveOverride:we=>Ne(W.unitId,we),onClearOverride:()=>an(W.unitId)},W.unitId))})]}),c.jsxs("section",{"data-admin-users":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.usersHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:b(x.admin.usersHint,e)}),c.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[c.jsx("input",{"data-admin-user-new-name":!0,value:V,placeholder:b(x.admin.userNewName,e),onChange:W=>C(W.currentTarget.value),style:{flex:"1 1 120px",minWidth:120}}),c.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:_,placeholder:b(x.admin.userNewPassword,e),onChange:W=>N(W.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),c.jsx("input",{"data-admin-user-new-company":!0,value:M,placeholder:b(x.admin.userNewCompany,e),onChange:W=>Z(W.currentTarget.value),style:{flex:"1 1 160px",minWidth:160}}),c.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[c.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:J==="admin",onChange:W=>X(W.currentTarget.checked?"admin":"user")}),b(x.admin.roleAdmin,e)]}),c.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:V===""||_==="",onClick:ge,style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.userNewCreate,e)})]}),c.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[c.jsx("span",{style:{fontWeight:700},children:b(x.admin.backupHeading,e)}),c.jsx("input",{"data-admin-backup-name":!0,value:Ce,placeholder:b(x.admin.backupId,e),onChange:W=>Q(W.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),c.jsx("input",{"data-admin-backup-password":!0,type:"password",value:ie,placeholder:b(x.admin.backupPassword,e),onChange:W=>be(W.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:Ce===""||ie==="",onClick:Ye,style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.backupCreate,e)})]}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:D.map(W=>c.jsx(QT,{username:W.username,company:W.company??"",role:W.role,lang:e,onReset:me,onCompany:kn},W.username))})]})]})]})})}function VT({lang:e,onSaved:n}){const[t,a]=G.useState("");return c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[b(x.admin.videoUrl,e),c.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),c.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await s0(Hg,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:b(x.admin.saveUrl,e)})]})}function $T({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:u}){const[f,m]=G.useState("");return c.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsxs("span",{style:{flex:"none"},children:[n,". ",b(x.downloads.videoSlot,t).replace("{n}",String(n))]}),c.jsx("input",{"data-admin-module-url":e,value:f,placeholder:b(x.admin.videoUrl,t),onChange:y=>m(y.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),c.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{f!==""&&(async()=>(await s0(Lg(e),f),m(""),u()))()},style:{fontSize:12,padding:"4px 10px"},children:b(x.admin.saveUrl,t)}),c.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[b(x.admin.uploadPdf,t),c.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:y=>{var z;const w=(z=y.currentTarget.files)==null?void 0:z[0];w!==void 0&&r(w)}})]}),a&&c.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.clear,t)})]})}function QT({username:e,company:n,role:t,lang:a,onReset:r,onCompany:i}){const[u,f]=G.useState(""),[m,y]=G.useState(n);return c.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&c.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:b(x.admin.roleAdmin,a)}),c.jsx("input",{"data-admin-user-company":e,value:m,placeholder:b(x.admin.userNewCompany,a),onChange:w=>y(w.currentTarget.value),onBlur:()=>i(e,m),style:{flex:"1 1 160px",minWidth:160}}),c.jsx("input",{type:"password","data-admin-user-password":e,value:u,placeholder:b(x.admin.newPassword,a),onChange:w=>f(w.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-user-reset":e,disabled:u==="",onClick:()=>{r(e,u),f("")},style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.resetPassword,a)})]})}function ZT({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:u}){const[f,m]=G.useState(""),[y,w]=G.useState(null),z=y??t,p=y!==null&&y!==t;return c.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[c.jsx("strong",{style:{fontSize:12},children:b(e.title,n)}),c.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[c.jsx("span",{style:{flex:"none"},children:b(x.admin.videoUrl,n)}),c.jsx("input",{"data-admin-lesson-url":e.unitId,value:f,onChange:S=>m(S.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{f!==""&&(a(f),m(""))},style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.saveUrl,n)}),c.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[b(x.admin.upload,n),c.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:S=>{var j;const D=(j=S.currentTarget.files)==null?void 0:j[0];D!==void 0&&r(D)}})]})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[b(x.admin.scriptOverride,n),c.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:b(x.admin.overrideHint,n)}),c.jsx("textarea",{"data-admin-override":e.unitId,value:z,rows:3,onChange:S=>w(S.currentTarget.value),style:{fontSize:12}})]}),c.jsxs("div",{style:{display:"flex",gap:6},children:[c.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!p,onClick:()=>{i(z),w(null)},style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.saveOverride,n)}),t!==""&&c.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{u(),w(null)},style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.clear,n)})]})]})}const XT="modulepreload",FT=function(e,n){return new URL(e,n).href},np={},JT=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const u=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),m=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));r=Promise.allSettled(t.map(y=>{if(y=FT(y,a),y in np)return;np[y]=!0;const w=y.endsWith(".css"),z=w?'[rel="stylesheet"]':"";if(!!a)for(let D=u.length-1;D>=0;D--){const j=u[D];if(j.href===y&&(!w||j.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${y}"]${z}`))return;const S=document.createElement("link");if(S.rel=w?"stylesheet":XT,w||(S.as="script"),S.crossOrigin="",S.href=y,m&&S.setAttribute("nonce",m),document.head.appendChild(S),w)return new Promise((D,j)=>{S.addEventListener("load",D),S.addEventListener("error",()=>j(new Error(`Unable to preload CSS for ${y}`)))})}))}function i(u){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=u,window.dispatchEvent(f),!f.defaultPrevented)throw u}return r.then(u=>{for(const f of u||[])f.status==="rejected"&&i(f.reason);return n().catch(i)})},WT=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),ez=async e=>(await JT(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(e);function nz(e=WT,n=ez){let t=null,a=!1,r=!1,i=0,u=0;const f=new Map,m=S=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${S}); falling back to main-thread computation. The UI may stall on large projections.`))},y=S=>{a=!0,m(S)},w=()=>{if(a)return null;if(t!==null)return t;try{const S=e();return S.onmessage=D=>{const j=D.data;if(typeof(j==null?void 0:j.id)!="number")return;const V=f.get(j.id);V&&(f.delete(j.id),j.ok&&j.result!==void 0?V.resolve(j.result):V.reject(new Error(j.error??"engine.worker: unknown failure")))},S.onerror=D=>{y(typeof D=="object"&&D!==null&&"message"in D?String(D.message):"onerror");const j=[...f.values()];f.clear(),t=null;for(const V of j)V.reject(new Error("engine.worker: worker terminated during computation"))},t=S,S}catch(S){return y(S instanceof Error?S.message:String(S)),null}};return{computeProjection:S=>{const D=++i,V=(async()=>{const C=w();return C!==null?new Promise((_,N)=>{f.set(D,{resolve:_,reject:N}),C.postMessage({id:D,inputs:S})}):n(S)})();return Object.defineProperty(V,"requestId",{value:D,enumerable:!1}),V},terminateWorker(){const S=t;t=null;const D=[...f.values()];f.clear();for(const j of D)j.reject(new Error("engine.worker: client terminated"));try{S==null||S.terminate()}catch{}},get usingFallback(){return a},tryApply:S=>S<=u?!1:(u=S,!0)}}let xf=null;function tz(){return xf===null&&(xf=nz()),xf}const az=250;function rz(e){const n=e.delayMs??az;let t=null,a=0,r=0,i=!1;const u=()=>{t!==null&&(clearTimeout(t),t=null);const f=++a;r=f,Promise.resolve().then(()=>e.run(f)).then(m=>{!i&&r===f&&e.publish(m,f)},m=>{!i&&r===f&&e.fail(m,f)})};return{schedule(){i=!1,t!==null&&clearTimeout(t),t=setTimeout(u,n)},flush(){t!==null&&u()},cancel(){i=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const iz={result:null,loading:!1,error:null};function lz(e,n=tz()){let t=iz;const a=new Set;let r=null;const i=m=>{t=m;for(const y of a)y()},u=n,f=rz({delayMs:e,run:async()=>{const m=r;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const y=u.computeProjection(m);try{const w=await y;return u.tryApply(y.requestId)?w:null}catch(w){throw i({...t,loading:!1,error:sz(w)}),w}},publish:m=>{i(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{i({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){r=m,t.result===null&&i({...t,loading:!0}),f.schedule()},flush(){f.flush()},dispose(){f.cancel(),a.clear()}}}function sz(e){return e instanceof Error?e.message:String(e)}function f0(e){const n=G.useMemo(()=>lz(),[]);G.useEffect(()=>()=>n.dispose(),[n]);const t=G.useMemo(()=>JSON.stringify(e),[e]);G.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=G.useCallback(i=>n.subscribe(i),[n]),r=G.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function Qt({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:i,hint:u}){const f=[a?r:void 0,u!==void 0?`${String(e)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return c.jsxs(c.Fragment,{children:[c.jsx("button",{type:t,className:["touch-target",i].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":f===""?void 0:f,children:e}),u!==void 0&&c.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:u})]})}function uz({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:i,onSave:u,onSaveAs:f}){const[m,y]=G.useState(!1),[w,z]=G.useState(!1),[p,S]=G.useState(""),[D,j]=G.useState("minor"),[V,C]=G.useState(""),[_,N]=G.useState(!1),[M,Z]=G.useState(""),[J,X]=G.useState(""),F=((i==null?void 0:i.preparedByName)??"")==="",oe=()=>{S(n),j("minor"),C(""),Z((i==null?void 0:i.preparedByName)??""),X((i==null?void 0:i.preparedByTitle)??""),z(!0)},ue=()=>{if(F){Z((i==null?void 0:i.preparedByName)??""),X((i==null?void 0:i.preparedByTitle)??""),N(!0);return}u==null||u(),y(!0)},Ne=a?"2px 8px":"4px 10px",an=a?6:8;return c.jsxs(c.Fragment,{children:[c.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:an,flexWrap:"wrap",marginTop:a?0:12},children:[c.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:b(x.reporting.notFilled,e)}),c.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[b(x.version.label,e)," ",t??"—"]}),r!==void 0&&c.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[b(x.home.totalProgress,e)," ",r,"%"]}),c.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:an,flexWrap:"nowrap",flex:"none"},children:[c.jsx("button",{type:"button","data-save-button":!0,onClick:ue,style:{fontSize:12,padding:Ne},children:b(x.version.save,e)}),c.jsx("button",{type:"button","data-saveas-button":!0,onClick:oe,style:{fontSize:12,padding:Ne},children:b(x.version.saveAs,e)}),m&&c.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:b(x.version.saved,e)})]})]}),w&&c.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":b(x.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.planName,e),c.jsx("input",{"data-saveas-name":!0,value:p,onChange:Le=>S(Le.currentTarget.value),placeholder:b(x.version.planName,e),style:{marginTop:2}})]}),c.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[c.jsx("legend",{children:b(x.version.revisionKind,e)}),c.jsxs("label",{style:{marginRight:12},children:[c.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:D==="minor",onChange:()=>j("minor")})," ",b(x.version.minor,e)]}),c.jsxs("label",{children:[c.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:D==="major",onChange:()=>j("major")})," ",b(x.version.major,e)]})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.note,e),c.jsx("input",{"data-saveas-note":!0,value:V,onChange:Le=>C(Le.currentTarget.value),placeholder:b(x.version.notePlaceholder,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.reporting.preparedBy,e),c.jsx("input",{"data-saveas-person-name":!0,value:M,onChange:Le=>Z(Le.currentTarget.value),placeholder:b(x.reporting.preparedBy,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.planInfo.personTitle,e),c.jsx("input",{"data-saveas-person-title":!0,value:J,onChange:Le=>X(Le.currentTarget.value),placeholder:b(x.planInfo.personTitle,e),style:{marginTop:2}})]}),c.jsxs("p",{style:{fontSize:12,margin:0},children:[b(x.version.nextVersion,e),":"," ",c.jsx("strong",{"data-saveas-preview":!0,children:kg(t,D)})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{f==null||f({name:p,kind:D,note:V,preparedByName:M,preparedByTitle:J}),z(!1)},style:{fontSize:12,padding:Ne},children:b(x.version.confirm,e)}),c.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>z(!1),style:{fontSize:12,padding:Ne},children:b(x.version.cancel,e)})]})]}),_&&c.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":b(x.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsx("strong",{style:{fontSize:13},children:b(x.saveinfo.heading,e)}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:b(x.saveinfo.hint,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.reporting.preparedBy,e),c.jsx("input",{"data-saveinfo-person-name":!0,value:M,onChange:Le=>Z(Le.currentTarget.value),placeholder:b(x.reporting.preparedBy,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.planInfo.personTitle,e),c.jsx("input",{"data-saveinfo-person-title":!0,value:J,onChange:Le=>X(Le.currentTarget.value),placeholder:b(x.planInfo.personTitle,e),style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{u==null||u({preparedByName:M,preparedByTitle:J}),N(!1),y(!0)},style:{fontSize:12,padding:Ne},children:b(x.version.confirm,e)}),c.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>N(!1),style:{fontSize:12,padding:Ne},children:b(x.version.cancel,e)})]})]})]})}const To=1,zo=3,Id="s1.11-opportunity-analysis",tp="s1.12-pricing-model",oz=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],Qg=["renewalRate"],Ki=["mainProduct","service","thirdParty"],Zg=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],cz=[...new Set(Zg.flatMap(e=>[...e.elementFields]))],fz=[...new Set(Zg.flatMap(e=>[...e.streamFields??[]]))];function dz(e){return e.startsWith("product.stream.")}function bu(e){return e!==null&&typeof e=="object"?e:{}}function Sf(e){return typeof e=="string"?e:void 0}function wf(e){const n=bu(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(zo,Math.max(To,n.streamCount)):To,a=bu(n.streamWhy),r={1:"",2:"",3:""};for(const f of["1","2","3"]){const m=Sf(a[f]);m!==void 0&&(r[f]=m)}const i=bu(n.elements),u={};for(const f of Ki){const m=bu(i[f]);u[f]={used:m.used!==!1,name:Sf(m.name),why:Sf(m.why)}}return{streamCount:t,streamWhy:r,elements:u}}function Xg(e,n){var a,r;const t=(r=(a=e==null?void 0:e.elements[n])==null?void 0:a.name)==null?void 0:r.trim();return t!==void 0&&t.length>0?t:void 0}function Gd(e,n,t){const a=Ki.filter(r=>n.elements[r].used);if(a.length===0)return!1;for(const r of fz){const i=`product.stream.${String(e)}.${r}`;if(t[i]===void 0)return!1}for(const r of a)for(const i of cz){const u=`product.stream.${String(e)}.element.${r}.${i}`;if(t[u]===void 0)return!1}return!0}function Fg(e){const[n,t]=G.useState(()=>wf(void 0)),[a,r]=G.useState(!0),i=G.useRef(Promise.resolve());G.useEffect(()=>{let f=!0;return r(!0),Pu(e).then(m=>{f&&(t(wf(m==null?void 0:m.bundling)),r(!1))}).catch(()=>{f&&r(!1)}),()=>{f=!1}},[e]);const u=G.useCallback(f=>{const m=wf(f);t(m),i.current=i.current.then(()=>u0(e,{bundling:m}))},[e]);return{bundling:n,loading:a,update:u}}const hz="@session";function d0({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return c.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const ap=e=>{let n;const t=new Set,a=(y,w)=>{const z=typeof y=="function"?y(n):y;if(!Object.is(z,n)){const p=n;n=w??(typeof z!="object"||z===null)?z:Object.assign({},n,z),t.forEach(S=>S(n,p))}},r=()=>n,f={setState:a,getState:r,getInitialState:()=>m,subscribe:y=>(t.add(y),()=>t.delete(y))},m=n=e(a,r,f);return f},mz=e=>e?ap(e):ap;function vz(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function pz(e){return vz(e.values,e.saved)}function yz(e){return mz()((t,a)=>({planId:e,values:{},saved:{},loading:!0,error:null,setValue(r,i){const u={...a().values,[r]:i};t({values:u})},reset(r){const{values:i,saved:u}=a();if(!(r in i))return;const f={...i};r in u?f[r]=u[r]:delete f[r],t({values:f})},async load(){try{const r=await Ke.plans.get(e),i={...(r==null?void 0:r.values)??{}};t({values:i,saved:{...i},loading:!1,error:null})}catch(r){t({loading:!1,error:r instanceof Error?r.message:String(r)})}},async save(){const{planId:r,values:i}=a();try{const m={...await Ke.plans.get(r)??Ug(r),values:{...i},updatedAt:Nr()};await Ke.plans.put(m),t({saved:{...i},error:null})}catch(u){throw t({error:u instanceof Error?u.message:String(u)}),u}}}))}function gz(e){const n=G.useMemo(()=>yz(e),[e]);G.useEffect(()=>{n.getState().load()},[n]);const t=G.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,dirty:pz(t),loading:t.loading,error:t.error}}function bz({id:e,min:n,max:t,step:a,value:r,onChange:i,minLabel:u,maxLabel:f,disabled:m=!1}){return c.jsxs("div",{className:"slider-row",children:[c.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:m,onChange:y=>i(Number(y.currentTarget.value)),"aria-valuetext":String(r)}),c.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[u,c.jsx("span",{className:"slider-bounds-sep",children:" → "}),f]})]})}function xz(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return Sz(a/100);default:return 1}}function Sz(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function Jg({label:e,children:n,tone:t="neutral"}){return c.jsxs("details",{className:["tooltip",t==="warn"?"tooltip-warn":""].filter(Boolean).join(" "),children:[c.jsx("summary",{className:"tooltip-trigger",children:e}),c.jsx("div",{className:"tooltip-body",children:n})]})}const wz=[1,3,6,12,24];function Wg(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function Ez(e,n){return Wg(e)?`${n}-input-term1`:`${n}-input`}function Tz({driver:e,value:n,lang:t,violations:a,onChange:r,onReset:i,dense:u=!1}){const f=G.useId(),m=Ez(e,f),y=`${f}-why`,w=`${f}-hint`,z=`${f}-error`,p=a.filter(C=>C.level==="error"),S=a.filter(C=>C.level==="warning"),[D,j]=e.validRange??[void 0,void 0],V=D!==void 0&&j!==void 0&&typeof n=="number";return c.jsxs("div",{"data-driver-id":e.id,className:["field",u?"field-dense":"",e.leverage==="high"?"field-high-leverage":"",p.length>0?"field-error":""].filter(Boolean).join(" "),children:[c.jsxs("div",{className:"field-head",children:[c.jsx("label",{className:"field-label",htmlFor:m,children:b(e.label,t)}),e.leverage==="high"&&c.jsx("span",{className:"leverage-tag",title:b(x.form.leverageHint,t),children:b(x.form.leverage,t)})]}),c.jsx("p",{className:"field-question",children:b(e.question,t)}),e.why!==void 0&&c.jsx(Jg,{label:b(x.form.why,t),children:c.jsx("p",{id:y,children:b(e.why,t)})}),c.jsx(zz,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:r,describedBy:[D!==void 0?w:"",p.length>0?z:""].filter(Boolean).join(" ")}),V&&c.jsx(bz,{id:`${f}-slider`,min:D,max:j,step:xz(e.unit,D,j),value:typeof n=="number"?n:D,onChange:r,minLabel:Yt(D,e,t),maxLabel:Yt(j,e,t)}),D!==void 0&&j!==void 0&&c.jsxs("p",{id:w,className:"hint",children:[b(x.form.range,t),": ",Yt(D,e,t)," –"," ",Yt(j,e,t)]}),e.benchmarks!==void 0&&e.benchmarks.length>0&&c.jsx("ul",{className:"benchmarks",children:e.benchmarks.map((C,_)=>{const N=C.asOf==="unverified";return c.jsxs("li",{className:N?"benchmark-unverified":"",children:[c.jsx("span",{className:"benchmark-segment",children:C.segment})," ",c.jsxs("span",{className:"benchmark-range",children:[Yt(C.range[0],e,t)," – ",Yt(C.range[1],e,t)]})," ",N&&c.jsx("span",{className:"unverified-tag",children:b(x.form.unverified,t)})]},`${C.segment}-${String(_)}`)})}),c.jsxs("div",{id:z,className:"field-messages",role:"status","aria-live":"polite",children:[p.map(C=>c.jsx("p",{className:"msg-error",children:b(C.message,t)},C.ruleId)),S.map(C=>c.jsx("p",{className:"msg-warning",children:b(C.message,t)},C.ruleId))]}),c.jsx(Qt,{onClick:i,className:"field-reset",children:b(x.form.reset,t)})]})}function zz({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:u}){var f,m;if(Wg(e))return c.jsx(Cz,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:u});switch(e.unit){case"enum":return c.jsx("select",{id:n,value:String(a),"aria-describedby":u||void 0,onChange:y=>i(y.currentTarget.value),children:(e.enumValues??[]).map(y=>c.jsx("option",{value:y,children:y},y))});case"boolean":return c.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":u||void 0,onChange:y=>i(y.currentTarget.checked)});case"text":return c.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":u||void 0,onChange:y=>i(y.currentTarget.value)});default:return c.jsx("input",{id:n,type:"number",inputMode:"decimal",value:typeof a=="number"?a:"",min:(f=e.validRange)==null?void 0:f[0],max:(m=e.validRange)==null?void 0:m[1],step:e.unit==="percent"||e.unit==="ratio"?.01:1,"aria-describedby":u||void 0,onChange:y=>i(y.currentTarget.valueAsNumber)})}}function Cz({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:u}){const[f,m]=e.validRange??[1,60],y=typeof a=="number"?a:Number(a),w=Number.isFinite(y)?y:f,z=wz.filter(_=>_>=f&&_<=m),p=z.includes(w),S=`${t}-term`,D=`${t}-term-other`,[j,V]=G.useState(!1),C=j||!p;return c.jsxs("div",{className:"term-control",children:[c.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":b(e.label,r),children:z.map((_,N)=>c.jsxs("label",{className:"term-choice",htmlFor:N===0?n:`${t}-term${_}`,children:[c.jsx("input",{id:N===0?n:`${t}-term${_}`,type:"radio",name:S,value:_,checked:!C&&w===_,onChange:()=>{V(!1),i(_)}}),c.jsx("span",{className:"term-choice-text",children:_})]},_))}),c.jsxs("div",{className:"term-escape",children:[c.jsxs("label",{className:"term-escape-label",htmlFor:D,children:[c.jsx("input",{id:D,type:"radio",name:S,checked:C,onChange:()=>V(!0)}),c.jsx("span",{children:b(x.form.other,r)})]}),c.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",min:f,max:m,step:1,value:C?w:"",disabled:!C,"aria-label":`${b(x.form.other,r)} — ${b(x.form.range,r)} ${f}–${m}`,"aria-describedby":u||void 0,onChange:_=>i(_.currentTarget.valueAsNumber)}),c.jsx("span",{className:"hint","aria-hidden":"true",children:b(x.form.monthsSuffix,r)})]})]})}function Yt(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function bl(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const u=`${n}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(c.jsx("code",{className:"md-code",children:r.slice(1,-1)},u));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(c.jsx("strong",{children:r.slice(2,-2)},u));return}r!==""&&t.push(r)}),t}function rp(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function _z(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function Oz({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const i=n[a].trim();if(i===""){a+=1;continue}const u=/^(#{1,6})\s+(.*)$/.exec(i);if(u!==null){const y=Math.min(u[1].length+1,6),w=`h-${String(a)}`,z=bl(u[2],w);t.push(y===2?c.jsx("h3",{children:z},w):y===3?c.jsx("h4",{children:z},w):c.jsx("h5",{children:z},w)),a+=1;continue}if(i.startsWith("|")&&a+1<n.length&&_z(n[a+1].trim())){const y=rp(i);a+=2;const w=[];for(;a<n.length&&n[a].trim().startsWith("|");)w.push(rp(n[a].trim())),a+=1;const z=`t-${String(a)}`;t.push(c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsx("tr",{children:y.map((p,S)=>c.jsx("th",{scope:"col",children:bl(p,`${z}-h${String(S)}`)},`${z}-h${String(S)}`))})}),c.jsx("tbody",{children:w.map((p,S)=>c.jsx("tr",{children:p.map((D,j)=>c.jsx("td",{children:bl(D,`${z}-r${String(S)}c${String(j)}`)},`${z}-r${String(S)}c${String(j)}`))},`${z}-r${String(S)}`))})]})},z));continue}if(/^[-*]\s+/.test(i)){const y=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)y.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const w=`l-${String(a)}`;t.push(c.jsx("ul",{children:y.map((z,p)=>c.jsx("li",{children:bl(z,`${w}-${String(p)}`)},`${w}-${String(p)}`))},w));continue}const f=[i];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)f.push(n[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(c.jsx("p",{children:bl(f.join(" "),m)},m))}return c.jsx("div",{className:"prose",children:t})}function e2({lessons:e,progress:n,lang:t,onMark:a}){const[r,i]=G.useState(!1),[u,f]=G.useState({}),[m,y]=G.useState({});return G.useEffect(()=>{if(!r){f({}),y({});return}let w=!1;return(async()=>{const z={},p={};for(const S of e){const D=await qg(S.id);D!==void 0&&(z[S.id]=D);const j=await aa(S.id);j!==void 0&&(p[S.id]=j)}w||(f(z),y(p))})(),()=>{w=!0}},[r,e.map(w=>w.id).join("|")]),G.useEffect(()=>{if(!r)return;const w=z=>{z.key==="Escape"&&i(!1)};return document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)},[r]),e.length===0?null:c.jsxs("span",{className:"lesson-balloon",children:[c.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(w=>!w),children:b(x.teaching.button,t)}),r&&c.jsxs("div",{role:"dialog","aria-label":b(x.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[c.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":b(x.teaching.close,t),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:b(x.teaching.closeGlyph,t)}),e.map(w=>{const z=n[w.id]??"todo";return c.jsxs("section",{"data-lesson-id":w.id,children:[c.jsx("h3",{children:b(w.title,t)}),c.jsxs("p",{className:"hint",children:[w.runtimeMinutes," ",b(x.unit.runtime,t)," ·"," ",b(x.unit.outcome,t)]}),c.jsx("p",{children:b(w.learningOutcome,t)}),c.jsx(Oz,{source:u[w.id]??w.body}),c.jsxs("div",{className:"mark-row",children:[c.jsx(Qt,{onClick:()=>a(w.id,"read"),children:b(x.unit.markRead,t)}),c.jsx(Qt,{onClick:()=>a(w.id,"done"),children:b(x.unit.markDone,t)}),(z==="read"||z==="done")&&c.jsx("span",{className:"hint",children:b(z==="done"?x.unit.done:x.unit.read,t)})]})]},w.id)}),c.jsx("div",{className:"mark-row",children:(()=>{const w=e.map(z=>m[z.id]).find(z=>z!==void 0);return c.jsx("button",{type:"button","data-video-slot":!0,disabled:w===void 0,onClick:()=>{w!==void 0&&Yg(w)},children:b(x.teaching.videoSlot,t)})})()})]})]})}function Wa(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function Vd(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function Nz(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const i=Wa(r.id),u=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;u!==a&&(t.length>0&&n.push(t),t=[],a=u),t.push(r)}return t.length>0&&n.push(t),n}function jz(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function n2(e,n){if(e.length===0)return"";const t=e.map(m=>b(m.label,n));let a=t.reduce((m,y)=>jz(m,y),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const u=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));u>0&&(a=a.slice(0,u));const f=a.lastIndexOf(" ");return f>0&&(a=a.slice(0,f)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function t2({values:e,width:n=96,height:t=28}){const a=e.filter(z=>typeof z=="number"&&Number.isFinite(z));if(a.length===0)return null;const r=Math.min(...a),u=Math.max(...a)-r,f=z=>e.length<=1?n/2:2+z/(e.length-1)*(n-4),m=z=>u===0?t/2:t-3-(z-r)/u*(t-6),y=e.map((z,p)=>typeof z=="number"&&Number.isFinite(z)?`${f(p).toFixed(1)},${m(z).toFixed(1)}`:null).filter(z=>z!==null),w=e.findIndex(z=>typeof z=="number"&&Number.isFinite(z));return c.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:y.length>=2?c.jsx("polyline",{points:y.join(" "),fill:"none",stroke:"currentColor",strokeWidth:"1.5"}):c.jsx("circle",{cx:f(w),cy:m(a[0]),r:"2.5",fill:"currentColor"})})}function Dz({series:e,values:n,filled:t,lang:a,violations:r,onChange:i,teaching:u}){var j,V;const f=n2(e.drivers,a),m=Nz(e),y=e.drivers[0].question,w=(j=e.drivers.find(C=>C.why!==void 0))==null?void 0:j.why,z=(V=e.drivers.find(C=>{var _;return(((_=C.benchmarks)==null?void 0:_.length)??0)>0}))==null?void 0:V.benchmarks,p=e.drivers.some(C=>C.leverage==="high"),S=e.drivers.map(C=>{const _=t==null?void 0:t[C.id];return typeof _=="number"&&Number.isFinite(_)?_:void 0}),D=(u==null?void 0:u.lessonsFor(e.drivers.map(C=>C.id)))??[];return c.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[c.jsxs("div",{className:"field-head",children:[c.jsx("span",{className:"field-label",children:f}),p&&c.jsx("span",{className:"leverage-tag",title:b(x.form.leverageHint,a),children:b(x.form.leverage,a)}),D.length>0&&u!==void 0&&c.jsx(e2,{lessons:D,progress:u.progress,lang:a,onMark:u.onMark})]}),c.jsx("p",{className:"field-question",children:b(y,a)}),w!==void 0&&c.jsx(Jg,{label:b(x.form.why,a),children:c.jsx("p",{children:b(w,a)})}),c.jsx(t2,{values:S}),z!==void 0&&z.length>0&&c.jsx("ul",{className:"benchmarks",children:z.map((C,_)=>{const N=C.asOf==="unverified";return c.jsxs("li",{className:N?"benchmark-unverified":"",children:[c.jsx("span",{className:"benchmark-segment",children:C.segment})," ",c.jsxs("span",{className:"benchmark-range",children:[Yt(C.range[0],e.drivers[0],a)," –"," ",Yt(C.range[1],e.drivers[0],a)]})," ",N&&c.jsx("span",{className:"unverified-tag",children:b(x.form.unverified,a)})]},`${C.segment}-${String(_)}`)})}),c.jsx("div",{className:"series-cells",children:m.map((C,_)=>{const N=C[0],M=Wa(N.id),Z=(M==null?void 0:M.kind)==="quarter"?1:(M==null?void 0:M.n)??1;return c.jsxs("div",{className:"series-group",children:[c.jsx("span",{className:"series-year",children:b(x.summary.yearN,a).replace("{n}",String(Z))}),c.jsx("div",{className:"series-cells-row",children:C.map(J=>c.jsx(Rz,{driver:J,value:n[J.id]??Az(J),lang:a,violations:r.filter(X=>X.driverId===J.id),onChange:X=>i(J.id,X)},J.id))})]},`group-${String(_)}`)})})]})}function Az(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function Rz({driver:e,value:n,lang:t,violations:a,onChange:r}){const u=`${G.useId()}-error`,[f,m]=e.validRange??[void 0,void 0],y=a.filter(D=>D.level==="error"),w=a.filter(D=>D.level==="warning"),z=Wa(e.id),p=(z==null?void 0:z.kind)==="quarter"?b(x.form.quarterCol,t).replace("{n}",String(z.n)):void 0,S=f!==void 0&&m!==void 0?`${b(x.form.range,t)}: ${Yt(f,e,t)} – ${Yt(m,e,t)}`:void 0;return c.jsxs("div",{"data-driver-id":e.id,className:["series-cell",y.length>0?"field-error":""].filter(Boolean).join(" "),children:[p!==void 0&&c.jsx("span",{className:"series-sub","aria-hidden":"true",children:p}),c.jsx("input",{type:"number",inputMode:"decimal",value:typeof n=="number"?n:"","aria-label":b(e.label,t),"aria-describedby":y.length>0||w.length>0?u:void 0,title:S,min:f,max:m,step:e.unit==="percent"||e.unit==="ratio"?.01:1,onChange:D=>r(D.currentTarget.valueAsNumber)}),c.jsxs("div",{id:u,className:"field-messages",role:"status","aria-live":"polite",children:[y.map(D=>c.jsx("p",{className:"msg-error",children:b(D.message,t)},D.ruleId)),w.map(D=>c.jsx("p",{className:"msg-warning",children:b(D.message,t)},D.ruleId))]})]})}function pi({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i,onReset:u,teaching:f,dense:m=!1}){return e.length===0?null:c.jsx(c.Fragment,{children:e.map(y=>y.kind==="series"?c.jsx(Dz,{series:y.series,values:n,filled:t,lang:a,violations:r,onChange:i,onReset:u,teaching:f},y.series.base):c.jsxs("div",{className:"field-row",children:[c.jsx(Tz,{driver:y.driver,value:n[y.driver.id]??Mz(y.driver),lang:a,violations:r.filter(w=>w.driverId===y.driver.id),onChange:w=>i(y.driver.id,w),onReset:()=>u(y.driver.id),dense:m}),!m&&f!==void 0&&(()=>{const w=f.lessonsFor([y.driver.id]);return w.length>0?c.jsx(e2,{lessons:w,progress:f.progress,lang:a,onMark:f.onMark}):null})()]},y.driver.id))})}function Mz(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function $d(e,n){const t=new Map;for(const i of n){const u=Vd(i.id),f=t.get(u);f!==void 0?f.push(i):t.set(u,[i])}const a=[],r=new Set;for(const i of e){const u=Vd(i.id);if(r.has(u))continue;const f=t.get(u);f!==void 0&&f.length>=2&&Wa(i.id)!==void 0?(r.add(u),a.push({kind:"series",series:{base:u,drivers:[...f].sort((m,y)=>{const w=z=>{const p=Wa(z);return p===void 0?0:p.kind==="quarter"?p.n:1e3+p.n};return w(m.id)-w(y.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function Bz(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function Uz({drivers:e,values:n,lang:t,violations:a,onChange:r,onReset:i}){if(e.length===0)return null;const u="advanced-heading",f=e.map(m=>({kind:"single",driver:m}));return c.jsxs("details",{className:"advanced",children:[c.jsxs("summary",{id:u,className:"advanced-summary",children:[b(x.form.advanced,t),c.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),c.jsx("p",{className:"hint",children:b(x.form.advancedHint,t)}),c.jsx(pi,{rows:f,values:n,lang:t,violations:a,onChange:r,onReset:i,dense:!0})]})}function Hz(e){return`product.stream.${e}.name`}function Lz({planId:e,lang:n,values:t,onChange:a,bundlingState:r}){const i=Fg(e),{bundling:u,loading:f,update:m}=r??i,y=p=>{const S=Math.min(zo,Math.max(To,p));m({...u,streamCount:S})},w=(p,S)=>{const D=String(p);m({...u,streamWhy:{...u.streamWhy,[D]:S}})},z=(p,S)=>{m({...u,elements:{...u.elements,[p]:{...u.elements[p],...S}}})};return c.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":Id,"data-ready":f?"false":"true",children:[c.jsxs("section",{className:"bundling-streams",children:[c.jsx("h3",{children:b(x.bundling.streamCountLabel,n).replace("{n}",String(u.streamCount))}),c.jsxs("div",{className:"bundling-stepper",children:[c.jsx("button",{type:"button","data-stream-action":"add",disabled:u.streamCount>=zo,onClick:()=>y(u.streamCount+1),children:b(x.bundling.addStream,n)}),c.jsx("button",{type:"button","data-stream-action":"remove",disabled:u.streamCount<=To,onClick:()=>y(u.streamCount-1),children:b(x.bundling.removeStream,n)})]}),Array.from({length:u.streamCount},(p,S)=>S+1).map(p=>{const S=String(p),D=Hz(p),j=t[D];return c.jsxs("fieldset",{className:"bundling-stream","data-stream-slot":p,children:[c.jsx("legend",{children:b(x.bundling.streamTab,n).replace("{n}",String(p))}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:b(x.bundling.streamName,n)}),c.jsx("input",{type:"text","data-driver-id":D,"data-stream-field":"name",value:typeof j=="string"?j:"",placeholder:b(x.bundling.streamNamePlaceholder,n),onChange:V=>a(D,V.target.value)})]}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:b(x.bundling.streamWhy,n)}),c.jsx("textarea",{"data-stream-field":"why",value:u.streamWhy[S]??"",placeholder:b(x.bundling.streamWhyPlaceholder,n),onChange:V=>w(p,V.target.value)})]})]},p)})]}),c.jsxs("section",{className:"bundling-elements",children:[c.jsx("h3",{children:b(x.bundling.elementsTitle,n)}),c.jsx("p",{className:"hint",children:b(x.bundling.elementsHint,n)}),Ki.map(p=>{const S=u.elements[p],D=Xg(u,p)??b(x.bundling.elements[p],n);return c.jsxs("div",{className:"bundling-element","data-element-row":p,children:[c.jsxs("label",{className:"bundling-element-head",children:[c.jsx("input",{type:"checkbox","data-element-field":"used",checked:S.used,onChange:j=>z(p,{used:j.target.checked})}),c.jsx("span",{"data-element-label":!0,children:D})]}),S.used?c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:b(x.bundling.elementName,n)}),c.jsx("input",{type:"text","data-element-field":"name",value:S.name??"",placeholder:b(x.bundling.elementNamePlaceholder,n),onChange:j=>z(p,{name:j.target.value})})]}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:b(x.bundling.elementWhy,n)}),c.jsx("textarea",{"data-element-field":"why",value:S.why??"",placeholder:b(x.bundling.elementWhyPlaceholder,n),onChange:j=>z(p,{why:j.target.value})})]})]}):c.jsx("p",{className:"hint",children:b(x.bundling.elementSkipped,n)})]},p)})]})]})}function Yz({streams:e,active:n,lang:t,onSelect:a}){return c.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":b(x.bundling.streamTablistAria,t),children:e.map(r=>c.jsx("button",{type:"button",role:"tab","data-stream-tab":r.index,"aria-selected":r.index===n,disabled:r.locked===!0,title:r.locked===!0?b(x.bundling.streamLocked,t):void 0,onClick:()=>a(r.index),style:{opacity:r.locked===!0?.55:1},children:b(x.bundling.streamTab,t).replace("{n}",String(r.index))},r.index))})}const Qd=[1,2,3,4,5];function Zd(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function qz(e,n){const t=Wa(e.id),a=Wa(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function a2(e){var a;const n=new Map;for(const r of e){if(((a=Wa(r.id))==null?void 0:a.kind)!=="year")continue;const i=Vd(r.id),u=n.get(i);u!==void 0?u.push(r):n.set(i,[r])}const t=[];for(const[r,i]of n)i.length>=2&&t.push({base:r,drivers:[...i].sort(qz)});return t}function r2(e,n=Ss){const t=Qd.map(()=>{});for(const a of a2(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=Zd(e[r]);if(i===void 0)continue;let u=1;return Qd.map(f=>{if(f>=2){const m=Zd(e[`${a.base}.${String(f)}`]);m!==void 0&&(u*=1+m)}return i*u})}return t}function kz({values:e,lang:n,drivers:t=Ss}){const a=[],r=r2(e,t);r.some(i=>i!==void 0)&&a.push({label:b(x.trajectory.priceLine,n),points:r});for(const i of a2(t)){const u=Qd.map(f=>Zd(e[`${i.base}.${String(f)}`]));u.some(f=>f!==void 0)&&a.push({label:n2(i.drivers,n),points:u})}return c.jsxs("section",{className:"summary-card trajectory-card","aria-label":b(x.trajectory.title,n),children:[c.jsx("h2",{children:b(x.trajectory.title,n)}),a.length===0?c.jsx("p",{className:"hint",children:b(x.trajectory.empty,n)}):c.jsxs(c.Fragment,{children:[c.jsx("p",{className:"hint",children:b(x.trajectory.hint,n)}),c.jsx("ul",{className:"trajectory-lines",children:a.map((i,u)=>c.jsxs("li",{children:[c.jsx("span",{className:"trajectory-label",children:i.label}),c.jsx(t2,{values:i.points,width:140,height:32})]},`${i.label}-${String(u)}`))})]})]})}const ip={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Xd=260,Co=88,xu=6;function lp({kind:e,lines:n,lang:t}){const a=n.filter(r=>r.points.some(i=>i!==void 0));return c.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":b(x.bundling.chartAria,t),children:a.length===0?c.jsx("p",{className:"hint","data-chart-empty":!0,children:b(x.bundling.chartEmpty,t)}):c.jsxs(c.Fragment,{children:[c.jsx("svg",{viewBox:`0 0 ${Xd} ${Co}`,width:Xd,height:Co,role:"img",children:a.map(r=>c.jsx("polyline",{"data-chart-line":r.elementKey,fill:"none",stroke:ip[r.elementKey],strokeWidth:2,points:Kz(r.points)},r.elementKey))}),c.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:a.map(r=>c.jsxs("li",{"data-legend-item":r.elementKey,children:[c.jsx("span",{className:"chart-swatch",style:{background:ip[r.elementKey]},"aria-hidden":"true"}),r.label]},r.elementKey))})]})})}function Kz(e){const n=e.filter(u=>u!==void 0),t=Math.min(...n),r=Math.max(...n)-t||1,i=n.length>1?n.length-1:1;return n.map((u,f)=>{const m=xu+f*(Xd-xu*2)/i,y=Co-xu-(u-t)/r*(Co-xu*2);return`${m.toFixed(1)},${y.toFixed(1)}`}).join(" ")}const Pz=["price","priceChange.2"],Iz=["grossMargin.1"],Gz=["resellerDiscount","onlineCommission","storeCommission"],Vz=["contractTerm"],$z=[1,2,3,4,5];function Qz({lang:e,values:n,filled:t,violations:a,onChange:r,onReset:i,bundlingState:u,sessionDrivers:f}){const m=u.bundling,y=t??{},w=G.useMemo(()=>{const ze=[];for(let Ue=1;Ue<=zo;Ue+=1){const ee=Ue;ze.push({index:ee,complete:Gd(ee,m,y),locked:ee>m.streamCount})}return ze},[m,y]),[z,p]=G.useState(1),S=Math.min(z,m.streamCount),[D,j]=G.useState("mainProduct"),V=Ki.find(ze=>m.elements[ze].used)??"mainProduct",C=m.elements[D].used?D:V,_=G.useMemo(()=>new Map(f.map(ze=>[ze.id,ze])),[f]),N=`product.stream.${String(S)}.element.${C}.`,M=`product.stream.${String(S)}.`,Z=ze=>Xg(m,ze)??b(x.bundling.elements[ze],e),J=ze=>$d(ze.map(Ue=>_.get(`${N}${Ue}`)).filter(Ue=>Ue!==void 0),f),X=J(Pz),F=J(Iz),oe=J(Gz),ue=$d([`${N}${Vz[0]}`,`${M}${Qg[0]}`].map(ze=>_.get(ze)).filter(ze=>ze!==void 0),f),Ne=G.useMemo(()=>f.filter(ze=>ze.id.startsWith(N)),[f,N]),an={elementKey:C,label:Z(C),points:r2(y,Ne)},Le={elementKey:C,label:Z(C),points:$z.map(ze=>{const Ue=y[`${N}grossMargin.${String(ze)}`];return typeof Ue=="number"&&Number.isFinite(Ue)?Ue:void 0})};return c.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[c.jsx(Yz,{streams:w,active:S,lang:e,onSelect:p}),c.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":b(x.pricing.componentTablistAria,e),children:Ki.map(ze=>{const Ue=m.elements[ze].used;return c.jsx("button",{type:"button",role:"tab","data-component-tab":ze,"aria-selected":ze===C,disabled:!Ue,onClick:()=>j(ze),style:{opacity:Ue?1:.55},children:Z(ze)},ze)})}),c.jsxs("div",{"data-component-panel":!0,"data-component-key":C,role:"tabpanel",children:[c.jsxs("section",{"data-pricing-group":"price",children:[c.jsx("h4",{children:b(x.pricing.groupPrice,e)}),c.jsx(pi,{rows:X,values:n,filled:y,lang:e,violations:a,onChange:r,onReset:i}),c.jsx(lp,{kind:"price",lines:[an],lang:e})]}),c.jsxs("section",{"data-pricing-group":"margin",children:[c.jsx("h4",{children:b(x.pricing.groupMargin,e)}),c.jsx(pi,{rows:F,values:n,filled:y,lang:e,violations:a,onChange:r,onReset:i}),c.jsx(lp,{kind:"grossMargin",lines:[Le],lang:e})]}),c.jsxs("section",{"data-pricing-group":"channel",children:[c.jsx("h4",{children:b(x.pricing.groupChannel,e)}),c.jsx(pi,{rows:oe,values:n,filled:y,lang:e,violations:a,onChange:r,onReset:i})]}),c.jsxs("section",{"data-pricing-group":"model",children:[c.jsx("h4",{children:b(x.pricing.groupModel,e)}),c.jsx(pi,{rows:ue,values:n,filled:y,lang:e,violations:a,onChange:r,onReset:i}),c.jsx("p",{"data-shared-note":!0,className:"hint",children:b(x.pricing.sharedNote,e)})]})]})]})}function Zz(e){const n=[];for(let t=1;t<=e.streamCount;t+=1){for(const a of Ki)if(e.elements[a].used)for(const r of oz)n.push(`product.stream.${String(t)}.element.${a}.${r}`);for(const a of Qg)n.push(`product.stream.${String(t)}.${a}`)}return n}const _a=[1,2,3],Xz={1:x.sessions.s1,2:x.sessions.s2,3:x.sessions.s3};function Fz({current:e,lang:n,blocked:t,reached:a,onGo:r}){const i=t.has(e);return c.jsxs("nav",{className:"session-nav","aria-label":b(x.a11y.mainNav,n),children:[c.jsx("ol",{className:"session-list",children:_a.filter(u=>u<=a).map(u=>c.jsx("li",{children:c.jsxs("button",{type:"button",className:["session-pill",u===e?"session-pill-current":"",t.has(u)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>r(u),"aria-current":u===e?"step":void 0,children:[b(Xz[u],n),t.has(u)&&c.jsxs("span",{className:"session-flag",children:[" · ",b(x.nav.blocked,n)]})]})},u))}),c.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:i?b(x.nav.blocked,n):""})]})}function Jz({lang:e,isFirst:n,isLast:t,nextBlocked:a,nextBlockedReason:r,onPrevious:i,onNext:u}){const f="next-blocked-reason";return c.jsxs("div",{className:"session-step",children:[c.jsx(Qt,{onClick:i,disabled:n,children:b(x.nav.previous,e)}),c.jsx(Qt,{onClick:u,disabled:a,describedBy:a?f:void 0,children:b(t?x.nav.finish:x.nav.next,e)}),c.jsx("span",{id:f,className:"nav-status",role:"status","aria-live":"polite",children:a?r??"":""})]})}const sp=new Map;function Wz(e){const n=sp.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return sp.set(e.test,t),t}function e5(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let u;try{u=Wz(i)(n,t)}catch(f){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${f instanceof Error?f.message:String(f)}`,en:`Validation rule ${i.id} could not run: ${f instanceof Error?f.message:String(f)}`}});continue}u===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function n5(e,n,t){const a=[];for(const r of e)a.push(...e5(r,n[r],n,t.get(r)));return a}function Ef(e){return e.some(n=>n.level==="error")}const t5={1:"product",2:"gtm",3:"operation"},a5={zh:"回選單",en:"Back to menu"};function Su(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Tf(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function r5({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:i,lang:u="zh",onLangChange:f=()=>{},onLogout:m,planInfo:y,onSave:w,onSaveAs:z}){const[p,S]=G.useState(t),[D,j]=G.useState(t),[V,C]=G.useState(n),[_,N]=G.useState(!1),[M,Z]=G.useState(()=>{const ce=kd(t).length;return ce===0?0:Math.min(Math.max(a,0),ce-1)}),J=gz(e),X=Fg(e),F=G.useMemo(()=>{const ce=[];for(let Me=1;Me<=X.bundling.streamCount;Me+=1){const gn=Me;ce.push({index:gn,complete:Gd(gn,X.bundling,J.values),locked:gn>1&&!Gd(gn-1,X.bundling,J.values)})}return ce},[X.bundling,J.values]),oe=G.useMemo(()=>({...qE(),...J.values}),[J.values]),ue=G.useMemo(()=>kd(p),[p]),Ne=G.useMemo(()=>DE(p),[p]),{rowsFor:an,memberIds:Le,advanced:ze}=G.useMemo(()=>{const ce=new Map;for(const En of Ne)ce.set(En.id,En);const Me=new Set,gn=new Map;for(const En of ue){const tr=[];for(const fe of En.drivers){const ar=ce.get(fe);ar!==void 0&&(tr.some(Fi=>Fi.id===fe)||tr.push(ar))}const Es=$d(tr,Ne);gn.set(En.id,Es);for(const fe of Es){const ar=fe.kind==="series"?fe.series.drivers:[fe.driver];for(const Fi of ar)Me.add(Fi.id)}}return{rowsFor:gn,memberIds:[...Me],advanced:Bz(p,Ne,new Set([...Me,...Ne.filter(En=>dz(En.id)).map(En=>En.id)]))}},[ue,Ne,p]),Ue=G.useMemo(()=>Zz(X.bundling),[X.bundling]),ee=G.useMemo(()=>{const ce=new Map;for(const Me of Ne)ce.set(Me.id,Me.sanityRules);return ce},[Ne]),me=G.useMemo(()=>n5([...new Set([...Le,...ze.map(ce=>ce.id),...Ue])],oe,ee),[Le,ze,Ue,oe,ee]),ge=G.useMemo(()=>Ef(me)?new Set([p]):new Set,[me,p]),Ce=G.useMemo(()=>({values:oe}),[oe]),Q=f0(Ce),ie=G.useRef(p);G.useEffect(()=>{ie.current!==p&&(ie.current=p,Z(0))},[p]);const be=ue[M],Ye=(be!==void 0?an.get(be.id):void 0)??[],cn=(()=>{const ce=be!==void 0?V[be.id]??"todo":"todo";return ce in up?ce:"todo"})(),{dirty:Ze,save:kn}=J;G.useEffect(()=>{Ze&&kn()},[Ze,kn]);const W=G.useCallback(ce=>{C(Me=>{const gn={...Me,...ce};return u0(e,{tutorialProgress:gn}),gn})},[e]),we=G.useCallback((ce,Me)=>W({[ce]:Me}),[W]),un=G.useMemo(()=>({lessonsFor(ce){const Me=new Set;for(const gn of ce)for(const En of DT(gn))Me.add(En);return ws.filter(gn=>Me.has(gn.id))},progress:V,onMark:we}),[V,we]),ne=G.useCallback(ce=>{N(!1),S(ce),j(Me=>ce>Me?ce:Me),W({[hz]:String(ce)})},[W]),rn=G.useCallback(()=>{if(Ef(me))return;if(M<ue.length-1){Z(Me=>Me+1);return}const ce=_a[_a.indexOf(p)+1];ce===void 0?N(!0):ne(ce)},[me,M,ue.length,p,ne]),nt=G.useCallback(()=>{if(M>0){Z(Me=>Me-1);return}const ce=_a[_a.indexOf(p)-1];ce!==void 0&&ne(ce)},[M,p,ne]);return c.jsxs("div",{className:"shell",children:[c.jsxs("header",{className:"shell-header",children:[c.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[c.jsx("span",{className:"shell-brand",children:b(x.brand,u)}),c.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:b(x.home.designedBy,u)})]}),c.jsx("span",{className:"header-spacer"}),r!==void 0&&c.jsx(Qt,{onClick:r,children:b(a5,u)}),y!==void 0&&c.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:c.jsx(uz,{lang:u,name:y.name,version:y.version,compact:!0,completion:{preparedByName:y.preparedByName,preparedByTitle:y.preparedByTitle},onSave:w,onSaveAs:z})}),c.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[b(x.language,u),c.jsxs("select",{id:"wizard-lang",value:u,onChange:ce=>f(ce.currentTarget.value),children:[c.jsx("option",{value:"zh",children:"中文"}),c.jsx("option",{value:"en",children:"English"})]})]}),c.jsx("button",{type:"button","data-wizard-logout":!0,onClick:m,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:b(x.home.logout,u)})]}),c.jsx(Fz,{current:p,lang:u,blocked:ge,reached:D,onGo:ne}),c.jsx(YT,{activeSectionId:t5[p],currentSession:p,progress:V,values:J.values,streams:F,lang:u,onJump:i??(()=>{})}),c.jsxs("main",{className:"shell-main wizard-main",children:[_?c.jsx(l5,{lang:u,projection:Q,onRestart:()=>ne(1)}):c.jsxs("div",{className:"wizard-form",children:[be!==void 0&&c.jsxs("div",{className:"unit-slim","data-unit-id":be.id,children:[c.jsx("h2",{children:b(be.title,u)}),c.jsxs("p",{className:"hint",children:[be.runtimeMinutes," ",b(x.unit.runtime,u)," ·"," ",b(up[cn],u)]})]}),c.jsxs(d0,{className:"wizard-card",children:[(be==null?void 0:be.id)===tp?c.jsx(Qz,{planId:e,lang:u,values:oe,filled:J.values,violations:me,onChange:(ce,Me)=>J.setValue(ce,Me),onReset:ce=>J.reset(ce),bundlingState:X,sessionDrivers:Ne}):(be==null?void 0:be.id)===Id?c.jsx(Lz,{planId:e,lang:u,values:oe,onChange:(ce,Me)=>J.setValue(ce,Me),bundlingState:X}):c.jsx(pi,{rows:Ye,values:oe,filled:J.values,lang:u,violations:me,teaching:un,onChange:(ce,Me)=>J.setValue(ce,Me),onReset:ce=>J.reset(ce)}),Ye.length===0&&(be==null?void 0:be.id)!==Id&&(be==null?void 0:be.id)!==tp&&c.jsx("p",{className:"hint",children:b(x.form.noUnitDrivers,u)})]}),c.jsx(Uz,{drivers:ze,values:oe,lang:u,violations:me,onChange:(ce,Me)=>J.setValue(ce,Me),onReset:ce=>J.reset(ce)}),c.jsx(Jz,{lang:u,isFirst:p===_a[0]&&M===0,isLast:p===_a[_a.length-1]&&M===ue.length-1,nextBlocked:Ef(me),nextBlockedReason:b(x.nav.blocked,u),onPrevious:nt,onNext:rn})]}),c.jsxs("aside",{className:"wizard-summary","aria-label":b(x.a11y.summaryRegion,u),children:[c.jsx(_o,{lang:u,projection:Q}),c.jsx(kz,{values:J.values,lang:u})]})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:b(x.localFirst,u)})})]})}const up={todo:x.unit.todo,read:x.unit.read,done:x.unit.done};function _o({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return c.jsxs(d0,{className:"summary-card",children:[c.jsx("h2",{children:b(x.summary.title,e)}),r!==null&&c.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[b(x.summary.error,e),": ",r]}),r===null&&t===null&&a&&c.jsx("p",{role:"status","aria-live":"polite",children:b(x.summary.computing,e)}),r===null&&t===null&&!a&&c.jsx("p",{role:"status","aria-live":"polite",children:b(x.summary.waiting,e)}),t!==null&&c.jsx(i5,{lang:e,result:t})]})}function i5({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:b(x.summary.revenue,e),value:Su(n.annual.revenue[0]??0,e)},{label:b(x.summary.grossProfit,e),value:Su(n.annual.grossProfit[0]??0,e)},{label:b(x.summary.ebitda,e),value:Su(n.annual.ebitda[0]??0,e)},{label:b(x.summary.cashTrough,e),value:Su(t,e)},{label:b(x.summary.runway,e),value:a>0?b(x.summary.months,e).replace("{n}",String(a)):b(x.summary.never,e)}];return c.jsx("dl",{className:"summary-rows",children:r.map(i=>c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:i.label}),c.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function l5({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return c.jsxs(d0,{labelledBy:a,className:"wizard-card finish-card",children:[c.jsx("h2",{id:a,children:b(x.finish.title,e)}),c.jsx("p",{children:b(x.finish.lede,e)}),r!==null&&c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:b(x.summary.year,e)}),c.jsx("th",{scope:"col",children:b(x.summary.revenue,e)}),c.jsx("th",{scope:"col",children:b(x.summary.grossProfit,e)}),c.jsx("th",{scope:"col",children:b(x.summary.ebitda,e)})]})}),c.jsx("tbody",{children:r.annual.revenue.map((i,u)=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.summary.yearN,e).replace("{n}",String(u+1))}),c.jsx("td",{className:"tabular",children:Tf(r.annual.revenue[u]??0,e)}),c.jsx("td",{className:"tabular",children:Tf(r.annual.grossProfit[u]??0,e)}),c.jsx("td",{className:"tabular",children:Tf(r.annual.ebitda[u]??0,e)})]},u))})]})}),c.jsx("h3",{children:b(x.finish.nextSteps,e)}),c.jsxs("ul",{children:[c.jsx("li",{children:b(x.finish.step1,e)}),c.jsx("li",{children:b(x.finish.step2,e)}),c.jsx("li",{children:b(x.finish.step3,e)})]}),c.jsx(Qt,{disabled:!0,hint:b(x.finish.exportPlaceholder,e),children:b(x.finish.exportPlaceholder,e)}),c.jsx(Qt,{onClick:t,children:b(x.finish.restart,e)})]})}function ai(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function wr(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function s5({values:e,lang:n,onBack:t,onLogout:a}){const r=f0({values:e}),i=r.result;return c.jsxs("div",{className:"shell",children:[c.jsxs("main",{className:"shell-main",children:[c.jsxs("header",{className:"shell-header",children:[c.jsx("h1",{style:{margin:0},children:b(x.tools.simulation,n)}),c.jsx("span",{className:"header-spacer"}),c.jsx(Qt,{onClick:t,children:b(x.home.backToMenu,n)}),a&&c.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:b(x.home.logout,n)})]}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:b(x.simulation.hint,n)}),c.jsx(_o,{lang:n,projection:r}),r.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[b(x.summary.error,n),": ",r.error]}),c.jsx("h2",{style:{marginTop:20},children:b(x.simulation.tableHeading,n)}),i!==null&&c.jsx(i2,{lang:n,result:i}),i===null&&c.jsx("p",{role:"status","aria-live":"polite",children:r.loading?b(x.summary.computing,n):b(x.summary.waiting,n)}),c.jsx("h2",{style:{marginTop:20},children:b(x.simulation.curves,n)}),i!==null&&c.jsx(l2,{lang:n,result:i})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:b(x.home.footer,n)})})]})}function i2({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return c.jsxs("div",{className:"wide-scroll",children:[c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:b(x.summary.year,e)}),c.jsx("th",{scope:"col",children:b(x.summary.revenue,e)}),c.jsx("th",{scope:"col",children:b(x.summary.grossProfit,e)}),c.jsx("th",{scope:"col",children:b(x.summary.ebitda,e)}),c.jsx("th",{scope:"col",children:b(x.simulation.cumCash,e)})]})}),c.jsx("tbody",{children:n.annual.revenue.map((a,r)=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.summary.yearN,e).replace("{n}",String(r+1))}),c.jsx("td",{className:"tabular",children:wr(n.annual.revenue[r]??0,e)}),c.jsx("td",{className:"tabular",children:wr(n.annual.grossProfit[r]??0,e)}),c.jsx("td",{className:"tabular",children:wr(n.annual.ebitda[r]??0,e)}),c.jsx("td",{className:"tabular",children:wr(t(r),e)})]},r))})]}),c.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[b(x.summary.cashTrough,e),"：",ai(Math.min(...n.annual.cumCashflow),e)]})]})}function l2({lang:e,result:n}){const t=[{label:b(x.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:b(x.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:b(x.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:b(x.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,i=8,u=t.flatMap(p=>p.points),f=Math.min(...u),y=Math.max(...u)-f||1,w=(p,S)=>i+p/Math.max(1,S-1)*(a-2*i),z=p=>r-i-(p-f)/y*(r-2*i);return c.jsxs("div",{"data-curve-chart":!0,children:[c.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(p=>c.jsx("polyline",{points:p.points.map((S,D)=>`${w(D,p.points.length)},${z(S)}`).join(" "),fill:"none",stroke:p.color,strokeWidth:2},p.label))}),c.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(p=>c.jsx("span",{style:{color:p.color},children:p.label},p.label))})]})}const wu=["l1","l2","l3"];function u5({plan:e,lang:n,onBack:t,section:a,onLogout:r}){const i=c0(o0,{progress:e.tutorialProgress,values:e.values}),u=f0({values:e.values}),f=Ss.filter(p=>e.values[p.id]!==void 0),m=u.result,y=a===void 0,w=b(a===void 0?x.tools.reporting:x.reports[a],n),z=c.jsx("p",{role:"status","aria-live":"polite",children:u.loading?b(x.summary.computing,n):b(x.summary.waiting,n)});return c.jsxs("div",{className:"shell",children:[c.jsxs("main",{className:"shell-main",children:[c.jsxs("header",{className:"shell-header",children:[c.jsx("h1",{style:{margin:0},children:w}),c.jsx("span",{className:"header-spacer"}),c.jsx(Qt,{onClick:t,children:b(x.home.backToMenu,n)}),r&&c.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:b(x.home.logout,n)})]}),y&&c.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[c.jsx("h2",{children:b(x.reporting.infoHeading,n)}),c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reporting.planName,n)}),c.jsx("dd",{children:e.name!==""?e.name:b(x.reporting.notFilled,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reporting.company,n)}),c.jsx("dd",{children:e.company?e.company:b(x.reporting.notFilled,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reporting.preparedBy,n)}),c.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:b(x.reporting.notFilled,n)})]}),e.version!==void 0&&c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.version.label,n)}),c.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&c.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[c.jsx(_o,{lang:n,projection:u}),u.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[b(x.summary.error,n),": ",u.error]})]}),(y||a==="kpi")&&c.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[c.jsx("h2",{children:b(x.reporting.progressHeading,n)}),c.jsxs("p",{children:[b(x.home.totalProgress,n)," ",c.jsxs("strong",{children:[i.overallDone," / ",i.overallTotal]}),"（",i.overallPct,"%）"]})]}),y&&c.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[c.jsx("h2",{children:b(x.reporting.figuresHeading,n)}),c.jsx(_o,{lang:n,projection:u}),u.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[b(x.summary.error,n),": ",u.error]})]}),a==="projection"&&c.jsxs(c.Fragment,{children:[c.jsx("h2",{style:{marginTop:20},children:b(x.simulation.tableHeading,n)}),m!==null?c.jsx(i2,{lang:n,result:m}):z,c.jsx("h2",{style:{marginTop:20},children:b(x.simulation.curves,n)}),m!==null&&c.jsx(l2,{lang:n,result:m})]}),a==="investment"&&c.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:m===null?z:c.jsxs(c.Fragment,{children:[c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.irr,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.irr===null?"—":`${(m.metrics.irr*100).toFixed(1)}%`})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.payback,n)}),c.jsx("dd",{className:"tabular",children:b(x.summary.months,n).replace("{n}",wr(m.metrics.paybackMonths,n))})]})]}),c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col","aria-hidden":"true"}),wu.map(p=>c.jsx("th",{scope:"col",children:p.toUpperCase()},p))]})}),c.jsxs("tbody",{children:[c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.reportMetrics.npv,n)}),wu.map(p=>c.jsx("td",{className:"tabular",children:ai(m.metrics.npv[p],n)},p))]}),c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.reportMetrics.ev,n)}),wu.map(p=>c.jsx("td",{className:"tabular",children:ai(m.metrics.enterpriseValue[p],n)},p))]}),c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.reportMetrics.tvs,n)}),wu.map(p=>c.jsx("td",{className:"tabular",children:`${(m.metrics.terminalValueShare[p]*100).toFixed(1)}%`},p))]})]})]})}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:b(x.reportMetrics.tiersHint,n)})]})}),a==="customers"&&c.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:m===null?z:c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col","aria-hidden":"true"}),m.metrics.cac.map((p,S)=>c.jsx("th",{scope:"col",children:b(x.summary.yearN,n).replace("{n}",String(S+1))},S))]})}),c.jsx("tbody",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.reportMetrics.cac,n)}),m.metrics.cac.map((p,S)=>c.jsx("td",{className:"tabular",children:Number.isNaN(p)?"—":ai(p,n)},S))]})})]})}),c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.ltv,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.ltv===null?"—":ai(m.metrics.ltv,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.ltvToCac,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.ltvToCac===null?"—":m.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&c.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:m===null?z:c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.summary.runway,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.runwayMonths>0?b(x.summary.months,n).replace("{n}",wr(m.metrics.runwayMonths,n)):b(x.summary.never,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.peakFunding,n)}),c.jsx("dd",{className:"tabular",children:ai(m.metrics.peakFunding,n)})]})]})}),y&&c.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[c.jsx("h2",{children:b(x.reporting.driversHeading,n)}),f.length===0?c.jsx("p",{children:b(x.reporting.noDrivers,n)}):c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:b(x.form.driverLabel,n)}),c.jsx("th",{scope:"col",children:b(x.summary.year,n)})]})}),c.jsx("tbody",{children:f.map(p=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(p.label,n)}),c.jsx("td",{className:"tabular",children:o5(e.values[p.id],n)})]},p.id))})]})})]})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:b(x.home.footer,n)})})]})}function o5(e,n){return typeof e=="number"?wr(e,n):String(e)}function c5(){const[e,n]=G.useState(null),[t,a]=G.useState(null),[r,i]=G.useState(null),[u,f]=G.useState(null),[m,y]=G.useState(void 0),w=()=>{(async()=>{const Q=await aa(Ku);(Q==null?void 0:Q.blob)!==void 0&&typeof URL.createObjectURL=="function"?y(URL.createObjectURL(Q.blob)):y(void 0)})()},[z,p]=G.useState(void 0),[S,D]=G.useState([]),[j,V]=G.useState(!1),[C,_]=G.useState(()=>$E()),N=Q=>{_(Q),Fv(Q),r!==null&&PE(r,Q)},M="bp-session-v1",Z=Q=>(async()=>{try{i(Q),V(!1);const ie=await Cl(Q),be=(ie==null?void 0:ie.role)==="admin";f(be?"admin":"user"),p(ie==null?void 0:ie.company),(ie==null?void 0:ie.lang)!==void 0&&ie.lang!==C&&(_(ie.lang),Fv(ie.lang)),await YE();const cn=(await Da()).filter(Ze=>Ze.savedAt!==void 0&&(!Ze.owner||Ze.owner===Q))[0]??await gf(b(x.brand,(ie==null?void 0:ie.lang)??C),Q,(ie==null?void 0:ie.company)!==void 0?ie.company:void 0);n(cn),D(await Da()),Le(),w(),oe(be?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(M,JSON.stringify({username:Q}))}catch(ie){a(ie instanceof Error?ie.message:String(ie))}})(),J=G.useRef(!1);G.useEffect(()=>{J.current||(J.current=!0,(async()=>{const Q=localStorage.getItem(M);if(Q===null)return;let ie="";try{ie=JSON.parse(Q).username??""}catch{localStorage.removeItem(M);return}if(ie===""){localStorage.removeItem(M);return}if(await Cl(ie)===void 0){localStorage.removeItem(M);return}await Z(ie)})())},[]);const X=()=>{localStorage.removeItem(M),i(null),f(null),oe({kind:"menu"})},[F,oe]=G.useState({kind:"menu"}),[ue,Ne]=G.useState({intro:!1,modules:{},handouts:{}}),an=async()=>{const Q=await aa(Hg)!==void 0,ie={};for(const Ye of us)ie[Ye.id]=await aa(Lg(Ye.id))!==void 0;const be={};for(const Ye of us)be[Ye.id]=await aa(Kl(Ye.id))!==void 0;return{intro:Q,modules:ie,handouts:be}},Le=()=>{an().then(Ne)},[ze,Ue]=G.useState(void 0),ee=()=>{wo("disclaimer").then(Ue)},me=Q=>{(async()=>{const ie=await aa(Q);ie!==void 0&&Yg(ie)})()},ge=Q=>{(async()=>{const ie=await aa(Kl(Q));if((ie==null?void 0:ie.blob)!==void 0&&typeof URL.createObjectURL=="function"){const be=URL.createObjectURL(ie.blob),Ye=document.createElement("a");Ye.href=be,Ye.download=`${Q}.pdf`,document.body.appendChild(Ye),Ye.click(),Ye.remove(),URL.revokeObjectURL(be)}})()},Ce=()=>{Le(),ee(),w(),(async()=>{if(r!==null){const Q=await Cl(r);p(Q==null?void 0:Q.company)}})()};return G.useEffect(()=>{Le(),ee(),w()},[]),F.kind==="admin"?c.jsx(GT,{lang:C,onBack:()=>oe({kind:"menu"}),onChanged:Ce,onLogout:X}):r===null?c.jsx(VE,{lang:C,logoUrl:m,onSignedIn:Q=>{Z(Q)}}):t!==null?c.jsxs("div",{className:"shell",children:[c.jsx("main",{className:"shell-main",children:c.jsx("p",{className:"msg-error",role:"alert",children:t})}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:x.localFirst.zh})})]}):e===null?c.jsx("div",{className:"shell",children:c.jsx("main",{className:"shell-main",children:c.jsx("p",{role:"status","aria-live":"polite",children:x.summary.computing.zh})})}):F.kind==="wizard"?c.jsx(r5,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:F.target.session,initialUnit:F.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},onSave:Q=>{(async()=>{const ie=await u0(e.id,Q!==void 0?{preparedByName:Q.preparedByName,preparedByTitle:Q.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});ie!==void 0&&n(ie)})()},onSaveAs:Q=>{(async()=>{const ie=await UE(e,Q);D(await Da()),n(ie)})()},onExit:()=>{(async()=>{const Q=await Pu(e.id);Q!==void 0&&n(Q),oe({kind:"menu"})})()},onJump:Q=>{(async()=>{const ie=await Pu(e.id);ie!==void 0&&n(ie),oe({kind:"wizard",target:Q})})()},lang:C,onLangChange:N,onLogout:X},`${String(F.target.session)}:${String(F.target.unitIndex)}`):F.kind==="simulation"||F.kind==="reporting"?F.kind==="simulation"?c.jsx(s5,{values:e.values,lang:C,onBack:()=>oe({kind:"menu"}),onLogout:X}):c.jsx(u5,{plan:e,lang:C,section:F.section,onBack:()=>oe({kind:"menu"}),onLogout:X}):c.jsx(KT,{progress:e.tutorialProgress,values:e.values,lang:C,onLangChange:N,companyName:z,userName:r??"",planOpened:j,isAdmin:u==="admin",logoUrl:m,onOpenItem:Q=>oe({kind:"wizard",target:Q}),onOpenTool:Q=>oe({kind:Q}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:S.filter(Q=>Q.savedAt!==void 0&&(!Q.owner||Q.owner===r)).map(Q=>({id:Q.id,name:Q.name,version:Q.version,updatedAt:Q.updatedAt,versionFamilyId:Q.versionFamilyId,versionNote:Q.versionNote,preparedByName:Q.preparedByName})),onLogout:X,onSwitchPlan:Q=>{(async()=>{const ie=await Pu(Q);ie!==void 0&&(n(ie),V(!0))})()},onNewPlan:Q=>{(async()=>{const ie=r!==null?await Cl(r):void 0,be=await gf(Q.name,r??void 0,ie==null?void 0:ie.company,{version:Q.version.trim()!==""?Q.version.trim():"0.0",versionNote:Q.usage,preparedByName:Q.completedBy,saved:!0});D(await Da()),n(be),V(!0)})()},onDeletePlan:(Q,ie)=>(async()=>{if(!await Ig(r??"",ie))return!1;const Ye=(e==null?void 0:e.id)===Q;await HE(Q);const cn=await Da();if(D(cn),Ye){const kn=cn.filter(W=>W.savedAt!==void 0&&(!W.owner||W.owner===r))[0]??await gf(b(x.brand,C),r??void 0,z!==void 0&&z!==""?z:void 0);n(kn)}return!0})(),mediaHasVideo:ue,onPlayVideo:me,mediaHasHandout:ue.handouts,onOpenHandout:ge,onOpenAdmin:()=>oe({kind:"admin"}),onOpenReport:Q=>oe({kind:"reporting",section:Q}),disclaimer:ze})}typeof document<"u"&&m3(c3,document);const s2=document.getElementById("root");if(s2===null)throw new Error("main: #root is missing from index.html");o3.createRoot(s2).render(c.jsx(G.StrictMode,{children:c.jsx(c5,{})}));
