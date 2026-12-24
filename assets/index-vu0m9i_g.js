function Hp(o,u){for(var c=0;c<u.length;c++){const f=u[c];if(typeof f!="string"&&!Array.isArray(f)){for(const m in f)if(m!=="default"&&!(m in o)){const g=Object.getOwnPropertyDescriptor(f,m);g&&Object.defineProperty(o,m,g.get?g:{enumerable:!0,get:()=>f[m]})}}}return Object.freeze(Object.defineProperty(o,Symbol.toStringTag,{value:"Module"}))}(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))f(m);new MutationObserver(m=>{for(const g of m)if(g.type==="childList")for(const k of g.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&f(k)}).observe(document,{childList:!0,subtree:!0});function c(m){const g={};return m.integrity&&(g.integrity=m.integrity),m.referrerPolicy&&(g.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?g.credentials="include":m.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function f(m){if(m.ep)return;m.ep=!0;const g=c(m);fetch(m.href,g)}})();function qp(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Va={exports:{}},Tn={},Qa={exports:{}},X={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iu;function Vp(){if(iu)return X;iu=1;var o=Symbol.for("react.element"),u=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),g=Symbol.for("react.provider"),k=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),N=Symbol.for("react.suspense"),R=Symbol.for("react.memo"),B=Symbol.for("react.lazy"),_=Symbol.iterator;function U(x){return x===null||typeof x!="object"?null:(x=_&&x[_]||x["@@iterator"],typeof x=="function"?x:null)}var G={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},J=Object.assign,$={};function L(x,C,Y){this.props=x,this.context=C,this.refs=$,this.updater=Y||G}L.prototype.isReactComponent={},L.prototype.setState=function(x,C){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,C,"setState")},L.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function ie(){}ie.prototype=L.prototype;function ae(x,C,Y){this.props=x,this.context=C,this.refs=$,this.updater=Y||G}var ee=ae.prototype=new ie;ee.constructor=ae,J(ee,L.prototype),ee.isPureReactComponent=!0;var oe=Array.isArray,je=Object.prototype.hasOwnProperty,ve={current:null},Ie={key:!0,ref:!0,__self:!0,__source:!0};function He(x,C,Y){var Z,re={},ne=null,de=null;if(C!=null)for(Z in C.ref!==void 0&&(de=C.ref),C.key!==void 0&&(ne=""+C.key),C)je.call(C,Z)&&!Ie.hasOwnProperty(Z)&&(re[Z]=C[Z]);var ce=arguments.length-2;if(ce===1)re.children=Y;else if(1<ce){for(var he=Array(ce),et=0;et<ce;et++)he[et]=arguments[et+2];re.children=he}if(x&&x.defaultProps)for(Z in ce=x.defaultProps,ce)re[Z]===void 0&&(re[Z]=ce[Z]);return{$$typeof:o,type:x,key:ne,ref:de,props:re,_owner:ve.current}}function kt(x,C){return{$$typeof:o,type:x.type,key:C,ref:x.ref,props:x.props,_owner:x._owner}}function pt(x){return typeof x=="object"&&x!==null&&x.$$typeof===o}function se(x){var C={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(Y){return C[Y]})}var Je=/\/+/g;function Ue(x,C){return typeof x=="object"&&x!==null&&x.key!=null?se(""+x.key):C.toString(36)}function qe(x,C,Y,Z,re){var ne=typeof x;(ne==="undefined"||ne==="boolean")&&(x=null);var de=!1;if(x===null)de=!0;else switch(ne){case"string":case"number":de=!0;break;case"object":switch(x.$$typeof){case o:case u:de=!0}}if(de)return de=x,re=re(de),x=Z===""?"."+Ue(de,0):Z,oe(re)?(Y="",x!=null&&(Y=x.replace(Je,"$&/")+"/"),qe(re,C,Y,"",function(et){return et})):re!=null&&(pt(re)&&(re=kt(re,Y+(!re.key||de&&de.key===re.key?"":(""+re.key).replace(Je,"$&/")+"/")+x)),C.push(re)),1;if(de=0,Z=Z===""?".":Z+":",oe(x))for(var ce=0;ce<x.length;ce++){ne=x[ce];var he=Z+Ue(ne,ce);de+=qe(ne,C,Y,he,re)}else if(he=U(x),typeof he=="function")for(x=he.call(x),ce=0;!(ne=x.next()).done;)ne=ne.value,he=Z+Ue(ne,ce++),de+=qe(ne,C,Y,he,re);else if(ne==="object")throw C=String(x),Error("Objects are not valid as a React child (found: "+(C==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":C)+"). If you meant to render a collection of children, use an array instead.");return de}function it(x,C,Y){if(x==null)return x;var Z=[],re=0;return qe(x,Z,"","",function(ne){return C.call(Y,ne,re++)}),Z}function Ve(x){if(x._status===-1){var C=x._result;C=C(),C.then(function(Y){(x._status===0||x._status===-1)&&(x._status=1,x._result=Y)},function(Y){(x._status===0||x._status===-1)&&(x._status=2,x._result=Y)}),x._status===-1&&(x._status=0,x._result=C)}if(x._status===1)return x._result.default;throw x._result}var we={current:null},T={transition:null},Q={ReactCurrentDispatcher:we,ReactCurrentBatchConfig:T,ReactCurrentOwner:ve};function D(){throw Error("act(...) is not supported in production builds of React.")}return X.Children={map:it,forEach:function(x,C,Y){it(x,function(){C.apply(this,arguments)},Y)},count:function(x){var C=0;return it(x,function(){C++}),C},toArray:function(x){return it(x,function(C){return C})||[]},only:function(x){if(!pt(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},X.Component=L,X.Fragment=c,X.Profiler=m,X.PureComponent=ae,X.StrictMode=f,X.Suspense=N,X.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,X.act=D,X.cloneElement=function(x,C,Y){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var Z=J({},x.props),re=x.key,ne=x.ref,de=x._owner;if(C!=null){if(C.ref!==void 0&&(ne=C.ref,de=ve.current),C.key!==void 0&&(re=""+C.key),x.type&&x.type.defaultProps)var ce=x.type.defaultProps;for(he in C)je.call(C,he)&&!Ie.hasOwnProperty(he)&&(Z[he]=C[he]===void 0&&ce!==void 0?ce[he]:C[he])}var he=arguments.length-2;if(he===1)Z.children=Y;else if(1<he){ce=Array(he);for(var et=0;et<he;et++)ce[et]=arguments[et+2];Z.children=ce}return{$$typeof:o,type:x.type,key:re,ref:ne,props:Z,_owner:de}},X.createContext=function(x){return x={$$typeof:k,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:g,_context:x},x.Consumer=x},X.createElement=He,X.createFactory=function(x){var C=He.bind(null,x);return C.type=x,C},X.createRef=function(){return{current:null}},X.forwardRef=function(x){return{$$typeof:j,render:x}},X.isValidElement=pt,X.lazy=function(x){return{$$typeof:B,_payload:{_status:-1,_result:x},_init:Ve}},X.memo=function(x,C){return{$$typeof:R,type:x,compare:C===void 0?null:C}},X.startTransition=function(x){var C=T.transition;T.transition={};try{x()}finally{T.transition=C}},X.unstable_act=D,X.useCallback=function(x,C){return we.current.useCallback(x,C)},X.useContext=function(x){return we.current.useContext(x)},X.useDebugValue=function(){},X.useDeferredValue=function(x){return we.current.useDeferredValue(x)},X.useEffect=function(x,C){return we.current.useEffect(x,C)},X.useId=function(){return we.current.useId()},X.useImperativeHandle=function(x,C,Y){return we.current.useImperativeHandle(x,C,Y)},X.useInsertionEffect=function(x,C){return we.current.useInsertionEffect(x,C)},X.useLayoutEffect=function(x,C){return we.current.useLayoutEffect(x,C)},X.useMemo=function(x,C){return we.current.useMemo(x,C)},X.useReducer=function(x,C,Y){return we.current.useReducer(x,C,Y)},X.useRef=function(x){return we.current.useRef(x)},X.useState=function(x){return we.current.useState(x)},X.useSyncExternalStore=function(x,C,Y){return we.current.useSyncExternalStore(x,C,Y)},X.useTransition=function(){return we.current.useTransition()},X.version="18.3.1",X}var au;function lo(){return au||(au=1,Qa.exports=Vp()),Qa.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ou;function Qp(){if(ou)return Tn;ou=1;var o=lo(),u=Symbol.for("react.element"),c=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,m=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,g={key:!0,ref:!0,__self:!0,__source:!0};function k(j,N,R){var B,_={},U=null,G=null;R!==void 0&&(U=""+R),N.key!==void 0&&(U=""+N.key),N.ref!==void 0&&(G=N.ref);for(B in N)f.call(N,B)&&!g.hasOwnProperty(B)&&(_[B]=N[B]);if(j&&j.defaultProps)for(B in N=j.defaultProps,N)_[B]===void 0&&(_[B]=N[B]);return{$$typeof:u,type:j,key:U,ref:G,props:_,_owner:m.current}}return Tn.Fragment=c,Tn.jsx=k,Tn.jsxs=k,Tn}var su;function Kp(){return su||(su=1,Va.exports=Qp()),Va.exports}var i=Kp(),E=lo();const Gp=qp(E),Yp=Hp({__proto__:null,default:Gp},[E]);var Yl={},Ka={exports:{}},Ze={},Ga={exports:{}},Ya={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cu;function Xp(){return cu||(cu=1,(function(o){function u(T,Q){var D=T.length;T.push(Q);e:for(;0<D;){var x=D-1>>>1,C=T[x];if(0<m(C,Q))T[x]=Q,T[D]=C,D=x;else break e}}function c(T){return T.length===0?null:T[0]}function f(T){if(T.length===0)return null;var Q=T[0],D=T.pop();if(D!==Q){T[0]=D;e:for(var x=0,C=T.length,Y=C>>>1;x<Y;){var Z=2*(x+1)-1,re=T[Z],ne=Z+1,de=T[ne];if(0>m(re,D))ne<C&&0>m(de,re)?(T[x]=de,T[ne]=D,x=ne):(T[x]=re,T[Z]=D,x=Z);else if(ne<C&&0>m(de,D))T[x]=de,T[ne]=D,x=ne;else break e}}return Q}function m(T,Q){var D=T.sortIndex-Q.sortIndex;return D!==0?D:T.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var g=performance;o.unstable_now=function(){return g.now()}}else{var k=Date,j=k.now();o.unstable_now=function(){return k.now()-j}}var N=[],R=[],B=1,_=null,U=3,G=!1,J=!1,$=!1,L=typeof setTimeout=="function"?setTimeout:null,ie=typeof clearTimeout=="function"?clearTimeout:null,ae=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ee(T){for(var Q=c(R);Q!==null;){if(Q.callback===null)f(R);else if(Q.startTime<=T)f(R),Q.sortIndex=Q.expirationTime,u(N,Q);else break;Q=c(R)}}function oe(T){if($=!1,ee(T),!J)if(c(N)!==null)J=!0,Ve(je);else{var Q=c(R);Q!==null&&we(oe,Q.startTime-T)}}function je(T,Q){J=!1,$&&($=!1,ie(He),He=-1),G=!0;var D=U;try{for(ee(Q),_=c(N);_!==null&&(!(_.expirationTime>Q)||T&&!se());){var x=_.callback;if(typeof x=="function"){_.callback=null,U=_.priorityLevel;var C=x(_.expirationTime<=Q);Q=o.unstable_now(),typeof C=="function"?_.callback=C:_===c(N)&&f(N),ee(Q)}else f(N);_=c(N)}if(_!==null)var Y=!0;else{var Z=c(R);Z!==null&&we(oe,Z.startTime-Q),Y=!1}return Y}finally{_=null,U=D,G=!1}}var ve=!1,Ie=null,He=-1,kt=5,pt=-1;function se(){return!(o.unstable_now()-pt<kt)}function Je(){if(Ie!==null){var T=o.unstable_now();pt=T;var Q=!0;try{Q=Ie(!0,T)}finally{Q?Ue():(ve=!1,Ie=null)}}else ve=!1}var Ue;if(typeof ae=="function")Ue=function(){ae(Je)};else if(typeof MessageChannel<"u"){var qe=new MessageChannel,it=qe.port2;qe.port1.onmessage=Je,Ue=function(){it.postMessage(null)}}else Ue=function(){L(Je,0)};function Ve(T){Ie=T,ve||(ve=!0,Ue())}function we(T,Q){He=L(function(){T(o.unstable_now())},Q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(T){T.callback=null},o.unstable_continueExecution=function(){J||G||(J=!0,Ve(je))},o.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):kt=0<T?Math.floor(1e3/T):5},o.unstable_getCurrentPriorityLevel=function(){return U},o.unstable_getFirstCallbackNode=function(){return c(N)},o.unstable_next=function(T){switch(U){case 1:case 2:case 3:var Q=3;break;default:Q=U}var D=U;U=Q;try{return T()}finally{U=D}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(T,Q){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var D=U;U=T;try{return Q()}finally{U=D}},o.unstable_scheduleCallback=function(T,Q,D){var x=o.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?x+D:x):D=x,T){case 1:var C=-1;break;case 2:C=250;break;case 5:C=1073741823;break;case 4:C=1e4;break;default:C=5e3}return C=D+C,T={id:B++,callback:Q,priorityLevel:T,startTime:D,expirationTime:C,sortIndex:-1},D>x?(T.sortIndex=D,u(R,T),c(N)===null&&T===c(R)&&($?(ie(He),He=-1):$=!0,we(oe,D-x))):(T.sortIndex=C,u(N,T),J||G||(J=!0,Ve(je))),T},o.unstable_shouldYield=se,o.unstable_wrapCallback=function(T){var Q=U;return function(){var D=U;U=Q;try{return T.apply(this,arguments)}finally{U=D}}}})(Ya)),Ya}var uu;function Zp(){return uu||(uu=1,Ga.exports=Xp()),Ga.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var du;function Jp(){if(du)return Ze;du=1;var o=lo(),u=Zp();function c(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,m={};function g(e,t){k(e,t),k(e+"Capture",t)}function k(e,t){for(m[e]=t,e=0;e<t.length;e++)f.add(t[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),N=Object.prototype.hasOwnProperty,R=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,B={},_={};function U(e){return N.call(_,e)?!0:N.call(B,e)?!1:R.test(e)?_[e]=!0:(B[e]=!0,!1)}function G(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function J(e,t,r,n){if(t===null||typeof t>"u"||G(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function $(e,t,r,n,l,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=l,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var L={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){L[e]=new $(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];L[t]=new $(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){L[e]=new $(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){L[e]=new $(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){L[e]=new $(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){L[e]=new $(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){L[e]=new $(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){L[e]=new $(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){L[e]=new $(e,5,!1,e.toLowerCase(),null,!1,!1)});var ie=/[\-:]([a-z])/g;function ae(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ie,ae);L[t]=new $(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ie,ae);L[t]=new $(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ie,ae);L[t]=new $(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){L[e]=new $(e,1,!1,e.toLowerCase(),null,!1,!1)}),L.xlinkHref=new $("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){L[e]=new $(e,1,!1,e.toLowerCase(),null,!0,!0)});function ee(e,t,r,n){var l=L.hasOwnProperty(t)?L[t]:null;(l!==null?l.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(J(t,r,l,n)&&(r=null),n||l===null?U(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):l.mustUseProperty?e[l.propertyName]=r===null?l.type===3?!1:"":r:(t=l.attributeName,n=l.attributeNamespace,r===null?e.removeAttribute(t):(l=l.type,r=l===3||l===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var oe=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,je=Symbol.for("react.element"),ve=Symbol.for("react.portal"),Ie=Symbol.for("react.fragment"),He=Symbol.for("react.strict_mode"),kt=Symbol.for("react.profiler"),pt=Symbol.for("react.provider"),se=Symbol.for("react.context"),Je=Symbol.for("react.forward_ref"),Ue=Symbol.for("react.suspense"),qe=Symbol.for("react.suspense_list"),it=Symbol.for("react.memo"),Ve=Symbol.for("react.lazy"),we=Symbol.for("react.offscreen"),T=Symbol.iterator;function Q(e){return e===null||typeof e!="object"?null:(e=T&&e[T]||e["@@iterator"],typeof e=="function"?e:null)}var D=Object.assign,x;function C(e){if(x===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);x=t&&t[1]||""}return`
`+x+e}var Y=!1;function Z(e,t){if(!e||Y)return"";Y=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(w){var n=w}Reflect.construct(e,[],t)}else{try{t.call()}catch(w){n=w}e.call(t.prototype)}else{try{throw Error()}catch(w){n=w}e()}}catch(w){if(w&&n&&typeof w.stack=="string"){for(var l=w.stack.split(`
`),a=n.stack.split(`
`),s=l.length-1,d=a.length-1;1<=s&&0<=d&&l[s]!==a[d];)d--;for(;1<=s&&0<=d;s--,d--)if(l[s]!==a[d]){if(s!==1||d!==1)do if(s--,d--,0>d||l[s]!==a[d]){var p=`
`+l[s].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=s&&0<=d);break}}}finally{Y=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?C(e):""}function re(e){switch(e.tag){case 5:return C(e.type);case 16:return C("Lazy");case 13:return C("Suspense");case 19:return C("SuspenseList");case 0:case 2:case 15:return e=Z(e.type,!1),e;case 11:return e=Z(e.type.render,!1),e;case 1:return e=Z(e.type,!0),e;default:return""}}function ne(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ie:return"Fragment";case ve:return"Portal";case kt:return"Profiler";case He:return"StrictMode";case Ue:return"Suspense";case qe:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case se:return(e.displayName||"Context")+".Consumer";case pt:return(e._context.displayName||"Context")+".Provider";case Je:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case it:return t=e.displayName||null,t!==null?t:ne(e.type)||"Memo";case Ve:t=e._payload,e=e._init;try{return ne(e(t))}catch{}}return null}function de(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ne(t);case 8:return t===He?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ce(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function he(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function et(e){var t=he(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){n=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function An(e){e._valueTracker||(e._valueTracker=et(e))}function uo(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=he(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Un(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Jl(e,t){var r=t.checked;return D({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function po(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=ce(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function fo(e,t){t=t.checked,t!=null&&ee(e,"checked",t,!1)}function ei(e,t){fo(e,t);var r=ce(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ti(e,t.type,r):t.hasOwnProperty("defaultValue")&&ti(e,t.type,ce(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function mo(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function ti(e,t,r){(t!=="number"||Un(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Kr=Array.isArray;function kr(e,t,r,n){if(e=e.options,t){t={};for(var l=0;l<r.length;l++)t["$"+r[l]]=!0;for(r=0;r<e.length;r++)l=t.hasOwnProperty("$"+e[r].value),e[r].selected!==l&&(e[r].selected=l),l&&n&&(e[r].defaultSelected=!0)}else{for(r=""+ce(r),t=null,l=0;l<e.length;l++){if(e[l].value===r){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function ri(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(c(91));return D({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ho(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(c(92));if(Kr(r)){if(1<r.length)throw Error(c(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:ce(r)}}function xo(e,t){var r=ce(t.value),n=ce(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function go(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function yo(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ni(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?yo(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Wn,vo=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,l){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Wn=Wn||document.createElement("div"),Wn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Wn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Gr(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var Yr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ku=["Webkit","ms","Moz","O"];Object.keys(Yr).forEach(function(e){Ku.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Yr[t]=Yr[e]})});function wo(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||Yr.hasOwnProperty(e)&&Yr[e]?(""+t).trim():t+"px"}function ko(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,l=wo(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,l):e[r]=l}}var Gu=D({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function li(e,t){if(t){if(Gu[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(c(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(c(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(c(61))}if(t.style!=null&&typeof t.style!="object")throw Error(c(62))}}function ii(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ai=null;function oi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var si=null,jr=null,Nr=null;function jo(e){if(e=vn(e)){if(typeof si!="function")throw Error(c(280));var t=e.stateNode;t&&(t=dl(t),si(e.stateNode,e.type,t))}}function No(e){jr?Nr?Nr.push(e):Nr=[e]:jr=e}function So(){if(jr){var e=jr,t=Nr;if(Nr=jr=null,jo(e),t)for(e=0;e<t.length;e++)jo(t[e])}}function Co(e,t){return e(t)}function Po(){}var ci=!1;function bo(e,t,r){if(ci)return e(t,r);ci=!0;try{return Co(e,t,r)}finally{ci=!1,(jr!==null||Nr!==null)&&(Po(),So())}}function Xr(e,t){var r=e.stateNode;if(r===null)return null;var n=dl(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(c(231,t,typeof r));return r}var ui=!1;if(j)try{var Zr={};Object.defineProperty(Zr,"passive",{get:function(){ui=!0}}),window.addEventListener("test",Zr,Zr),window.removeEventListener("test",Zr,Zr)}catch{ui=!1}function Yu(e,t,r,n,l,a,s,d,p){var w=Array.prototype.slice.call(arguments,3);try{t.apply(r,w)}catch(P){this.onError(P)}}var Jr=!1,$n=null,Hn=!1,di=null,Xu={onError:function(e){Jr=!0,$n=e}};function Zu(e,t,r,n,l,a,s,d,p){Jr=!1,$n=null,Yu.apply(Xu,arguments)}function Ju(e,t,r,n,l,a,s,d,p){if(Zu.apply(this,arguments),Jr){if(Jr){var w=$n;Jr=!1,$n=null}else throw Error(c(198));Hn||(Hn=!0,di=w)}}function ir(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function Eo(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ro(e){if(ir(e)!==e)throw Error(c(188))}function ed(e){var t=e.alternate;if(!t){if(t=ir(e),t===null)throw Error(c(188));return t!==e?null:e}for(var r=e,n=t;;){var l=r.return;if(l===null)break;var a=l.alternate;if(a===null){if(n=l.return,n!==null){r=n;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===r)return Ro(l),e;if(a===n)return Ro(l),t;a=a.sibling}throw Error(c(188))}if(r.return!==n.return)r=l,n=a;else{for(var s=!1,d=l.child;d;){if(d===r){s=!0,r=l,n=a;break}if(d===n){s=!0,n=l,r=a;break}d=d.sibling}if(!s){for(d=a.child;d;){if(d===r){s=!0,r=a,n=l;break}if(d===n){s=!0,n=a,r=l;break}d=d.sibling}if(!s)throw Error(c(189))}}if(r.alternate!==n)throw Error(c(190))}if(r.tag!==3)throw Error(c(188));return r.stateNode.current===r?e:t}function Mo(e){return e=ed(e),e!==null?_o(e):null}function _o(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=_o(e);if(t!==null)return t;e=e.sibling}return null}var Bo=u.unstable_scheduleCallback,Lo=u.unstable_cancelCallback,td=u.unstable_shouldYield,rd=u.unstable_requestPaint,Ne=u.unstable_now,nd=u.unstable_getCurrentPriorityLevel,pi=u.unstable_ImmediatePriority,To=u.unstable_UserBlockingPriority,qn=u.unstable_NormalPriority,ld=u.unstable_LowPriority,Io=u.unstable_IdlePriority,Vn=null,jt=null;function id(e){if(jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(Vn,e,void 0,(e.current.flags&128)===128)}catch{}}var ft=Math.clz32?Math.clz32:sd,ad=Math.log,od=Math.LN2;function sd(e){return e>>>=0,e===0?32:31-(ad(e)/od|0)|0}var Qn=64,Kn=4194304;function en(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Gn(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,l=e.suspendedLanes,a=e.pingedLanes,s=r&268435455;if(s!==0){var d=s&~l;d!==0?n=en(d):(a&=s,a!==0&&(n=en(a)))}else s=r&~l,s!==0?n=en(s):a!==0&&(n=en(a));if(n===0)return 0;if(t!==0&&t!==n&&(t&l)===0&&(l=n&-n,a=t&-t,l>=a||l===16&&(a&4194240)!==0))return t;if((n&4)!==0&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-ft(t),l=1<<r,n|=e[r],t&=~l;return n}function cd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ud(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-ft(a),d=1<<s,p=l[s];p===-1?((d&r)===0||(d&n)!==0)&&(l[s]=cd(d,t)):p<=t&&(e.expiredLanes|=d),a&=~d}}function fi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function zo(){var e=Qn;return Qn<<=1,(Qn&4194240)===0&&(Qn=64),e}function mi(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function tn(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ft(t),e[t]=r}function dd(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var l=31-ft(r),a=1<<l;t[l]=0,n[l]=-1,e[l]=-1,r&=~a}}function hi(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-ft(r),l=1<<n;l&t|e[n]&t&&(e[n]|=t),r&=~l}}var ue=0;function Do(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Oo,xi,Fo,Ao,Uo,gi=!1,Yn=[],Dt=null,Ot=null,Ft=null,rn=new Map,nn=new Map,At=[],pd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wo(e,t){switch(e){case"focusin":case"focusout":Dt=null;break;case"dragenter":case"dragleave":Ot=null;break;case"mouseover":case"mouseout":Ft=null;break;case"pointerover":case"pointerout":rn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":nn.delete(t.pointerId)}}function ln(e,t,r,n,l,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:a,targetContainers:[l]},t!==null&&(t=vn(t),t!==null&&xi(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function fd(e,t,r,n,l){switch(t){case"focusin":return Dt=ln(Dt,e,t,r,n,l),!0;case"dragenter":return Ot=ln(Ot,e,t,r,n,l),!0;case"mouseover":return Ft=ln(Ft,e,t,r,n,l),!0;case"pointerover":var a=l.pointerId;return rn.set(a,ln(rn.get(a)||null,e,t,r,n,l)),!0;case"gotpointercapture":return a=l.pointerId,nn.set(a,ln(nn.get(a)||null,e,t,r,n,l)),!0}return!1}function $o(e){var t=ar(e.target);if(t!==null){var r=ir(t);if(r!==null){if(t=r.tag,t===13){if(t=Eo(r),t!==null){e.blockedOn=t,Uo(e.priority,function(){Fo(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=vi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);ai=n,r.target.dispatchEvent(n),ai=null}else return t=vn(r),t!==null&&xi(t),e.blockedOn=r,!1;t.shift()}return!0}function Ho(e,t,r){Xn(e)&&r.delete(t)}function md(){gi=!1,Dt!==null&&Xn(Dt)&&(Dt=null),Ot!==null&&Xn(Ot)&&(Ot=null),Ft!==null&&Xn(Ft)&&(Ft=null),rn.forEach(Ho),nn.forEach(Ho)}function an(e,t){e.blockedOn===t&&(e.blockedOn=null,gi||(gi=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,md)))}function on(e){function t(l){return an(l,e)}if(0<Yn.length){an(Yn[0],e);for(var r=1;r<Yn.length;r++){var n=Yn[r];n.blockedOn===e&&(n.blockedOn=null)}}for(Dt!==null&&an(Dt,e),Ot!==null&&an(Ot,e),Ft!==null&&an(Ft,e),rn.forEach(t),nn.forEach(t),r=0;r<At.length;r++)n=At[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<At.length&&(r=At[0],r.blockedOn===null);)$o(r),r.blockedOn===null&&At.shift()}var Sr=oe.ReactCurrentBatchConfig,Zn=!0;function hd(e,t,r,n){var l=ue,a=Sr.transition;Sr.transition=null;try{ue=1,yi(e,t,r,n)}finally{ue=l,Sr.transition=a}}function xd(e,t,r,n){var l=ue,a=Sr.transition;Sr.transition=null;try{ue=4,yi(e,t,r,n)}finally{ue=l,Sr.transition=a}}function yi(e,t,r,n){if(Zn){var l=vi(e,t,r,n);if(l===null)zi(e,t,n,Jn,r),Wo(e,n);else if(fd(l,e,t,r,n))n.stopPropagation();else if(Wo(e,n),t&4&&-1<pd.indexOf(e)){for(;l!==null;){var a=vn(l);if(a!==null&&Oo(a),a=vi(e,t,r,n),a===null&&zi(e,t,n,Jn,r),a===l)break;l=a}l!==null&&n.stopPropagation()}else zi(e,t,n,null,r)}}var Jn=null;function vi(e,t,r,n){if(Jn=null,e=oi(n),e=ar(e),e!==null)if(t=ir(e),t===null)e=null;else if(r=t.tag,r===13){if(e=Eo(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Jn=e,null}function qo(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(nd()){case pi:return 1;case To:return 4;case qn:case ld:return 16;case Io:return 536870912;default:return 16}default:return 16}}var Ut=null,wi=null,el=null;function Vo(){if(el)return el;var e,t=wi,r=t.length,n,l="value"in Ut?Ut.value:Ut.textContent,a=l.length;for(e=0;e<r&&t[e]===l[e];e++);var s=r-e;for(n=1;n<=s&&t[r-n]===l[a-n];n++);return el=l.slice(e,1<n?1-n:void 0)}function tl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function rl(){return!0}function Qo(){return!1}function tt(e){function t(r,n,l,a,s){this._reactName=r,this._targetInst=l,this.type=n,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(r=e[d],this[d]=r?r(a):a[d]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?rl:Qo,this.isPropagationStopped=Qo,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=rl)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=rl)},persist:function(){},isPersistent:rl}),t}var Cr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ki=tt(Cr),sn=D({},Cr,{view:0,detail:0}),gd=tt(sn),ji,Ni,cn,nl=D({},sn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ci,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cn&&(cn&&e.type==="mousemove"?(ji=e.screenX-cn.screenX,Ni=e.screenY-cn.screenY):Ni=ji=0,cn=e),ji)},movementY:function(e){return"movementY"in e?e.movementY:Ni}}),Ko=tt(nl),yd=D({},nl,{dataTransfer:0}),vd=tt(yd),wd=D({},sn,{relatedTarget:0}),Si=tt(wd),kd=D({},Cr,{animationName:0,elapsedTime:0,pseudoElement:0}),jd=tt(kd),Nd=D({},Cr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Sd=tt(Nd),Cd=D({},Cr,{data:0}),Go=tt(Cd),Pd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ed={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ed[e])?!!t[e]:!1}function Ci(){return Rd}var Md=D({},sn,{key:function(e){if(e.key){var t=Pd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=tl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?bd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ci,charCode:function(e){return e.type==="keypress"?tl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?tl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),_d=tt(Md),Bd=D({},nl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yo=tt(Bd),Ld=D({},sn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ci}),Td=tt(Ld),Id=D({},Cr,{propertyName:0,elapsedTime:0,pseudoElement:0}),zd=tt(Id),Dd=D({},nl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Od=tt(Dd),Fd=[9,13,27,32],Pi=j&&"CompositionEvent"in window,un=null;j&&"documentMode"in document&&(un=document.documentMode);var Ad=j&&"TextEvent"in window&&!un,Xo=j&&(!Pi||un&&8<un&&11>=un),Zo=" ",Jo=!1;function es(e,t){switch(e){case"keyup":return Fd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ts(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Pr=!1;function Ud(e,t){switch(e){case"compositionend":return ts(t);case"keypress":return t.which!==32?null:(Jo=!0,Zo);case"textInput":return e=t.data,e===Zo&&Jo?null:e;default:return null}}function Wd(e,t){if(Pr)return e==="compositionend"||!Pi&&es(e,t)?(e=Vo(),el=wi=Ut=null,Pr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Xo&&t.locale!=="ko"?null:t.data;default:return null}}var $d={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!$d[e.type]:t==="textarea"}function ns(e,t,r,n){No(n),t=sl(t,"onChange"),0<t.length&&(r=new ki("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var dn=null,pn=null;function Hd(e){ks(e,0)}function ll(e){var t=_r(e);if(uo(t))return e}function qd(e,t){if(e==="change")return t}var ls=!1;if(j){var bi;if(j){var Ei="oninput"in document;if(!Ei){var is=document.createElement("div");is.setAttribute("oninput","return;"),Ei=typeof is.oninput=="function"}bi=Ei}else bi=!1;ls=bi&&(!document.documentMode||9<document.documentMode)}function as(){dn&&(dn.detachEvent("onpropertychange",os),pn=dn=null)}function os(e){if(e.propertyName==="value"&&ll(pn)){var t=[];ns(t,pn,e,oi(e)),bo(Hd,t)}}function Vd(e,t,r){e==="focusin"?(as(),dn=t,pn=r,dn.attachEvent("onpropertychange",os)):e==="focusout"&&as()}function Qd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ll(pn)}function Kd(e,t){if(e==="click")return ll(t)}function Gd(e,t){if(e==="input"||e==="change")return ll(t)}function Yd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mt=typeof Object.is=="function"?Object.is:Yd;function fn(e,t){if(mt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var l=r[n];if(!N.call(t,l)||!mt(e[l],t[l]))return!1}return!0}function ss(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cs(e,t){var r=ss(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=ss(r)}}function us(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?us(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ds(){for(var e=window,t=Un();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Un(e.document)}return t}function Ri(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Xd(e){var t=ds(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&us(r.ownerDocument.documentElement,r)){if(n!==null&&Ri(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=r.textContent.length,a=Math.min(n.start,l);n=n.end===void 0?a:Math.min(n.end,l),!e.extend&&a>n&&(l=n,n=a,a=l),l=cs(r,a);var s=cs(r,n);l&&s&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),a>n?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Zd=j&&"documentMode"in document&&11>=document.documentMode,br=null,Mi=null,mn=null,_i=!1;function ps(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;_i||br==null||br!==Un(n)||(n=br,"selectionStart"in n&&Ri(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),mn&&fn(mn,n)||(mn=n,n=sl(Mi,"onSelect"),0<n.length&&(t=new ki("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=br)))}function il(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var Er={animationend:il("Animation","AnimationEnd"),animationiteration:il("Animation","AnimationIteration"),animationstart:il("Animation","AnimationStart"),transitionend:il("Transition","TransitionEnd")},Bi={},fs={};j&&(fs=document.createElement("div").style,"AnimationEvent"in window||(delete Er.animationend.animation,delete Er.animationiteration.animation,delete Er.animationstart.animation),"TransitionEvent"in window||delete Er.transitionend.transition);function al(e){if(Bi[e])return Bi[e];if(!Er[e])return e;var t=Er[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in fs)return Bi[e]=t[r];return e}var ms=al("animationend"),hs=al("animationiteration"),xs=al("animationstart"),gs=al("transitionend"),ys=new Map,vs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wt(e,t){ys.set(e,t),g(t,[e])}for(var Li=0;Li<vs.length;Li++){var Ti=vs[Li],Jd=Ti.toLowerCase(),ep=Ti[0].toUpperCase()+Ti.slice(1);Wt(Jd,"on"+ep)}Wt(ms,"onAnimationEnd"),Wt(hs,"onAnimationIteration"),Wt(xs,"onAnimationStart"),Wt("dblclick","onDoubleClick"),Wt("focusin","onFocus"),Wt("focusout","onBlur"),Wt(gs,"onTransitionEnd"),k("onMouseEnter",["mouseout","mouseover"]),k("onMouseLeave",["mouseout","mouseover"]),k("onPointerEnter",["pointerout","pointerover"]),k("onPointerLeave",["pointerout","pointerover"]),g("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),g("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),g("onBeforeInput",["compositionend","keypress","textInput","paste"]),g("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tp=new Set("cancel close invalid load scroll toggle".split(" ").concat(hn));function ws(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,Ju(n,t,void 0,e),e.currentTarget=null}function ks(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],l=n.event;n=n.listeners;e:{var a=void 0;if(t)for(var s=n.length-1;0<=s;s--){var d=n[s],p=d.instance,w=d.currentTarget;if(d=d.listener,p!==a&&l.isPropagationStopped())break e;ws(l,d,w),a=p}else for(s=0;s<n.length;s++){if(d=n[s],p=d.instance,w=d.currentTarget,d=d.listener,p!==a&&l.isPropagationStopped())break e;ws(l,d,w),a=p}}}if(Hn)throw e=di,Hn=!1,di=null,e}function fe(e,t){var r=t[Wi];r===void 0&&(r=t[Wi]=new Set);var n=e+"__bubble";r.has(n)||(js(t,e,2,!1),r.add(n))}function Ii(e,t,r){var n=0;t&&(n|=4),js(r,e,n,t)}var ol="_reactListening"+Math.random().toString(36).slice(2);function xn(e){if(!e[ol]){e[ol]=!0,f.forEach(function(r){r!=="selectionchange"&&(tp.has(r)||Ii(r,!1,e),Ii(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ol]||(t[ol]=!0,Ii("selectionchange",!1,t))}}function js(e,t,r,n){switch(qo(t)){case 1:var l=hd;break;case 4:l=xd;break;default:l=yi}r=l.bind(null,t,r,e),l=void 0,!ui||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,r,{capture:!0,passive:l}):e.addEventListener(t,r,!0):l!==void 0?e.addEventListener(t,r,{passive:l}):e.addEventListener(t,r,!1)}function zi(e,t,r,n,l){var a=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var d=n.stateNode.containerInfo;if(d===l||d.nodeType===8&&d.parentNode===l)break;if(s===4)for(s=n.return;s!==null;){var p=s.tag;if((p===3||p===4)&&(p=s.stateNode.containerInfo,p===l||p.nodeType===8&&p.parentNode===l))return;s=s.return}for(;d!==null;){if(s=ar(d),s===null)return;if(p=s.tag,p===5||p===6){n=a=s;continue e}d=d.parentNode}}n=n.return}bo(function(){var w=a,P=oi(r),b=[];e:{var S=ys.get(e);if(S!==void 0){var I=ki,O=e;switch(e){case"keypress":if(tl(r)===0)break e;case"keydown":case"keyup":I=_d;break;case"focusin":O="focus",I=Si;break;case"focusout":O="blur",I=Si;break;case"beforeblur":case"afterblur":I=Si;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":I=Ko;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":I=vd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":I=Td;break;case ms:case hs:case xs:I=jd;break;case gs:I=zd;break;case"scroll":I=gd;break;case"wheel":I=Od;break;case"copy":case"cut":case"paste":I=Sd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":I=Yo}var F=(t&4)!==0,Se=!F&&e==="scroll",y=F?S!==null?S+"Capture":null:S;F=[];for(var h=w,v;h!==null;){v=h;var M=v.stateNode;if(v.tag===5&&M!==null&&(v=M,y!==null&&(M=Xr(h,y),M!=null&&F.push(gn(h,M,v)))),Se)break;h=h.return}0<F.length&&(S=new I(S,O,null,r,P),b.push({event:S,listeners:F}))}}if((t&7)===0){e:{if(S=e==="mouseover"||e==="pointerover",I=e==="mouseout"||e==="pointerout",S&&r!==ai&&(O=r.relatedTarget||r.fromElement)&&(ar(O)||O[Et]))break e;if((I||S)&&(S=P.window===P?P:(S=P.ownerDocument)?S.defaultView||S.parentWindow:window,I?(O=r.relatedTarget||r.toElement,I=w,O=O?ar(O):null,O!==null&&(Se=ir(O),O!==Se||O.tag!==5&&O.tag!==6)&&(O=null)):(I=null,O=w),I!==O)){if(F=Ko,M="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(F=Yo,M="onPointerLeave",y="onPointerEnter",h="pointer"),Se=I==null?S:_r(I),v=O==null?S:_r(O),S=new F(M,h+"leave",I,r,P),S.target=Se,S.relatedTarget=v,M=null,ar(P)===w&&(F=new F(y,h+"enter",O,r,P),F.target=v,F.relatedTarget=Se,M=F),Se=M,I&&O)t:{for(F=I,y=O,h=0,v=F;v;v=Rr(v))h++;for(v=0,M=y;M;M=Rr(M))v++;for(;0<h-v;)F=Rr(F),h--;for(;0<v-h;)y=Rr(y),v--;for(;h--;){if(F===y||y!==null&&F===y.alternate)break t;F=Rr(F),y=Rr(y)}F=null}else F=null;I!==null&&Ns(b,S,I,F,!1),O!==null&&Se!==null&&Ns(b,Se,O,F,!0)}}e:{if(S=w?_r(w):window,I=S.nodeName&&S.nodeName.toLowerCase(),I==="select"||I==="input"&&S.type==="file")var A=qd;else if(rs(S))if(ls)A=Gd;else{A=Qd;var H=Vd}else(I=S.nodeName)&&I.toLowerCase()==="input"&&(S.type==="checkbox"||S.type==="radio")&&(A=Kd);if(A&&(A=A(e,w))){ns(b,A,r,P);break e}H&&H(e,S,w),e==="focusout"&&(H=S._wrapperState)&&H.controlled&&S.type==="number"&&ti(S,"number",S.value)}switch(H=w?_r(w):window,e){case"focusin":(rs(H)||H.contentEditable==="true")&&(br=H,Mi=w,mn=null);break;case"focusout":mn=Mi=br=null;break;case"mousedown":_i=!0;break;case"contextmenu":case"mouseup":case"dragend":_i=!1,ps(b,r,P);break;case"selectionchange":if(Zd)break;case"keydown":case"keyup":ps(b,r,P)}var q;if(Pi)e:{switch(e){case"compositionstart":var K="onCompositionStart";break e;case"compositionend":K="onCompositionEnd";break e;case"compositionupdate":K="onCompositionUpdate";break e}K=void 0}else Pr?es(e,r)&&(K="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(K="onCompositionStart");K&&(Xo&&r.locale!=="ko"&&(Pr||K!=="onCompositionStart"?K==="onCompositionEnd"&&Pr&&(q=Vo()):(Ut=P,wi="value"in Ut?Ut.value:Ut.textContent,Pr=!0)),H=sl(w,K),0<H.length&&(K=new Go(K,e,null,r,P),b.push({event:K,listeners:H}),q?K.data=q:(q=ts(r),q!==null&&(K.data=q)))),(q=Ad?Ud(e,r):Wd(e,r))&&(w=sl(w,"onBeforeInput"),0<w.length&&(P=new Go("onBeforeInput","beforeinput",null,r,P),b.push({event:P,listeners:w}),P.data=q))}ks(b,t)})}function gn(e,t,r){return{instance:e,listener:t,currentTarget:r}}function sl(e,t){for(var r=t+"Capture",n=[];e!==null;){var l=e,a=l.stateNode;l.tag===5&&a!==null&&(l=a,a=Xr(e,r),a!=null&&n.unshift(gn(e,a,l)),a=Xr(e,t),a!=null&&n.push(gn(e,a,l))),e=e.return}return n}function Rr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ns(e,t,r,n,l){for(var a=t._reactName,s=[];r!==null&&r!==n;){var d=r,p=d.alternate,w=d.stateNode;if(p!==null&&p===n)break;d.tag===5&&w!==null&&(d=w,l?(p=Xr(r,a),p!=null&&s.unshift(gn(r,p,d))):l||(p=Xr(r,a),p!=null&&s.push(gn(r,p,d)))),r=r.return}s.length!==0&&e.push({event:t,listeners:s})}var rp=/\r\n?/g,np=/\u0000|\uFFFD/g;function Ss(e){return(typeof e=="string"?e:""+e).replace(rp,`
`).replace(np,"")}function cl(e,t,r){if(t=Ss(t),Ss(e)!==t&&r)throw Error(c(425))}function ul(){}var Di=null,Oi=null;function Fi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ai=typeof setTimeout=="function"?setTimeout:void 0,lp=typeof clearTimeout=="function"?clearTimeout:void 0,Cs=typeof Promise=="function"?Promise:void 0,ip=typeof queueMicrotask=="function"?queueMicrotask:typeof Cs<"u"?function(e){return Cs.resolve(null).then(e).catch(ap)}:Ai;function ap(e){setTimeout(function(){throw e})}function Ui(e,t){var r=t,n=0;do{var l=r.nextSibling;if(e.removeChild(r),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(n===0){e.removeChild(l),on(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=l}while(r);on(t)}function $t(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ps(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var Mr=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Mr,yn="__reactProps$"+Mr,Et="__reactContainer$"+Mr,Wi="__reactEvents$"+Mr,op="__reactListeners$"+Mr,sp="__reactHandles$"+Mr;function ar(e){var t=e[Nt];if(t)return t;for(var r=e.parentNode;r;){if(t=r[Et]||r[Nt]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=Ps(e);e!==null;){if(r=e[Nt])return r;e=Ps(e)}return t}e=r,r=e.parentNode}return null}function vn(e){return e=e[Nt]||e[Et],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function _r(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(c(33))}function dl(e){return e[yn]||null}var $i=[],Br=-1;function Ht(e){return{current:e}}function me(e){0>Br||(e.current=$i[Br],$i[Br]=null,Br--)}function pe(e,t){Br++,$i[Br]=e.current,e.current=t}var qt={},ze=Ht(qt),Qe=Ht(!1),or=qt;function Lr(e,t){var r=e.type.contextTypes;if(!r)return qt;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var l={},a;for(a in r)l[a]=t[a];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function Ke(e){return e=e.childContextTypes,e!=null}function pl(){me(Qe),me(ze)}function bs(e,t,r){if(ze.current!==qt)throw Error(c(168));pe(ze,t),pe(Qe,r)}function Es(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var l in n)if(!(l in t))throw Error(c(108,de(e)||"Unknown",l));return D({},r,n)}function fl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||qt,or=ze.current,pe(ze,e),pe(Qe,Qe.current),!0}function Rs(e,t,r){var n=e.stateNode;if(!n)throw Error(c(169));r?(e=Es(e,t,or),n.__reactInternalMemoizedMergedChildContext=e,me(Qe),me(ze),pe(ze,e)):me(Qe),pe(Qe,r)}var Rt=null,ml=!1,Hi=!1;function Ms(e){Rt===null?Rt=[e]:Rt.push(e)}function cp(e){ml=!0,Ms(e)}function Vt(){if(!Hi&&Rt!==null){Hi=!0;var e=0,t=ue;try{var r=Rt;for(ue=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}Rt=null,ml=!1}catch(l){throw Rt!==null&&(Rt=Rt.slice(e+1)),Bo(pi,Vt),l}finally{ue=t,Hi=!1}}return null}var Tr=[],Ir=0,hl=null,xl=0,at=[],ot=0,sr=null,Mt=1,_t="";function cr(e,t){Tr[Ir++]=xl,Tr[Ir++]=hl,hl=e,xl=t}function _s(e,t,r){at[ot++]=Mt,at[ot++]=_t,at[ot++]=sr,sr=e;var n=Mt;e=_t;var l=32-ft(n)-1;n&=~(1<<l),r+=1;var a=32-ft(t)+l;if(30<a){var s=l-l%5;a=(n&(1<<s)-1).toString(32),n>>=s,l-=s,Mt=1<<32-ft(t)+l|r<<l|n,_t=a+e}else Mt=1<<a|r<<l|n,_t=e}function qi(e){e.return!==null&&(cr(e,1),_s(e,1,0))}function Vi(e){for(;e===hl;)hl=Tr[--Ir],Tr[Ir]=null,xl=Tr[--Ir],Tr[Ir]=null;for(;e===sr;)sr=at[--ot],at[ot]=null,_t=at[--ot],at[ot]=null,Mt=at[--ot],at[ot]=null}var rt=null,nt=null,xe=!1,ht=null;function Bs(e,t){var r=dt(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function Ls(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rt=e,nt=$t(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rt=e,nt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=sr!==null?{id:Mt,overflow:_t}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=dt(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,rt=e,nt=null,!0):!1;default:return!1}}function Qi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ki(e){if(xe){var t=nt;if(t){var r=t;if(!Ls(e,t)){if(Qi(e))throw Error(c(418));t=$t(r.nextSibling);var n=rt;t&&Ls(e,t)?Bs(n,r):(e.flags=e.flags&-4097|2,xe=!1,rt=e)}}else{if(Qi(e))throw Error(c(418));e.flags=e.flags&-4097|2,xe=!1,rt=e}}}function Ts(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rt=e}function gl(e){if(e!==rt)return!1;if(!xe)return Ts(e),xe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Fi(e.type,e.memoizedProps)),t&&(t=nt)){if(Qi(e))throw Is(),Error(c(418));for(;t;)Bs(e,t),t=$t(t.nextSibling)}if(Ts(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){nt=$t(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}nt=null}}else nt=rt?$t(e.stateNode.nextSibling):null;return!0}function Is(){for(var e=nt;e;)e=$t(e.nextSibling)}function zr(){nt=rt=null,xe=!1}function Gi(e){ht===null?ht=[e]:ht.push(e)}var up=oe.ReactCurrentBatchConfig;function wn(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(c(309));var n=r.stateNode}if(!n)throw Error(c(147,e));var l=n,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var d=l.refs;s===null?delete d[a]:d[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(c(284));if(!r._owner)throw Error(c(290,e))}return e}function yl(e,t){throw e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function zs(e){var t=e._init;return t(e._payload)}function Ds(e){function t(y,h){if(e){var v=y.deletions;v===null?(y.deletions=[h],y.flags|=16):v.push(h)}}function r(y,h){if(!e)return null;for(;h!==null;)t(y,h),h=h.sibling;return null}function n(y,h){for(y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function l(y,h){return y=er(y,h),y.index=0,y.sibling=null,y}function a(y,h,v){return y.index=v,e?(v=y.alternate,v!==null?(v=v.index,v<h?(y.flags|=2,h):v):(y.flags|=2,h)):(y.flags|=1048576,h)}function s(y){return e&&y.alternate===null&&(y.flags|=2),y}function d(y,h,v,M){return h===null||h.tag!==6?(h=Aa(v,y.mode,M),h.return=y,h):(h=l(h,v),h.return=y,h)}function p(y,h,v,M){var A=v.type;return A===Ie?P(y,h,v.props.children,M,v.key):h!==null&&(h.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Ve&&zs(A)===h.type)?(M=l(h,v.props),M.ref=wn(y,h,v),M.return=y,M):(M=Wl(v.type,v.key,v.props,null,y.mode,M),M.ref=wn(y,h,v),M.return=y,M)}function w(y,h,v,M){return h===null||h.tag!==4||h.stateNode.containerInfo!==v.containerInfo||h.stateNode.implementation!==v.implementation?(h=Ua(v,y.mode,M),h.return=y,h):(h=l(h,v.children||[]),h.return=y,h)}function P(y,h,v,M,A){return h===null||h.tag!==7?(h=gr(v,y.mode,M,A),h.return=y,h):(h=l(h,v),h.return=y,h)}function b(y,h,v){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Aa(""+h,y.mode,v),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case je:return v=Wl(h.type,h.key,h.props,null,y.mode,v),v.ref=wn(y,null,h),v.return=y,v;case ve:return h=Ua(h,y.mode,v),h.return=y,h;case Ve:var M=h._init;return b(y,M(h._payload),v)}if(Kr(h)||Q(h))return h=gr(h,y.mode,v,null),h.return=y,h;yl(y,h)}return null}function S(y,h,v,M){var A=h!==null?h.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return A!==null?null:d(y,h,""+v,M);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case je:return v.key===A?p(y,h,v,M):null;case ve:return v.key===A?w(y,h,v,M):null;case Ve:return A=v._init,S(y,h,A(v._payload),M)}if(Kr(v)||Q(v))return A!==null?null:P(y,h,v,M,null);yl(y,v)}return null}function I(y,h,v,M,A){if(typeof M=="string"&&M!==""||typeof M=="number")return y=y.get(v)||null,d(h,y,""+M,A);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case je:return y=y.get(M.key===null?v:M.key)||null,p(h,y,M,A);case ve:return y=y.get(M.key===null?v:M.key)||null,w(h,y,M,A);case Ve:var H=M._init;return I(y,h,v,H(M._payload),A)}if(Kr(M)||Q(M))return y=y.get(v)||null,P(h,y,M,A,null);yl(h,M)}return null}function O(y,h,v,M){for(var A=null,H=null,q=h,K=h=0,Be=null;q!==null&&K<v.length;K++){q.index>K?(Be=q,q=null):Be=q.sibling;var le=S(y,q,v[K],M);if(le===null){q===null&&(q=Be);break}e&&q&&le.alternate===null&&t(y,q),h=a(le,h,K),H===null?A=le:H.sibling=le,H=le,q=Be}if(K===v.length)return r(y,q),xe&&cr(y,K),A;if(q===null){for(;K<v.length;K++)q=b(y,v[K],M),q!==null&&(h=a(q,h,K),H===null?A=q:H.sibling=q,H=q);return xe&&cr(y,K),A}for(q=n(y,q);K<v.length;K++)Be=I(q,y,K,v[K],M),Be!==null&&(e&&Be.alternate!==null&&q.delete(Be.key===null?K:Be.key),h=a(Be,h,K),H===null?A=Be:H.sibling=Be,H=Be);return e&&q.forEach(function(tr){return t(y,tr)}),xe&&cr(y,K),A}function F(y,h,v,M){var A=Q(v);if(typeof A!="function")throw Error(c(150));if(v=A.call(v),v==null)throw Error(c(151));for(var H=A=null,q=h,K=h=0,Be=null,le=v.next();q!==null&&!le.done;K++,le=v.next()){q.index>K?(Be=q,q=null):Be=q.sibling;var tr=S(y,q,le.value,M);if(tr===null){q===null&&(q=Be);break}e&&q&&tr.alternate===null&&t(y,q),h=a(tr,h,K),H===null?A=tr:H.sibling=tr,H=tr,q=Be}if(le.done)return r(y,q),xe&&cr(y,K),A;if(q===null){for(;!le.done;K++,le=v.next())le=b(y,le.value,M),le!==null&&(h=a(le,h,K),H===null?A=le:H.sibling=le,H=le);return xe&&cr(y,K),A}for(q=n(y,q);!le.done;K++,le=v.next())le=I(q,y,K,le.value,M),le!==null&&(e&&le.alternate!==null&&q.delete(le.key===null?K:le.key),h=a(le,h,K),H===null?A=le:H.sibling=le,H=le);return e&&q.forEach(function($p){return t(y,$p)}),xe&&cr(y,K),A}function Se(y,h,v,M){if(typeof v=="object"&&v!==null&&v.type===Ie&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case je:e:{for(var A=v.key,H=h;H!==null;){if(H.key===A){if(A=v.type,A===Ie){if(H.tag===7){r(y,H.sibling),h=l(H,v.props.children),h.return=y,y=h;break e}}else if(H.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Ve&&zs(A)===H.type){r(y,H.sibling),h=l(H,v.props),h.ref=wn(y,H,v),h.return=y,y=h;break e}r(y,H);break}else t(y,H);H=H.sibling}v.type===Ie?(h=gr(v.props.children,y.mode,M,v.key),h.return=y,y=h):(M=Wl(v.type,v.key,v.props,null,y.mode,M),M.ref=wn(y,h,v),M.return=y,y=M)}return s(y);case ve:e:{for(H=v.key;h!==null;){if(h.key===H)if(h.tag===4&&h.stateNode.containerInfo===v.containerInfo&&h.stateNode.implementation===v.implementation){r(y,h.sibling),h=l(h,v.children||[]),h.return=y,y=h;break e}else{r(y,h);break}else t(y,h);h=h.sibling}h=Ua(v,y.mode,M),h.return=y,y=h}return s(y);case Ve:return H=v._init,Se(y,h,H(v._payload),M)}if(Kr(v))return O(y,h,v,M);if(Q(v))return F(y,h,v,M);yl(y,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,h!==null&&h.tag===6?(r(y,h.sibling),h=l(h,v),h.return=y,y=h):(r(y,h),h=Aa(v,y.mode,M),h.return=y,y=h),s(y)):r(y,h)}return Se}var Dr=Ds(!0),Os=Ds(!1),vl=Ht(null),wl=null,Or=null,Yi=null;function Xi(){Yi=Or=wl=null}function Zi(e){var t=vl.current;me(vl),e._currentValue=t}function Ji(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function Fr(e,t){wl=e,Yi=Or=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ge=!0),e.firstContext=null)}function st(e){var t=e._currentValue;if(Yi!==e)if(e={context:e,memoizedValue:t,next:null},Or===null){if(wl===null)throw Error(c(308));Or=e,wl.dependencies={lanes:0,firstContext:e}}else Or=Or.next=e;return t}var ur=null;function ea(e){ur===null?ur=[e]:ur.push(e)}function Fs(e,t,r,n){var l=t.interleaved;return l===null?(r.next=r,ea(t)):(r.next=l.next,l.next=r),t.interleaved=r,Bt(e,n)}function Bt(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Qt=!1;function ta(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function As(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Lt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Kt(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(te&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,Bt(e,r)}return l=n.interleaved,l===null?(t.next=t,ea(n)):(t.next=l.next,l.next=t),n.interleaved=t,Bt(e,r)}function kl(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,hi(e,r)}}function Us(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var l=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var s={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?l=a=s:a=a.next=s,r=r.next}while(r!==null);a===null?l=a=t:a=a.next=t}else l=a=t;r={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function jl(e,t,r,n){var l=e.updateQueue;Qt=!1;var a=l.firstBaseUpdate,s=l.lastBaseUpdate,d=l.shared.pending;if(d!==null){l.shared.pending=null;var p=d,w=p.next;p.next=null,s===null?a=w:s.next=w,s=p;var P=e.alternate;P!==null&&(P=P.updateQueue,d=P.lastBaseUpdate,d!==s&&(d===null?P.firstBaseUpdate=w:d.next=w,P.lastBaseUpdate=p))}if(a!==null){var b=l.baseState;s=0,P=w=p=null,d=a;do{var S=d.lane,I=d.eventTime;if((n&S)===S){P!==null&&(P=P.next={eventTime:I,lane:0,tag:d.tag,payload:d.payload,callback:d.callback,next:null});e:{var O=e,F=d;switch(S=t,I=r,F.tag){case 1:if(O=F.payload,typeof O=="function"){b=O.call(I,b,S);break e}b=O;break e;case 3:O.flags=O.flags&-65537|128;case 0:if(O=F.payload,S=typeof O=="function"?O.call(I,b,S):O,S==null)break e;b=D({},b,S);break e;case 2:Qt=!0}}d.callback!==null&&d.lane!==0&&(e.flags|=64,S=l.effects,S===null?l.effects=[d]:S.push(d))}else I={eventTime:I,lane:S,tag:d.tag,payload:d.payload,callback:d.callback,next:null},P===null?(w=P=I,p=b):P=P.next=I,s|=S;if(d=d.next,d===null){if(d=l.shared.pending,d===null)break;S=d,d=S.next,S.next=null,l.lastBaseUpdate=S,l.shared.pending=null}}while(!0);if(P===null&&(p=b),l.baseState=p,l.firstBaseUpdate=w,l.lastBaseUpdate=P,t=l.shared.interleaved,t!==null){l=t;do s|=l.lane,l=l.next;while(l!==t)}else a===null&&(l.shared.lanes=0);fr|=s,e.lanes=s,e.memoizedState=b}}function Ws(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],l=n.callback;if(l!==null){if(n.callback=null,n=r,typeof l!="function")throw Error(c(191,l));l.call(n)}}}var kn={},St=Ht(kn),jn=Ht(kn),Nn=Ht(kn);function dr(e){if(e===kn)throw Error(c(174));return e}function ra(e,t){switch(pe(Nn,t),pe(jn,e),pe(St,kn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ni(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ni(t,e)}me(St),pe(St,t)}function Ar(){me(St),me(jn),me(Nn)}function $s(e){dr(Nn.current);var t=dr(St.current),r=ni(t,e.type);t!==r&&(pe(jn,e),pe(St,r))}function na(e){jn.current===e&&(me(St),me(jn))}var ge=Ht(0);function Nl(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var la=[];function ia(){for(var e=0;e<la.length;e++)la[e]._workInProgressVersionPrimary=null;la.length=0}var Sl=oe.ReactCurrentDispatcher,aa=oe.ReactCurrentBatchConfig,pr=0,ye=null,be=null,Me=null,Cl=!1,Sn=!1,Cn=0,dp=0;function De(){throw Error(c(321))}function oa(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!mt(e[r],t[r]))return!1;return!0}function sa(e,t,r,n,l,a){if(pr=a,ye=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Sl.current=e===null||e.memoizedState===null?hp:xp,e=r(n,l),Sn){a=0;do{if(Sn=!1,Cn=0,25<=a)throw Error(c(301));a+=1,Me=be=null,t.updateQueue=null,Sl.current=gp,e=r(n,l)}while(Sn)}if(Sl.current=El,t=be!==null&&be.next!==null,pr=0,Me=be=ye=null,Cl=!1,t)throw Error(c(300));return e}function ca(){var e=Cn!==0;return Cn=0,e}function Ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Me===null?ye.memoizedState=Me=e:Me=Me.next=e,Me}function ct(){if(be===null){var e=ye.alternate;e=e!==null?e.memoizedState:null}else e=be.next;var t=Me===null?ye.memoizedState:Me.next;if(t!==null)Me=t,be=e;else{if(e===null)throw Error(c(310));be=e,e={memoizedState:be.memoizedState,baseState:be.baseState,baseQueue:be.baseQueue,queue:be.queue,next:null},Me===null?ye.memoizedState=Me=e:Me=Me.next=e}return Me}function Pn(e,t){return typeof t=="function"?t(e):t}function ua(e){var t=ct(),r=t.queue;if(r===null)throw Error(c(311));r.lastRenderedReducer=e;var n=be,l=n.baseQueue,a=r.pending;if(a!==null){if(l!==null){var s=l.next;l.next=a.next,a.next=s}n.baseQueue=l=a,r.pending=null}if(l!==null){a=l.next,n=n.baseState;var d=s=null,p=null,w=a;do{var P=w.lane;if((pr&P)===P)p!==null&&(p=p.next={lane:0,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),n=w.hasEagerState?w.eagerState:e(n,w.action);else{var b={lane:P,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null};p===null?(d=p=b,s=n):p=p.next=b,ye.lanes|=P,fr|=P}w=w.next}while(w!==null&&w!==a);p===null?s=n:p.next=d,mt(n,t.memoizedState)||(Ge=!0),t.memoizedState=n,t.baseState=s,t.baseQueue=p,r.lastRenderedState=n}if(e=r.interleaved,e!==null){l=e;do a=l.lane,ye.lanes|=a,fr|=a,l=l.next;while(l!==e)}else l===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function da(e){var t=ct(),r=t.queue;if(r===null)throw Error(c(311));r.lastRenderedReducer=e;var n=r.dispatch,l=r.pending,a=t.memoizedState;if(l!==null){r.pending=null;var s=l=l.next;do a=e(a,s.action),s=s.next;while(s!==l);mt(a,t.memoizedState)||(Ge=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,n]}function Hs(){}function qs(e,t){var r=ye,n=ct(),l=t(),a=!mt(n.memoizedState,l);if(a&&(n.memoizedState=l,Ge=!0),n=n.queue,pa(Ks.bind(null,r,n,e),[e]),n.getSnapshot!==t||a||Me!==null&&Me.memoizedState.tag&1){if(r.flags|=2048,bn(9,Qs.bind(null,r,n,l,t),void 0,null),_e===null)throw Error(c(349));(pr&30)!==0||Vs(r,t,l)}return l}function Vs(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function Qs(e,t,r,n){t.value=r,t.getSnapshot=n,Gs(t)&&Ys(e)}function Ks(e,t,r){return r(function(){Gs(t)&&Ys(e)})}function Gs(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!mt(e,r)}catch{return!0}}function Ys(e){var t=Bt(e,1);t!==null&&vt(t,e,1,-1)}function Xs(e){var t=Ct();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Pn,lastRenderedState:e},t.queue=e,e=e.dispatch=mp.bind(null,ye,e),[t.memoizedState,e]}function bn(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function Zs(){return ct().memoizedState}function Pl(e,t,r,n){var l=Ct();ye.flags|=e,l.memoizedState=bn(1|t,r,void 0,n===void 0?null:n)}function bl(e,t,r,n){var l=ct();n=n===void 0?null:n;var a=void 0;if(be!==null){var s=be.memoizedState;if(a=s.destroy,n!==null&&oa(n,s.deps)){l.memoizedState=bn(t,r,a,n);return}}ye.flags|=e,l.memoizedState=bn(1|t,r,a,n)}function Js(e,t){return Pl(8390656,8,e,t)}function pa(e,t){return bl(2048,8,e,t)}function ec(e,t){return bl(4,2,e,t)}function tc(e,t){return bl(4,4,e,t)}function rc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function nc(e,t,r){return r=r!=null?r.concat([e]):null,bl(4,4,rc.bind(null,t,e),r)}function fa(){}function lc(e,t){var r=ct();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&oa(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function ic(e,t){var r=ct();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&oa(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function ac(e,t,r){return(pr&21)===0?(e.baseState&&(e.baseState=!1,Ge=!0),e.memoizedState=r):(mt(r,t)||(r=zo(),ye.lanes|=r,fr|=r,e.baseState=!0),t)}function pp(e,t){var r=ue;ue=r!==0&&4>r?r:4,e(!0);var n=aa.transition;aa.transition={};try{e(!1),t()}finally{ue=r,aa.transition=n}}function oc(){return ct().memoizedState}function fp(e,t,r){var n=Zt(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},sc(e))cc(t,r);else if(r=Fs(e,t,r,n),r!==null){var l=$e();vt(r,e,n,l),uc(r,t,n)}}function mp(e,t,r){var n=Zt(e),l={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(sc(e))cc(t,l);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,d=a(s,r);if(l.hasEagerState=!0,l.eagerState=d,mt(d,s)){var p=t.interleaved;p===null?(l.next=l,ea(t)):(l.next=p.next,p.next=l),t.interleaved=l;return}}catch{}finally{}r=Fs(e,t,l,n),r!==null&&(l=$e(),vt(r,e,n,l),uc(r,t,n))}}function sc(e){var t=e.alternate;return e===ye||t!==null&&t===ye}function cc(e,t){Sn=Cl=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function uc(e,t,r){if((r&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,hi(e,r)}}var El={readContext:st,useCallback:De,useContext:De,useEffect:De,useImperativeHandle:De,useInsertionEffect:De,useLayoutEffect:De,useMemo:De,useReducer:De,useRef:De,useState:De,useDebugValue:De,useDeferredValue:De,useTransition:De,useMutableSource:De,useSyncExternalStore:De,useId:De,unstable_isNewReconciler:!1},hp={readContext:st,useCallback:function(e,t){return Ct().memoizedState=[e,t===void 0?null:t],e},useContext:st,useEffect:Js,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,Pl(4194308,4,rc.bind(null,t,e),r)},useLayoutEffect:function(e,t){return Pl(4194308,4,e,t)},useInsertionEffect:function(e,t){return Pl(4,2,e,t)},useMemo:function(e,t){var r=Ct();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=Ct();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=fp.bind(null,ye,e),[n.memoizedState,e]},useRef:function(e){var t=Ct();return e={current:e},t.memoizedState=e},useState:Xs,useDebugValue:fa,useDeferredValue:function(e){return Ct().memoizedState=e},useTransition:function(){var e=Xs(!1),t=e[0];return e=pp.bind(null,e[1]),Ct().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=ye,l=Ct();if(xe){if(r===void 0)throw Error(c(407));r=r()}else{if(r=t(),_e===null)throw Error(c(349));(pr&30)!==0||Vs(n,t,r)}l.memoizedState=r;var a={value:r,getSnapshot:t};return l.queue=a,Js(Ks.bind(null,n,a,e),[e]),n.flags|=2048,bn(9,Qs.bind(null,n,a,r,t),void 0,null),r},useId:function(){var e=Ct(),t=_e.identifierPrefix;if(xe){var r=_t,n=Mt;r=(n&~(1<<32-ft(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=Cn++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=dp++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},xp={readContext:st,useCallback:lc,useContext:st,useEffect:pa,useImperativeHandle:nc,useInsertionEffect:ec,useLayoutEffect:tc,useMemo:ic,useReducer:ua,useRef:Zs,useState:function(){return ua(Pn)},useDebugValue:fa,useDeferredValue:function(e){var t=ct();return ac(t,be.memoizedState,e)},useTransition:function(){var e=ua(Pn)[0],t=ct().memoizedState;return[e,t]},useMutableSource:Hs,useSyncExternalStore:qs,useId:oc,unstable_isNewReconciler:!1},gp={readContext:st,useCallback:lc,useContext:st,useEffect:pa,useImperativeHandle:nc,useInsertionEffect:ec,useLayoutEffect:tc,useMemo:ic,useReducer:da,useRef:Zs,useState:function(){return da(Pn)},useDebugValue:fa,useDeferredValue:function(e){var t=ct();return be===null?t.memoizedState=e:ac(t,be.memoizedState,e)},useTransition:function(){var e=da(Pn)[0],t=ct().memoizedState;return[e,t]},useMutableSource:Hs,useSyncExternalStore:qs,useId:oc,unstable_isNewReconciler:!1};function xt(e,t){if(e&&e.defaultProps){t=D({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function ma(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:D({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Rl={isMounted:function(e){return(e=e._reactInternals)?ir(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=$e(),l=Zt(e),a=Lt(n,l);a.payload=t,r!=null&&(a.callback=r),t=Kt(e,a,l),t!==null&&(vt(t,e,l,n),kl(t,e,l))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=$e(),l=Zt(e),a=Lt(n,l);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=Kt(e,a,l),t!==null&&(vt(t,e,l,n),kl(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=$e(),n=Zt(e),l=Lt(r,n);l.tag=2,t!=null&&(l.callback=t),t=Kt(e,l,n),t!==null&&(vt(t,e,n,r),kl(t,e,n))}};function dc(e,t,r,n,l,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,a,s):t.prototype&&t.prototype.isPureReactComponent?!fn(r,n)||!fn(l,a):!0}function pc(e,t,r){var n=!1,l=qt,a=t.contextType;return typeof a=="object"&&a!==null?a=st(a):(l=Ke(t)?or:ze.current,n=t.contextTypes,a=(n=n!=null)?Lr(e,l):qt),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Rl,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=a),t}function fc(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&Rl.enqueueReplaceState(t,t.state,null)}function ha(e,t,r,n){var l=e.stateNode;l.props=r,l.state=e.memoizedState,l.refs={},ta(e);var a=t.contextType;typeof a=="object"&&a!==null?l.context=st(a):(a=Ke(t)?or:ze.current,l.context=Lr(e,a)),l.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(ma(e,t,a,r),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Rl.enqueueReplaceState(l,l.state,null),jl(e,r,l,n),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Ur(e,t){try{var r="",n=t;do r+=re(n),n=n.return;while(n);var l=r}catch(a){l=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:l,digest:null}}function xa(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function ga(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var yp=typeof WeakMap=="function"?WeakMap:Map;function mc(e,t,r){r=Lt(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){zl||(zl=!0,Ba=n),ga(e,t)},r}function hc(e,t,r){r=Lt(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var l=t.value;r.payload=function(){return n(l)},r.callback=function(){ga(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){ga(e,t),typeof n!="function"&&(Yt===null?Yt=new Set([this]):Yt.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),r}function xc(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new yp;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(r)||(l.add(r),e=Bp.bind(null,e,t,r),t.then(e,e))}function gc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function yc(e,t,r,n,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=Lt(-1,1),t.tag=2,Kt(r,t,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var vp=oe.ReactCurrentOwner,Ge=!1;function We(e,t,r,n){t.child=e===null?Os(t,null,r,n):Dr(t,e.child,r,n)}function vc(e,t,r,n,l){r=r.render;var a=t.ref;return Fr(t,l),n=sa(e,t,r,n,a,l),r=ca(),e!==null&&!Ge?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Tt(e,t,l)):(xe&&r&&qi(t),t.flags|=1,We(e,t,n,l),t.child)}function wc(e,t,r,n,l){if(e===null){var a=r.type;return typeof a=="function"&&!Fa(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,kc(e,t,a,n,l)):(e=Wl(r.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&l)===0){var s=a.memoizedProps;if(r=r.compare,r=r!==null?r:fn,r(s,n)&&e.ref===t.ref)return Tt(e,t,l)}return t.flags|=1,e=er(a,n),e.ref=t.ref,e.return=t,t.child=e}function kc(e,t,r,n,l){if(e!==null){var a=e.memoizedProps;if(fn(a,n)&&e.ref===t.ref)if(Ge=!1,t.pendingProps=n=a,(e.lanes&l)!==0)(e.flags&131072)!==0&&(Ge=!0);else return t.lanes=e.lanes,Tt(e,t,l)}return ya(e,t,r,n,l)}function jc(e,t,r){var n=t.pendingProps,l=n.children,a=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},pe($r,lt),lt|=r;else{if((r&1073741824)===0)return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,pe($r,lt),lt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:r,pe($r,lt),lt|=n}else a!==null?(n=a.baseLanes|r,t.memoizedState=null):n=r,pe($r,lt),lt|=n;return We(e,t,l,r),t.child}function Nc(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function ya(e,t,r,n,l){var a=Ke(r)?or:ze.current;return a=Lr(t,a),Fr(t,l),r=sa(e,t,r,n,a,l),n=ca(),e!==null&&!Ge?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Tt(e,t,l)):(xe&&n&&qi(t),t.flags|=1,We(e,t,r,l),t.child)}function Sc(e,t,r,n,l){if(Ke(r)){var a=!0;fl(t)}else a=!1;if(Fr(t,l),t.stateNode===null)_l(e,t),pc(t,r,n),ha(t,r,n,l),n=!0;else if(e===null){var s=t.stateNode,d=t.memoizedProps;s.props=d;var p=s.context,w=r.contextType;typeof w=="object"&&w!==null?w=st(w):(w=Ke(r)?or:ze.current,w=Lr(t,w));var P=r.getDerivedStateFromProps,b=typeof P=="function"||typeof s.getSnapshotBeforeUpdate=="function";b||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(d!==n||p!==w)&&fc(t,s,n,w),Qt=!1;var S=t.memoizedState;s.state=S,jl(t,n,s,l),p=t.memoizedState,d!==n||S!==p||Qe.current||Qt?(typeof P=="function"&&(ma(t,r,P,n),p=t.memoizedState),(d=Qt||dc(t,r,d,n,S,p,w))?(b||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=p),s.props=n,s.state=p,s.context=w,n=d):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{s=t.stateNode,As(e,t),d=t.memoizedProps,w=t.type===t.elementType?d:xt(t.type,d),s.props=w,b=t.pendingProps,S=s.context,p=r.contextType,typeof p=="object"&&p!==null?p=st(p):(p=Ke(r)?or:ze.current,p=Lr(t,p));var I=r.getDerivedStateFromProps;(P=typeof I=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(d!==b||S!==p)&&fc(t,s,n,p),Qt=!1,S=t.memoizedState,s.state=S,jl(t,n,s,l);var O=t.memoizedState;d!==b||S!==O||Qe.current||Qt?(typeof I=="function"&&(ma(t,r,I,n),O=t.memoizedState),(w=Qt||dc(t,r,w,n,S,O,p)||!1)?(P||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,O,p),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,O,p)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||d===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=O),s.props=n,s.state=O,s.context=p,n=w):(typeof s.componentDidUpdate!="function"||d===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),n=!1)}return va(e,t,r,n,a,l)}function va(e,t,r,n,l,a){Nc(e,t);var s=(t.flags&128)!==0;if(!n&&!s)return l&&Rs(t,r,!1),Tt(e,t,a);n=t.stateNode,vp.current=t;var d=s&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&s?(t.child=Dr(t,e.child,null,a),t.child=Dr(t,null,d,a)):We(e,t,d,a),t.memoizedState=n.state,l&&Rs(t,r,!0),t.child}function Cc(e){var t=e.stateNode;t.pendingContext?bs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&bs(e,t.context,!1),ra(e,t.containerInfo)}function Pc(e,t,r,n,l){return zr(),Gi(l),t.flags|=256,We(e,t,r,n),t.child}var wa={dehydrated:null,treeContext:null,retryLane:0};function ka(e){return{baseLanes:e,cachePool:null,transitions:null}}function bc(e,t,r){var n=t.pendingProps,l=ge.current,a=!1,s=(t.flags&128)!==0,d;if((d=s)||(d=e!==null&&e.memoizedState===null?!1:(l&2)!==0),d?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),pe(ge,l&1),e===null)return Ki(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(s=n.children,e=n.fallback,a?(n=t.mode,a=t.child,s={mode:"hidden",children:s},(n&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=s):a=$l(s,n,0,null),e=gr(e,n,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=ka(r),t.memoizedState=wa,e):ja(t,s));if(l=e.memoizedState,l!==null&&(d=l.dehydrated,d!==null))return wp(e,t,s,n,d,l,r);if(a){a=n.fallback,s=t.mode,l=e.child,d=l.sibling;var p={mode:"hidden",children:n.children};return(s&1)===0&&t.child!==l?(n=t.child,n.childLanes=0,n.pendingProps=p,t.deletions=null):(n=er(l,p),n.subtreeFlags=l.subtreeFlags&14680064),d!==null?a=er(d,a):(a=gr(a,s,r,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,n=a,a=t.child,s=e.child.memoizedState,s=s===null?ka(r):{baseLanes:s.baseLanes|r,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~r,t.memoizedState=wa,n}return a=e.child,e=a.sibling,n=er(a,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function ja(e,t){return t=$l({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ml(e,t,r,n){return n!==null&&Gi(n),Dr(t,e.child,null,r),e=ja(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function wp(e,t,r,n,l,a,s){if(r)return t.flags&256?(t.flags&=-257,n=xa(Error(c(422))),Ml(e,t,s,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=n.fallback,l=t.mode,n=$l({mode:"visible",children:n.children},l,0,null),a=gr(a,l,s,null),a.flags|=2,n.return=t,a.return=t,n.sibling=a,t.child=n,(t.mode&1)!==0&&Dr(t,e.child,null,s),t.child.memoizedState=ka(s),t.memoizedState=wa,a);if((t.mode&1)===0)return Ml(e,t,s,null);if(l.data==="$!"){if(n=l.nextSibling&&l.nextSibling.dataset,n)var d=n.dgst;return n=d,a=Error(c(419)),n=xa(a,n,void 0),Ml(e,t,s,n)}if(d=(s&e.childLanes)!==0,Ge||d){if(n=_e,n!==null){switch(s&-s){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(n.suspendedLanes|s))!==0?0:l,l!==0&&l!==a.retryLane&&(a.retryLane=l,Bt(e,l),vt(n,e,l,-1))}return Oa(),n=xa(Error(c(421))),Ml(e,t,s,n)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Lp.bind(null,e),l._reactRetry=t,null):(e=a.treeContext,nt=$t(l.nextSibling),rt=t,xe=!0,ht=null,e!==null&&(at[ot++]=Mt,at[ot++]=_t,at[ot++]=sr,Mt=e.id,_t=e.overflow,sr=t),t=ja(t,n.children),t.flags|=4096,t)}function Ec(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Ji(e.return,t,r)}function Na(e,t,r,n,l){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:l}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=r,a.tailMode=l)}function Rc(e,t,r){var n=t.pendingProps,l=n.revealOrder,a=n.tail;if(We(e,t,n.children,r),n=ge.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ec(e,r,t);else if(e.tag===19)Ec(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(pe(ge,n),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(r=t.child,l=null;r!==null;)e=r.alternate,e!==null&&Nl(e)===null&&(l=r),r=r.sibling;r=l,r===null?(l=t.child,t.child=null):(l=r.sibling,r.sibling=null),Na(t,!1,l,r,a);break;case"backwards":for(r=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Nl(e)===null){t.child=l;break}e=l.sibling,l.sibling=r,r=l,l=e}Na(t,!0,r,null,a);break;case"together":Na(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function _l(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Tt(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),fr|=t.lanes,(r&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,r=er(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=er(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function kp(e,t,r){switch(t.tag){case 3:Cc(t),zr();break;case 5:$s(t);break;case 1:Ke(t.type)&&fl(t);break;case 4:ra(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,l=t.memoizedProps.value;pe(vl,n._currentValue),n._currentValue=l;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(pe(ge,ge.current&1),t.flags|=128,null):(r&t.child.childLanes)!==0?bc(e,t,r):(pe(ge,ge.current&1),e=Tt(e,t,r),e!==null?e.sibling:null);pe(ge,ge.current&1);break;case 19:if(n=(r&t.childLanes)!==0,(e.flags&128)!==0){if(n)return Rc(e,t,r);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),pe(ge,ge.current),n)break;return null;case 22:case 23:return t.lanes=0,jc(e,t,r)}return Tt(e,t,r)}var Mc,Sa,_c,Bc;Mc=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},Sa=function(){},_c=function(e,t,r,n){var l=e.memoizedProps;if(l!==n){e=t.stateNode,dr(St.current);var a=null;switch(r){case"input":l=Jl(e,l),n=Jl(e,n),a=[];break;case"select":l=D({},l,{value:void 0}),n=D({},n,{value:void 0}),a=[];break;case"textarea":l=ri(e,l),n=ri(e,n),a=[];break;default:typeof l.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=ul)}li(r,n);var s;r=null;for(w in l)if(!n.hasOwnProperty(w)&&l.hasOwnProperty(w)&&l[w]!=null)if(w==="style"){var d=l[w];for(s in d)d.hasOwnProperty(s)&&(r||(r={}),r[s]="")}else w!=="dangerouslySetInnerHTML"&&w!=="children"&&w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&w!=="autoFocus"&&(m.hasOwnProperty(w)?a||(a=[]):(a=a||[]).push(w,null));for(w in n){var p=n[w];if(d=l!=null?l[w]:void 0,n.hasOwnProperty(w)&&p!==d&&(p!=null||d!=null))if(w==="style")if(d){for(s in d)!d.hasOwnProperty(s)||p&&p.hasOwnProperty(s)||(r||(r={}),r[s]="");for(s in p)p.hasOwnProperty(s)&&d[s]!==p[s]&&(r||(r={}),r[s]=p[s])}else r||(a||(a=[]),a.push(w,r)),r=p;else w==="dangerouslySetInnerHTML"?(p=p?p.__html:void 0,d=d?d.__html:void 0,p!=null&&d!==p&&(a=a||[]).push(w,p)):w==="children"?typeof p!="string"&&typeof p!="number"||(a=a||[]).push(w,""+p):w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&(m.hasOwnProperty(w)?(p!=null&&w==="onScroll"&&fe("scroll",e),a||d===p||(a=[])):(a=a||[]).push(w,p))}r&&(a=a||[]).push("style",r);var w=a;(t.updateQueue=w)&&(t.flags|=4)}},Bc=function(e,t,r,n){r!==n&&(t.flags|=4)};function En(e,t){if(!xe)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var l=e.child;l!==null;)r|=l.lanes|l.childLanes,n|=l.subtreeFlags&14680064,n|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)r|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function jp(e,t,r){var n=t.pendingProps;switch(Vi(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return Ke(t.type)&&pl(),Oe(t),null;case 3:return n=t.stateNode,Ar(),me(Qe),me(ze),ia(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(gl(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ht!==null&&(Ia(ht),ht=null))),Sa(e,t),Oe(t),null;case 5:na(t);var l=dr(Nn.current);if(r=t.type,e!==null&&t.stateNode!=null)_c(e,t,r,n,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Oe(t),null}if(e=dr(St.current),gl(t)){n=t.stateNode,r=t.type;var a=t.memoizedProps;switch(n[Nt]=t,n[yn]=a,e=(t.mode&1)!==0,r){case"dialog":fe("cancel",n),fe("close",n);break;case"iframe":case"object":case"embed":fe("load",n);break;case"video":case"audio":for(l=0;l<hn.length;l++)fe(hn[l],n);break;case"source":fe("error",n);break;case"img":case"image":case"link":fe("error",n),fe("load",n);break;case"details":fe("toggle",n);break;case"input":po(n,a),fe("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},fe("invalid",n);break;case"textarea":ho(n,a),fe("invalid",n)}li(r,a),l=null;for(var s in a)if(a.hasOwnProperty(s)){var d=a[s];s==="children"?typeof d=="string"?n.textContent!==d&&(a.suppressHydrationWarning!==!0&&cl(n.textContent,d,e),l=["children",d]):typeof d=="number"&&n.textContent!==""+d&&(a.suppressHydrationWarning!==!0&&cl(n.textContent,d,e),l=["children",""+d]):m.hasOwnProperty(s)&&d!=null&&s==="onScroll"&&fe("scroll",n)}switch(r){case"input":An(n),mo(n,a,!0);break;case"textarea":An(n),go(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=ul)}n=l,t.updateQueue=n,n!==null&&(t.flags|=4)}else{s=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=yo(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=s.createElement(r,{is:n.is}):(e=s.createElement(r),r==="select"&&(s=e,n.multiple?s.multiple=!0:n.size&&(s.size=n.size))):e=s.createElementNS(e,r),e[Nt]=t,e[yn]=n,Mc(e,t,!1,!1),t.stateNode=e;e:{switch(s=ii(r,n),r){case"dialog":fe("cancel",e),fe("close",e),l=n;break;case"iframe":case"object":case"embed":fe("load",e),l=n;break;case"video":case"audio":for(l=0;l<hn.length;l++)fe(hn[l],e);l=n;break;case"source":fe("error",e),l=n;break;case"img":case"image":case"link":fe("error",e),fe("load",e),l=n;break;case"details":fe("toggle",e),l=n;break;case"input":po(e,n),l=Jl(e,n),fe("invalid",e);break;case"option":l=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},l=D({},n,{value:void 0}),fe("invalid",e);break;case"textarea":ho(e,n),l=ri(e,n),fe("invalid",e);break;default:l=n}li(r,l),d=l;for(a in d)if(d.hasOwnProperty(a)){var p=d[a];a==="style"?ko(e,p):a==="dangerouslySetInnerHTML"?(p=p?p.__html:void 0,p!=null&&vo(e,p)):a==="children"?typeof p=="string"?(r!=="textarea"||p!=="")&&Gr(e,p):typeof p=="number"&&Gr(e,""+p):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(m.hasOwnProperty(a)?p!=null&&a==="onScroll"&&fe("scroll",e):p!=null&&ee(e,a,p,s))}switch(r){case"input":An(e),mo(e,n,!1);break;case"textarea":An(e),go(e);break;case"option":n.value!=null&&e.setAttribute("value",""+ce(n.value));break;case"select":e.multiple=!!n.multiple,a=n.value,a!=null?kr(e,!!n.multiple,a,!1):n.defaultValue!=null&&kr(e,!!n.multiple,n.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=ul)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Oe(t),null;case 6:if(e&&t.stateNode!=null)Bc(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(c(166));if(r=dr(Nn.current),dr(St.current),gl(t)){if(n=t.stateNode,r=t.memoizedProps,n[Nt]=t,(a=n.nodeValue!==r)&&(e=rt,e!==null))switch(e.tag){case 3:cl(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&cl(n.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[Nt]=t,t.stateNode=n}return Oe(t),null;case 13:if(me(ge),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(xe&&nt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Is(),zr(),t.flags|=98560,a=!1;else if(a=gl(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(c(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(c(317));a[Nt]=t}else zr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Oe(t),a=!1}else ht!==null&&(Ia(ht),ht=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ge.current&1)!==0?Ee===0&&(Ee=3):Oa())),t.updateQueue!==null&&(t.flags|=4),Oe(t),null);case 4:return Ar(),Sa(e,t),e===null&&xn(t.stateNode.containerInfo),Oe(t),null;case 10:return Zi(t.type._context),Oe(t),null;case 17:return Ke(t.type)&&pl(),Oe(t),null;case 19:if(me(ge),a=t.memoizedState,a===null)return Oe(t),null;if(n=(t.flags&128)!==0,s=a.rendering,s===null)if(n)En(a,!1);else{if(Ee!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Nl(e),s!==null){for(t.flags|=128,En(a,!1),n=s.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)a=r,e=n,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return pe(ge,ge.current&1|2),t.child}e=e.sibling}a.tail!==null&&Ne()>Hr&&(t.flags|=128,n=!0,En(a,!1),t.lanes=4194304)}else{if(!n)if(e=Nl(s),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),En(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!xe)return Oe(t),null}else 2*Ne()-a.renderingStartTime>Hr&&r!==1073741824&&(t.flags|=128,n=!0,En(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(r=a.last,r!==null?r.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Ne(),t.sibling=null,r=ge.current,pe(ge,n?r&1|2:r&1),t):(Oe(t),null);case 22:case 23:return Da(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(lt&1073741824)!==0&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),null;case 24:return null;case 25:return null}throw Error(c(156,t.tag))}function Np(e,t){switch(Vi(t),t.tag){case 1:return Ke(t.type)&&pl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ar(),me(Qe),me(ze),ia(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return na(t),null;case 13:if(me(ge),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));zr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return me(ge),null;case 4:return Ar(),null;case 10:return Zi(t.type._context),null;case 22:case 23:return Da(),null;case 24:return null;default:return null}}var Bl=!1,Fe=!1,Sp=typeof WeakSet=="function"?WeakSet:Set,z=null;function Wr(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){ke(e,t,n)}else r.current=null}function Ca(e,t,r){try{r()}catch(n){ke(e,t,n)}}var Lc=!1;function Cp(e,t){if(Di=Zn,e=ds(),Ri(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var l=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var s=0,d=-1,p=-1,w=0,P=0,b=e,S=null;t:for(;;){for(var I;b!==r||l!==0&&b.nodeType!==3||(d=s+l),b!==a||n!==0&&b.nodeType!==3||(p=s+n),b.nodeType===3&&(s+=b.nodeValue.length),(I=b.firstChild)!==null;)S=b,b=I;for(;;){if(b===e)break t;if(S===r&&++w===l&&(d=s),S===a&&++P===n&&(p=s),(I=b.nextSibling)!==null)break;b=S,S=b.parentNode}b=I}r=d===-1||p===-1?null:{start:d,end:p}}else r=null}r=r||{start:0,end:0}}else r=null;for(Oi={focusedElem:e,selectionRange:r},Zn=!1,z=t;z!==null;)if(t=z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,z=e;else for(;z!==null;){t=z;try{var O=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(O!==null){var F=O.memoizedProps,Se=O.memoizedState,y=t.stateNode,h=y.getSnapshotBeforeUpdate(t.elementType===t.type?F:xt(t.type,F),Se);y.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var v=t.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(c(163))}}catch(M){ke(t,t.return,M)}if(e=t.sibling,e!==null){e.return=t.return,z=e;break}z=t.return}return O=Lc,Lc=!1,O}function Rn(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var l=n=n.next;do{if((l.tag&e)===e){var a=l.destroy;l.destroy=void 0,a!==void 0&&Ca(t,r,a)}l=l.next}while(l!==n)}}function Ll(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function Pa(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function Tc(e){var t=e.alternate;t!==null&&(e.alternate=null,Tc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Nt],delete t[yn],delete t[Wi],delete t[op],delete t[sp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ic(e){return e.tag===5||e.tag===3||e.tag===4}function zc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ic(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ba(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=ul));else if(n!==4&&(e=e.child,e!==null))for(ba(e,t,r),e=e.sibling;e!==null;)ba(e,t,r),e=e.sibling}function Ea(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(Ea(e,t,r),e=e.sibling;e!==null;)Ea(e,t,r),e=e.sibling}var Le=null,gt=!1;function Gt(e,t,r){for(r=r.child;r!==null;)Dc(e,t,r),r=r.sibling}function Dc(e,t,r){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(Vn,r)}catch{}switch(r.tag){case 5:Fe||Wr(r,t);case 6:var n=Le,l=gt;Le=null,Gt(e,t,r),Le=n,gt=l,Le!==null&&(gt?(e=Le,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Le.removeChild(r.stateNode));break;case 18:Le!==null&&(gt?(e=Le,r=r.stateNode,e.nodeType===8?Ui(e.parentNode,r):e.nodeType===1&&Ui(e,r),on(e)):Ui(Le,r.stateNode));break;case 4:n=Le,l=gt,Le=r.stateNode.containerInfo,gt=!0,Gt(e,t,r),Le=n,gt=l;break;case 0:case 11:case 14:case 15:if(!Fe&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){l=n=n.next;do{var a=l,s=a.destroy;a=a.tag,s!==void 0&&((a&2)!==0||(a&4)!==0)&&Ca(r,t,s),l=l.next}while(l!==n)}Gt(e,t,r);break;case 1:if(!Fe&&(Wr(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(d){ke(r,t,d)}Gt(e,t,r);break;case 21:Gt(e,t,r);break;case 22:r.mode&1?(Fe=(n=Fe)||r.memoizedState!==null,Gt(e,t,r),Fe=n):Gt(e,t,r);break;default:Gt(e,t,r)}}function Oc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Sp),t.forEach(function(n){var l=Tp.bind(null,e,n);r.has(n)||(r.add(n),n.then(l,l))})}}function yt(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var l=r[n];try{var a=e,s=t,d=s;e:for(;d!==null;){switch(d.tag){case 5:Le=d.stateNode,gt=!1;break e;case 3:Le=d.stateNode.containerInfo,gt=!0;break e;case 4:Le=d.stateNode.containerInfo,gt=!0;break e}d=d.return}if(Le===null)throw Error(c(160));Dc(a,s,l),Le=null,gt=!1;var p=l.alternate;p!==null&&(p.return=null),l.return=null}catch(w){ke(l,t,w)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Fc(t,e),t=t.sibling}function Fc(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(yt(t,e),Pt(e),n&4){try{Rn(3,e,e.return),Ll(3,e)}catch(F){ke(e,e.return,F)}try{Rn(5,e,e.return)}catch(F){ke(e,e.return,F)}}break;case 1:yt(t,e),Pt(e),n&512&&r!==null&&Wr(r,r.return);break;case 5:if(yt(t,e),Pt(e),n&512&&r!==null&&Wr(r,r.return),e.flags&32){var l=e.stateNode;try{Gr(l,"")}catch(F){ke(e,e.return,F)}}if(n&4&&(l=e.stateNode,l!=null)){var a=e.memoizedProps,s=r!==null?r.memoizedProps:a,d=e.type,p=e.updateQueue;if(e.updateQueue=null,p!==null)try{d==="input"&&a.type==="radio"&&a.name!=null&&fo(l,a),ii(d,s);var w=ii(d,a);for(s=0;s<p.length;s+=2){var P=p[s],b=p[s+1];P==="style"?ko(l,b):P==="dangerouslySetInnerHTML"?vo(l,b):P==="children"?Gr(l,b):ee(l,P,b,w)}switch(d){case"input":ei(l,a);break;case"textarea":xo(l,a);break;case"select":var S=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!a.multiple;var I=a.value;I!=null?kr(l,!!a.multiple,I,!1):S!==!!a.multiple&&(a.defaultValue!=null?kr(l,!!a.multiple,a.defaultValue,!0):kr(l,!!a.multiple,a.multiple?[]:"",!1))}l[yn]=a}catch(F){ke(e,e.return,F)}}break;case 6:if(yt(t,e),Pt(e),n&4){if(e.stateNode===null)throw Error(c(162));l=e.stateNode,a=e.memoizedProps;try{l.nodeValue=a}catch(F){ke(e,e.return,F)}}break;case 3:if(yt(t,e),Pt(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{on(t.containerInfo)}catch(F){ke(e,e.return,F)}break;case 4:yt(t,e),Pt(e);break;case 13:yt(t,e),Pt(e),l=e.child,l.flags&8192&&(a=l.memoizedState!==null,l.stateNode.isHidden=a,!a||l.alternate!==null&&l.alternate.memoizedState!==null||(_a=Ne())),n&4&&Oc(e);break;case 22:if(P=r!==null&&r.memoizedState!==null,e.mode&1?(Fe=(w=Fe)||P,yt(t,e),Fe=w):yt(t,e),Pt(e),n&8192){if(w=e.memoizedState!==null,(e.stateNode.isHidden=w)&&!P&&(e.mode&1)!==0)for(z=e,P=e.child;P!==null;){for(b=z=P;z!==null;){switch(S=z,I=S.child,S.tag){case 0:case 11:case 14:case 15:Rn(4,S,S.return);break;case 1:Wr(S,S.return);var O=S.stateNode;if(typeof O.componentWillUnmount=="function"){n=S,r=S.return;try{t=n,O.props=t.memoizedProps,O.state=t.memoizedState,O.componentWillUnmount()}catch(F){ke(n,r,F)}}break;case 5:Wr(S,S.return);break;case 22:if(S.memoizedState!==null){Wc(b);continue}}I!==null?(I.return=S,z=I):Wc(b)}P=P.sibling}e:for(P=null,b=e;;){if(b.tag===5){if(P===null){P=b;try{l=b.stateNode,w?(a=l.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(d=b.stateNode,p=b.memoizedProps.style,s=p!=null&&p.hasOwnProperty("display")?p.display:null,d.style.display=wo("display",s))}catch(F){ke(e,e.return,F)}}}else if(b.tag===6){if(P===null)try{b.stateNode.nodeValue=w?"":b.memoizedProps}catch(F){ke(e,e.return,F)}}else if((b.tag!==22&&b.tag!==23||b.memoizedState===null||b===e)&&b.child!==null){b.child.return=b,b=b.child;continue}if(b===e)break e;for(;b.sibling===null;){if(b.return===null||b.return===e)break e;P===b&&(P=null),b=b.return}P===b&&(P=null),b.sibling.return=b.return,b=b.sibling}}break;case 19:yt(t,e),Pt(e),n&4&&Oc(e);break;case 21:break;default:yt(t,e),Pt(e)}}function Pt(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(Ic(r)){var n=r;break e}r=r.return}throw Error(c(160))}switch(n.tag){case 5:var l=n.stateNode;n.flags&32&&(Gr(l,""),n.flags&=-33);var a=zc(e);Ea(e,a,l);break;case 3:case 4:var s=n.stateNode.containerInfo,d=zc(e);ba(e,d,s);break;default:throw Error(c(161))}}catch(p){ke(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pp(e,t,r){z=e,Ac(e)}function Ac(e,t,r){for(var n=(e.mode&1)!==0;z!==null;){var l=z,a=l.child;if(l.tag===22&&n){var s=l.memoizedState!==null||Bl;if(!s){var d=l.alternate,p=d!==null&&d.memoizedState!==null||Fe;d=Bl;var w=Fe;if(Bl=s,(Fe=p)&&!w)for(z=l;z!==null;)s=z,p=s.child,s.tag===22&&s.memoizedState!==null?$c(l):p!==null?(p.return=s,z=p):$c(l);for(;a!==null;)z=a,Ac(a),a=a.sibling;z=l,Bl=d,Fe=w}Uc(e)}else(l.subtreeFlags&8772)!==0&&a!==null?(a.return=l,z=a):Uc(e)}}function Uc(e){for(;z!==null;){var t=z;if((t.flags&8772)!==0){var r=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Fe||Ll(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Fe)if(r===null)n.componentDidMount();else{var l=t.elementType===t.type?r.memoizedProps:xt(t.type,r.memoizedProps);n.componentDidUpdate(l,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Ws(t,a,n);break;case 3:var s=t.updateQueue;if(s!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}Ws(t,s,r)}break;case 5:var d=t.stateNode;if(r===null&&t.flags&4){r=d;var p=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":p.autoFocus&&r.focus();break;case"img":p.src&&(r.src=p.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var w=t.alternate;if(w!==null){var P=w.memoizedState;if(P!==null){var b=P.dehydrated;b!==null&&on(b)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(c(163))}Fe||t.flags&512&&Pa(t)}catch(S){ke(t,t.return,S)}}if(t===e){z=null;break}if(r=t.sibling,r!==null){r.return=t.return,z=r;break}z=t.return}}function Wc(e){for(;z!==null;){var t=z;if(t===e){z=null;break}var r=t.sibling;if(r!==null){r.return=t.return,z=r;break}z=t.return}}function $c(e){for(;z!==null;){var t=z;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{Ll(4,t)}catch(p){ke(t,r,p)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var l=t.return;try{n.componentDidMount()}catch(p){ke(t,l,p)}}var a=t.return;try{Pa(t)}catch(p){ke(t,a,p)}break;case 5:var s=t.return;try{Pa(t)}catch(p){ke(t,s,p)}}}catch(p){ke(t,t.return,p)}if(t===e){z=null;break}var d=t.sibling;if(d!==null){d.return=t.return,z=d;break}z=t.return}}var bp=Math.ceil,Tl=oe.ReactCurrentDispatcher,Ra=oe.ReactCurrentOwner,ut=oe.ReactCurrentBatchConfig,te=0,_e=null,Ce=null,Te=0,lt=0,$r=Ht(0),Ee=0,Mn=null,fr=0,Il=0,Ma=0,_n=null,Ye=null,_a=0,Hr=1/0,It=null,zl=!1,Ba=null,Yt=null,Dl=!1,Xt=null,Ol=0,Bn=0,La=null,Fl=-1,Al=0;function $e(){return(te&6)!==0?Ne():Fl!==-1?Fl:Fl=Ne()}function Zt(e){return(e.mode&1)===0?1:(te&2)!==0&&Te!==0?Te&-Te:up.transition!==null?(Al===0&&(Al=zo()),Al):(e=ue,e!==0||(e=window.event,e=e===void 0?16:qo(e.type)),e)}function vt(e,t,r,n){if(50<Bn)throw Bn=0,La=null,Error(c(185));tn(e,r,n),((te&2)===0||e!==_e)&&(e===_e&&((te&2)===0&&(Il|=r),Ee===4&&Jt(e,Te)),Xe(e,n),r===1&&te===0&&(t.mode&1)===0&&(Hr=Ne()+500,ml&&Vt()))}function Xe(e,t){var r=e.callbackNode;ud(e,t);var n=Gn(e,e===_e?Te:0);if(n===0)r!==null&&Lo(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&Lo(r),t===1)e.tag===0?cp(qc.bind(null,e)):Ms(qc.bind(null,e)),ip(function(){(te&6)===0&&Vt()}),r=null;else{switch(Do(n)){case 1:r=pi;break;case 4:r=To;break;case 16:r=qn;break;case 536870912:r=Io;break;default:r=qn}r=Jc(r,Hc.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function Hc(e,t){if(Fl=-1,Al=0,(te&6)!==0)throw Error(c(327));var r=e.callbackNode;if(qr()&&e.callbackNode!==r)return null;var n=Gn(e,e===_e?Te:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Ul(e,n);else{t=n;var l=te;te|=2;var a=Qc();(_e!==e||Te!==t)&&(It=null,Hr=Ne()+500,hr(e,t));do try{Mp();break}catch(d){Vc(e,d)}while(!0);Xi(),Tl.current=a,te=l,Ce!==null?t=0:(_e=null,Te=0,t=Ee)}if(t!==0){if(t===2&&(l=fi(e),l!==0&&(n=l,t=Ta(e,l))),t===1)throw r=Mn,hr(e,0),Jt(e,n),Xe(e,Ne()),r;if(t===6)Jt(e,n);else{if(l=e.current.alternate,(n&30)===0&&!Ep(l)&&(t=Ul(e,n),t===2&&(a=fi(e),a!==0&&(n=a,t=Ta(e,a))),t===1))throw r=Mn,hr(e,0),Jt(e,n),Xe(e,Ne()),r;switch(e.finishedWork=l,e.finishedLanes=n,t){case 0:case 1:throw Error(c(345));case 2:xr(e,Ye,It);break;case 3:if(Jt(e,n),(n&130023424)===n&&(t=_a+500-Ne(),10<t)){if(Gn(e,0)!==0)break;if(l=e.suspendedLanes,(l&n)!==n){$e(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Ai(xr.bind(null,e,Ye,It),t);break}xr(e,Ye,It);break;case 4:if(Jt(e,n),(n&4194240)===n)break;for(t=e.eventTimes,l=-1;0<n;){var s=31-ft(n);a=1<<s,s=t[s],s>l&&(l=s),n&=~a}if(n=l,n=Ne()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*bp(n/1960))-n,10<n){e.timeoutHandle=Ai(xr.bind(null,e,Ye,It),n);break}xr(e,Ye,It);break;case 5:xr(e,Ye,It);break;default:throw Error(c(329))}}}return Xe(e,Ne()),e.callbackNode===r?Hc.bind(null,e):null}function Ta(e,t){var r=_n;return e.current.memoizedState.isDehydrated&&(hr(e,t).flags|=256),e=Ul(e,t),e!==2&&(t=Ye,Ye=r,t!==null&&Ia(t)),e}function Ia(e){Ye===null?Ye=e:Ye.push.apply(Ye,e)}function Ep(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var l=r[n],a=l.getSnapshot;l=l.value;try{if(!mt(a(),l))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Jt(e,t){for(t&=~Ma,t&=~Il,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-ft(t),n=1<<r;e[r]=-1,t&=~n}}function qc(e){if((te&6)!==0)throw Error(c(327));qr();var t=Gn(e,0);if((t&1)===0)return Xe(e,Ne()),null;var r=Ul(e,t);if(e.tag!==0&&r===2){var n=fi(e);n!==0&&(t=n,r=Ta(e,n))}if(r===1)throw r=Mn,hr(e,0),Jt(e,t),Xe(e,Ne()),r;if(r===6)throw Error(c(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,xr(e,Ye,It),Xe(e,Ne()),null}function za(e,t){var r=te;te|=1;try{return e(t)}finally{te=r,te===0&&(Hr=Ne()+500,ml&&Vt())}}function mr(e){Xt!==null&&Xt.tag===0&&(te&6)===0&&qr();var t=te;te|=1;var r=ut.transition,n=ue;try{if(ut.transition=null,ue=1,e)return e()}finally{ue=n,ut.transition=r,te=t,(te&6)===0&&Vt()}}function Da(){lt=$r.current,me($r)}function hr(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,lp(r)),Ce!==null)for(r=Ce.return;r!==null;){var n=r;switch(Vi(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&pl();break;case 3:Ar(),me(Qe),me(ze),ia();break;case 5:na(n);break;case 4:Ar();break;case 13:me(ge);break;case 19:me(ge);break;case 10:Zi(n.type._context);break;case 22:case 23:Da()}r=r.return}if(_e=e,Ce=e=er(e.current,null),Te=lt=t,Ee=0,Mn=null,Ma=Il=fr=0,Ye=_n=null,ur!==null){for(t=0;t<ur.length;t++)if(r=ur[t],n=r.interleaved,n!==null){r.interleaved=null;var l=n.next,a=r.pending;if(a!==null){var s=a.next;a.next=l,n.next=s}r.pending=n}ur=null}return e}function Vc(e,t){do{var r=Ce;try{if(Xi(),Sl.current=El,Cl){for(var n=ye.memoizedState;n!==null;){var l=n.queue;l!==null&&(l.pending=null),n=n.next}Cl=!1}if(pr=0,Me=be=ye=null,Sn=!1,Cn=0,Ra.current=null,r===null||r.return===null){Ee=1,Mn=t,Ce=null;break}e:{var a=e,s=r.return,d=r,p=t;if(t=Te,d.flags|=32768,p!==null&&typeof p=="object"&&typeof p.then=="function"){var w=p,P=d,b=P.tag;if((P.mode&1)===0&&(b===0||b===11||b===15)){var S=P.alternate;S?(P.updateQueue=S.updateQueue,P.memoizedState=S.memoizedState,P.lanes=S.lanes):(P.updateQueue=null,P.memoizedState=null)}var I=gc(s);if(I!==null){I.flags&=-257,yc(I,s,d,a,t),I.mode&1&&xc(a,w,t),t=I,p=w;var O=t.updateQueue;if(O===null){var F=new Set;F.add(p),t.updateQueue=F}else O.add(p);break e}else{if((t&1)===0){xc(a,w,t),Oa();break e}p=Error(c(426))}}else if(xe&&d.mode&1){var Se=gc(s);if(Se!==null){(Se.flags&65536)===0&&(Se.flags|=256),yc(Se,s,d,a,t),Gi(Ur(p,d));break e}}a=p=Ur(p,d),Ee!==4&&(Ee=2),_n===null?_n=[a]:_n.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var y=mc(a,p,t);Us(a,y);break e;case 1:d=p;var h=a.type,v=a.stateNode;if((a.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Yt===null||!Yt.has(v)))){a.flags|=65536,t&=-t,a.lanes|=t;var M=hc(a,d,t);Us(a,M);break e}}a=a.return}while(a!==null)}Gc(r)}catch(A){t=A,Ce===r&&r!==null&&(Ce=r=r.return);continue}break}while(!0)}function Qc(){var e=Tl.current;return Tl.current=El,e===null?El:e}function Oa(){(Ee===0||Ee===3||Ee===2)&&(Ee=4),_e===null||(fr&268435455)===0&&(Il&268435455)===0||Jt(_e,Te)}function Ul(e,t){var r=te;te|=2;var n=Qc();(_e!==e||Te!==t)&&(It=null,hr(e,t));do try{Rp();break}catch(l){Vc(e,l)}while(!0);if(Xi(),te=r,Tl.current=n,Ce!==null)throw Error(c(261));return _e=null,Te=0,Ee}function Rp(){for(;Ce!==null;)Kc(Ce)}function Mp(){for(;Ce!==null&&!td();)Kc(Ce)}function Kc(e){var t=Zc(e.alternate,e,lt);e.memoizedProps=e.pendingProps,t===null?Gc(e):Ce=t,Ra.current=null}function Gc(e){var t=e;do{var r=t.alternate;if(e=t.return,(t.flags&32768)===0){if(r=jp(r,t,lt),r!==null){Ce=r;return}}else{if(r=Np(r,t),r!==null){r.flags&=32767,Ce=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ee=6,Ce=null;return}}if(t=t.sibling,t!==null){Ce=t;return}Ce=t=e}while(t!==null);Ee===0&&(Ee=5)}function xr(e,t,r){var n=ue,l=ut.transition;try{ut.transition=null,ue=1,_p(e,t,r,n)}finally{ut.transition=l,ue=n}return null}function _p(e,t,r,n){do qr();while(Xt!==null);if((te&6)!==0)throw Error(c(327));r=e.finishedWork;var l=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(c(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(dd(e,a),e===_e&&(Ce=_e=null,Te=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||Dl||(Dl=!0,Jc(qn,function(){return qr(),null})),a=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||a){a=ut.transition,ut.transition=null;var s=ue;ue=1;var d=te;te|=4,Ra.current=null,Cp(e,r),Fc(r,e),Xd(Oi),Zn=!!Di,Oi=Di=null,e.current=r,Pp(r),rd(),te=d,ue=s,ut.transition=a}else e.current=r;if(Dl&&(Dl=!1,Xt=e,Ol=l),a=e.pendingLanes,a===0&&(Yt=null),id(r.stateNode),Xe(e,Ne()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)l=t[r],n(l.value,{componentStack:l.stack,digest:l.digest});if(zl)throw zl=!1,e=Ba,Ba=null,e;return(Ol&1)!==0&&e.tag!==0&&qr(),a=e.pendingLanes,(a&1)!==0?e===La?Bn++:(Bn=0,La=e):Bn=0,Vt(),null}function qr(){if(Xt!==null){var e=Do(Ol),t=ut.transition,r=ue;try{if(ut.transition=null,ue=16>e?16:e,Xt===null)var n=!1;else{if(e=Xt,Xt=null,Ol=0,(te&6)!==0)throw Error(c(331));var l=te;for(te|=4,z=e.current;z!==null;){var a=z,s=a.child;if((z.flags&16)!==0){var d=a.deletions;if(d!==null){for(var p=0;p<d.length;p++){var w=d[p];for(z=w;z!==null;){var P=z;switch(P.tag){case 0:case 11:case 15:Rn(8,P,a)}var b=P.child;if(b!==null)b.return=P,z=b;else for(;z!==null;){P=z;var S=P.sibling,I=P.return;if(Tc(P),P===w){z=null;break}if(S!==null){S.return=I,z=S;break}z=I}}}var O=a.alternate;if(O!==null){var F=O.child;if(F!==null){O.child=null;do{var Se=F.sibling;F.sibling=null,F=Se}while(F!==null)}}z=a}}if((a.subtreeFlags&2064)!==0&&s!==null)s.return=a,z=s;else e:for(;z!==null;){if(a=z,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Rn(9,a,a.return)}var y=a.sibling;if(y!==null){y.return=a.return,z=y;break e}z=a.return}}var h=e.current;for(z=h;z!==null;){s=z;var v=s.child;if((s.subtreeFlags&2064)!==0&&v!==null)v.return=s,z=v;else e:for(s=h;z!==null;){if(d=z,(d.flags&2048)!==0)try{switch(d.tag){case 0:case 11:case 15:Ll(9,d)}}catch(A){ke(d,d.return,A)}if(d===s){z=null;break e}var M=d.sibling;if(M!==null){M.return=d.return,z=M;break e}z=d.return}}if(te=l,Vt(),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(Vn,e)}catch{}n=!0}return n}finally{ue=r,ut.transition=t}}return!1}function Yc(e,t,r){t=Ur(r,t),t=mc(e,t,1),e=Kt(e,t,1),t=$e(),e!==null&&(tn(e,1,t),Xe(e,t))}function ke(e,t,r){if(e.tag===3)Yc(e,e,r);else for(;t!==null;){if(t.tag===3){Yc(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Yt===null||!Yt.has(n))){e=Ur(r,e),e=hc(t,e,1),t=Kt(t,e,1),e=$e(),t!==null&&(tn(t,1,e),Xe(t,e));break}}t=t.return}}function Bp(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=$e(),e.pingedLanes|=e.suspendedLanes&r,_e===e&&(Te&r)===r&&(Ee===4||Ee===3&&(Te&130023424)===Te&&500>Ne()-_a?hr(e,0):Ma|=r),Xe(e,t)}function Xc(e,t){t===0&&((e.mode&1)===0?t=1:(t=Kn,Kn<<=1,(Kn&130023424)===0&&(Kn=4194304)));var r=$e();e=Bt(e,t),e!==null&&(tn(e,t,r),Xe(e,r))}function Lp(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Xc(e,r)}function Tp(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(r=l.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(c(314))}n!==null&&n.delete(t),Xc(e,r)}var Zc;Zc=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||Qe.current)Ge=!0;else{if((e.lanes&r)===0&&(t.flags&128)===0)return Ge=!1,kp(e,t,r);Ge=(e.flags&131072)!==0}else Ge=!1,xe&&(t.flags&1048576)!==0&&_s(t,xl,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;_l(e,t),e=t.pendingProps;var l=Lr(t,ze.current);Fr(t,r),l=sa(null,t,n,e,l,r);var a=ca();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ke(n)?(a=!0,fl(t)):a=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,ta(t),l.updater=Rl,t.stateNode=l,l._reactInternals=t,ha(t,n,e,r),t=va(null,t,n,!0,a,r)):(t.tag=0,xe&&a&&qi(t),We(null,t,l,r),t=t.child),t;case 16:n=t.elementType;e:{switch(_l(e,t),e=t.pendingProps,l=n._init,n=l(n._payload),t.type=n,l=t.tag=zp(n),e=xt(n,e),l){case 0:t=ya(null,t,n,e,r);break e;case 1:t=Sc(null,t,n,e,r);break e;case 11:t=vc(null,t,n,e,r);break e;case 14:t=wc(null,t,n,xt(n.type,e),r);break e}throw Error(c(306,n,""))}return t;case 0:return n=t.type,l=t.pendingProps,l=t.elementType===n?l:xt(n,l),ya(e,t,n,l,r);case 1:return n=t.type,l=t.pendingProps,l=t.elementType===n?l:xt(n,l),Sc(e,t,n,l,r);case 3:e:{if(Cc(t),e===null)throw Error(c(387));n=t.pendingProps,a=t.memoizedState,l=a.element,As(e,t),jl(t,n,null,r);var s=t.memoizedState;if(n=s.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){l=Ur(Error(c(423)),t),t=Pc(e,t,n,r,l);break e}else if(n!==l){l=Ur(Error(c(424)),t),t=Pc(e,t,n,r,l);break e}else for(nt=$t(t.stateNode.containerInfo.firstChild),rt=t,xe=!0,ht=null,r=Os(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(zr(),n===l){t=Tt(e,t,r);break e}We(e,t,n,r)}t=t.child}return t;case 5:return $s(t),e===null&&Ki(t),n=t.type,l=t.pendingProps,a=e!==null?e.memoizedProps:null,s=l.children,Fi(n,l)?s=null:a!==null&&Fi(n,a)&&(t.flags|=32),Nc(e,t),We(e,t,s,r),t.child;case 6:return e===null&&Ki(t),null;case 13:return bc(e,t,r);case 4:return ra(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Dr(t,null,n,r):We(e,t,n,r),t.child;case 11:return n=t.type,l=t.pendingProps,l=t.elementType===n?l:xt(n,l),vc(e,t,n,l,r);case 7:return We(e,t,t.pendingProps,r),t.child;case 8:return We(e,t,t.pendingProps.children,r),t.child;case 12:return We(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,l=t.pendingProps,a=t.memoizedProps,s=l.value,pe(vl,n._currentValue),n._currentValue=s,a!==null)if(mt(a.value,s)){if(a.children===l.children&&!Qe.current){t=Tt(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var d=a.dependencies;if(d!==null){s=a.child;for(var p=d.firstContext;p!==null;){if(p.context===n){if(a.tag===1){p=Lt(-1,r&-r),p.tag=2;var w=a.updateQueue;if(w!==null){w=w.shared;var P=w.pending;P===null?p.next=p:(p.next=P.next,P.next=p),w.pending=p}}a.lanes|=r,p=a.alternate,p!==null&&(p.lanes|=r),Ji(a.return,r,t),d.lanes|=r;break}p=p.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(c(341));s.lanes|=r,d=s.alternate,d!==null&&(d.lanes|=r),Ji(s,r,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}We(e,t,l.children,r),t=t.child}return t;case 9:return l=t.type,n=t.pendingProps.children,Fr(t,r),l=st(l),n=n(l),t.flags|=1,We(e,t,n,r),t.child;case 14:return n=t.type,l=xt(n,t.pendingProps),l=xt(n.type,l),wc(e,t,n,l,r);case 15:return kc(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,l=t.pendingProps,l=t.elementType===n?l:xt(n,l),_l(e,t),t.tag=1,Ke(n)?(e=!0,fl(t)):e=!1,Fr(t,r),pc(t,n,l),ha(t,n,l,r),va(null,t,n,!0,e,r);case 19:return Rc(e,t,r);case 22:return jc(e,t,r)}throw Error(c(156,t.tag))};function Jc(e,t){return Bo(e,t)}function Ip(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dt(e,t,r,n){return new Ip(e,t,r,n)}function Fa(e){return e=e.prototype,!(!e||!e.isReactComponent)}function zp(e){if(typeof e=="function")return Fa(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Je)return 11;if(e===it)return 14}return 2}function er(e,t){var r=e.alternate;return r===null?(r=dt(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Wl(e,t,r,n,l,a){var s=2;if(n=e,typeof e=="function")Fa(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Ie:return gr(r.children,l,a,t);case He:s=8,l|=8;break;case kt:return e=dt(12,r,t,l|2),e.elementType=kt,e.lanes=a,e;case Ue:return e=dt(13,r,t,l),e.elementType=Ue,e.lanes=a,e;case qe:return e=dt(19,r,t,l),e.elementType=qe,e.lanes=a,e;case we:return $l(r,l,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case pt:s=10;break e;case se:s=9;break e;case Je:s=11;break e;case it:s=14;break e;case Ve:s=16,n=null;break e}throw Error(c(130,e==null?e:typeof e,""))}return t=dt(s,r,t,l),t.elementType=e,t.type=n,t.lanes=a,t}function gr(e,t,r,n){return e=dt(7,e,n,t),e.lanes=r,e}function $l(e,t,r,n){return e=dt(22,e,n,t),e.elementType=we,e.lanes=r,e.stateNode={isHidden:!1},e}function Aa(e,t,r){return e=dt(6,e,null,t),e.lanes=r,e}function Ua(e,t,r){return t=dt(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Dp(e,t,r,n,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=mi(0),this.expirationTimes=mi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mi(0),this.identifierPrefix=n,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Wa(e,t,r,n,l,a,s,d,p){return e=new Dp(e,t,r,d,p),t===1?(t=1,a===!0&&(t|=8)):t=0,a=dt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},ta(a),e}function Op(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ve,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function eu(e){if(!e)return qt;e=e._reactInternals;e:{if(ir(e)!==e||e.tag!==1)throw Error(c(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ke(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(c(171))}if(e.tag===1){var r=e.type;if(Ke(r))return Es(e,r,t)}return t}function tu(e,t,r,n,l,a,s,d,p){return e=Wa(r,n,!0,e,l,a,s,d,p),e.context=eu(null),r=e.current,n=$e(),l=Zt(r),a=Lt(n,l),a.callback=t??null,Kt(r,a,l),e.current.lanes=l,tn(e,l,n),Xe(e,n),e}function Hl(e,t,r,n){var l=t.current,a=$e(),s=Zt(l);return r=eu(r),t.context===null?t.context=r:t.pendingContext=r,t=Lt(a,s),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Kt(l,t,s),e!==null&&(vt(e,l,s,a),kl(e,l,s)),s}function ql(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ru(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function $a(e,t){ru(e,t),(e=e.alternate)&&ru(e,t)}function Fp(){return null}var nu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ha(e){this._internalRoot=e}Vl.prototype.render=Ha.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));Hl(e,t,null,null)},Vl.prototype.unmount=Ha.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;mr(function(){Hl(null,e,null,null)}),t[Et]=null}};function Vl(e){this._internalRoot=e}Vl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ao();e={blockedOn:null,target:e,priority:t};for(var r=0;r<At.length&&t!==0&&t<At[r].priority;r++);At.splice(r,0,e),r===0&&$o(e)}};function qa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ql(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function lu(){}function Ap(e,t,r,n,l){if(l){if(typeof n=="function"){var a=n;n=function(){var w=ql(s);a.call(w)}}var s=tu(t,n,e,0,null,!1,!1,"",lu);return e._reactRootContainer=s,e[Et]=s.current,xn(e.nodeType===8?e.parentNode:e),mr(),s}for(;l=e.lastChild;)e.removeChild(l);if(typeof n=="function"){var d=n;n=function(){var w=ql(p);d.call(w)}}var p=Wa(e,0,!1,null,null,!1,!1,"",lu);return e._reactRootContainer=p,e[Et]=p.current,xn(e.nodeType===8?e.parentNode:e),mr(function(){Hl(t,p,r,n)}),p}function Kl(e,t,r,n,l){var a=r._reactRootContainer;if(a){var s=a;if(typeof l=="function"){var d=l;l=function(){var p=ql(s);d.call(p)}}Hl(t,s,e,l)}else s=Ap(r,t,e,l,n);return ql(s)}Oo=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=en(t.pendingLanes);r!==0&&(hi(t,r|1),Xe(t,Ne()),(te&6)===0&&(Hr=Ne()+500,Vt()))}break;case 13:mr(function(){var n=Bt(e,1);if(n!==null){var l=$e();vt(n,e,1,l)}}),$a(e,1)}},xi=function(e){if(e.tag===13){var t=Bt(e,134217728);if(t!==null){var r=$e();vt(t,e,134217728,r)}$a(e,134217728)}},Fo=function(e){if(e.tag===13){var t=Zt(e),r=Bt(e,t);if(r!==null){var n=$e();vt(r,e,t,n)}$a(e,t)}},Ao=function(){return ue},Uo=function(e,t){var r=ue;try{return ue=e,t()}finally{ue=r}},si=function(e,t,r){switch(t){case"input":if(ei(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var l=dl(n);if(!l)throw Error(c(90));uo(n),ei(n,l)}}}break;case"textarea":xo(e,r);break;case"select":t=r.value,t!=null&&kr(e,!!r.multiple,t,!1)}},Co=za,Po=mr;var Up={usingClientEntryPoint:!1,Events:[vn,_r,dl,No,So,za]},Ln={findFiberByHostInstance:ar,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Wp={bundleType:Ln.bundleType,version:Ln.version,rendererPackageName:Ln.rendererPackageName,rendererConfig:Ln.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:oe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Mo(e),e===null?null:e.stateNode},findFiberByHostInstance:Ln.findFiberByHostInstance||Fp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gl.isDisabled&&Gl.supportsFiber)try{Vn=Gl.inject(Wp),jt=Gl}catch{}}return Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Up,Ze.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qa(t))throw Error(c(200));return Op(e,t,null,r)},Ze.createRoot=function(e,t){if(!qa(e))throw Error(c(299));var r=!1,n="",l=nu;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Wa(e,1,!1,null,null,r,!1,n,l),e[Et]=t.current,xn(e.nodeType===8?e.parentNode:e),new Ha(t)},Ze.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=Mo(t),e=e===null?null:e.stateNode,e},Ze.flushSync=function(e){return mr(e)},Ze.hydrate=function(e,t,r){if(!Ql(t))throw Error(c(200));return Kl(null,e,t,!0,r)},Ze.hydrateRoot=function(e,t,r){if(!qa(e))throw Error(c(405));var n=r!=null&&r.hydratedSources||null,l=!1,a="",s=nu;if(r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(s=r.onRecoverableError)),t=tu(t,null,e,1,r??null,l,!1,a,s),e[Et]=t.current,xn(e),n)for(e=0;e<n.length;e++)r=n[e],l=r._getVersion,l=l(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,l]:t.mutableSourceEagerHydrationData.push(r,l);return new Vl(t)},Ze.render=function(e,t,r){if(!Ql(t))throw Error(c(200));return Kl(null,e,t,!1,r)},Ze.unmountComponentAtNode=function(e){if(!Ql(e))throw Error(c(40));return e._reactRootContainer?(mr(function(){Kl(null,null,e,!1,function(){e._reactRootContainer=null,e[Et]=null})}),!0):!1},Ze.unstable_batchedUpdates=za,Ze.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!Ql(r))throw Error(c(200));if(e==null||e._reactInternals===void 0)throw Error(c(38));return Kl(e,t,r,!1,n)},Ze.version="18.3.1-next-f1338f8080-20240426",Ze}var pu;function Su(){if(pu)return Ka.exports;pu=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(u){console.error(u)}}return o(),Ka.exports=Jp(),Ka.exports}var fu;function ef(){if(fu)return Yl;fu=1;var o=Su();return Yl.createRoot=o.createRoot,Yl.hydrateRoot=o.hydrateRoot,Yl}var tf=ef();Su();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function zn(){return zn=Object.assign?Object.assign.bind():function(o){for(var u=1;u<arguments.length;u++){var c=arguments[u];for(var f in c)({}).hasOwnProperty.call(c,f)&&(o[f]=c[f])}return o},zn.apply(null,arguments)}var rr;(function(o){o.Pop="POP",o.Push="PUSH",o.Replace="REPLACE"})(rr||(rr={}));const mu="popstate";function rf(o){o===void 0&&(o={});function u(f,m){let{pathname:g,search:k,hash:j}=f.location;return Ja("",{pathname:g,search:k,hash:j},m.state&&m.state.usr||null,m.state&&m.state.key||"default")}function c(f,m){return typeof m=="string"?m:Xl(m)}return lf(u,c,null,o)}function Pe(o,u){if(o===!1||o===null||typeof o>"u")throw new Error(u)}function Cu(o,u){if(!o){typeof console<"u"&&console.warn(u);try{throw new Error(u)}catch{}}}function nf(){return Math.random().toString(36).substr(2,8)}function hu(o,u){return{usr:o.state,key:o.key,idx:u}}function Ja(o,u,c,f){return c===void 0&&(c=null),zn({pathname:typeof o=="string"?o:o.pathname,search:"",hash:""},typeof u=="string"?Vr(u):u,{state:c,key:u&&u.key||f||nf()})}function Xl(o){let{pathname:u="/",search:c="",hash:f=""}=o;return c&&c!=="?"&&(u+=c.charAt(0)==="?"?c:"?"+c),f&&f!=="#"&&(u+=f.charAt(0)==="#"?f:"#"+f),u}function Vr(o){let u={};if(o){let c=o.indexOf("#");c>=0&&(u.hash=o.substr(c),o=o.substr(0,c));let f=o.indexOf("?");f>=0&&(u.search=o.substr(f),o=o.substr(0,f)),o&&(u.pathname=o)}return u}function lf(o,u,c,f){f===void 0&&(f={});let{window:m=document.defaultView,v5Compat:g=!1}=f,k=m.history,j=rr.Pop,N=null,R=B();R==null&&(R=0,k.replaceState(zn({},k.state,{idx:R}),""));function B(){return(k.state||{idx:null}).idx}function _(){j=rr.Pop;let L=B(),ie=L==null?null:L-R;R=L,N&&N({action:j,location:$.location,delta:ie})}function U(L,ie){j=rr.Push;let ae=Ja($.location,L,ie);R=B()+1;let ee=hu(ae,R),oe=$.createHref(ae);try{k.pushState(ee,"",oe)}catch(je){if(je instanceof DOMException&&je.name==="DataCloneError")throw je;m.location.assign(oe)}g&&N&&N({action:j,location:$.location,delta:1})}function G(L,ie){j=rr.Replace;let ae=Ja($.location,L,ie);R=B();let ee=hu(ae,R),oe=$.createHref(ae);k.replaceState(ee,"",oe),g&&N&&N({action:j,location:$.location,delta:0})}function J(L){let ie=m.location.origin!=="null"?m.location.origin:m.location.href,ae=typeof L=="string"?L:Xl(L);return ae=ae.replace(/ $/,"%20"),Pe(ie,"No window.location.(origin|href) available to create URL for href: "+ae),new URL(ae,ie)}let $={get action(){return j},get location(){return o(m,k)},listen(L){if(N)throw new Error("A history only accepts one active listener");return m.addEventListener(mu,_),N=L,()=>{m.removeEventListener(mu,_),N=null}},createHref(L){return u(m,L)},createURL:J,encodeLocation(L){let ie=J(L);return{pathname:ie.pathname,search:ie.search,hash:ie.hash}},push:U,replace:G,go(L){return k.go(L)}};return $}var xu;(function(o){o.data="data",o.deferred="deferred",o.redirect="redirect",o.error="error"})(xu||(xu={}));function af(o,u,c){return c===void 0&&(c="/"),of(o,u,c)}function of(o,u,c,f){let m=typeof u=="string"?Vr(u):u,g=io(m.pathname||"/",c);if(g==null)return null;let k=Pu(o);sf(k);let j=null,N=wf(g);for(let R=0;j==null&&R<k.length;++R)j=gf(k[R],N);return j}function Pu(o,u,c,f){u===void 0&&(u=[]),c===void 0&&(c=[]),f===void 0&&(f="");let m=(g,k,j)=>{let N={relativePath:j===void 0?g.path||"":j,caseSensitive:g.caseSensitive===!0,childrenIndex:k,route:g};N.relativePath.startsWith("/")&&(Pe(N.relativePath.startsWith(f),'Absolute route path "'+N.relativePath+'" nested under path '+('"'+f+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),N.relativePath=N.relativePath.slice(f.length));let R=nr([f,N.relativePath]),B=c.concat(N);g.children&&g.children.length>0&&(Pe(g.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+R+'".')),Pu(g.children,u,B,R)),!(g.path==null&&!g.index)&&u.push({path:R,score:hf(R,g.index),routesMeta:B})};return o.forEach((g,k)=>{var j;if(g.path===""||!((j=g.path)!=null&&j.includes("?")))m(g,k);else for(let N of bu(g.path))m(g,k,N)}),u}function bu(o){let u=o.split("/");if(u.length===0)return[];let[c,...f]=u,m=c.endsWith("?"),g=c.replace(/\?$/,"");if(f.length===0)return m?[g,""]:[g];let k=bu(f.join("/")),j=[];return j.push(...k.map(N=>N===""?g:[g,N].join("/"))),m&&j.push(...k),j.map(N=>o.startsWith("/")&&N===""?"/":N)}function sf(o){o.sort((u,c)=>u.score!==c.score?c.score-u.score:xf(u.routesMeta.map(f=>f.childrenIndex),c.routesMeta.map(f=>f.childrenIndex)))}const cf=/^:[\w-]+$/,uf=3,df=2,pf=1,ff=10,mf=-2,gu=o=>o==="*";function hf(o,u){let c=o.split("/"),f=c.length;return c.some(gu)&&(f+=mf),u&&(f+=df),c.filter(m=>!gu(m)).reduce((m,g)=>m+(cf.test(g)?uf:g===""?pf:ff),f)}function xf(o,u){return o.length===u.length&&o.slice(0,-1).every((f,m)=>f===u[m])?o[o.length-1]-u[u.length-1]:0}function gf(o,u,c){let{routesMeta:f}=o,m={},g="/",k=[];for(let j=0;j<f.length;++j){let N=f[j],R=j===f.length-1,B=g==="/"?u:u.slice(g.length)||"/",_=yf({path:N.relativePath,caseSensitive:N.caseSensitive,end:R},B),U=N.route;if(!_)return null;Object.assign(m,_.params),k.push({params:m,pathname:nr([g,_.pathname]),pathnameBase:Nf(nr([g,_.pathnameBase])),route:U}),_.pathnameBase!=="/"&&(g=nr([g,_.pathnameBase]))}return k}function yf(o,u){typeof o=="string"&&(o={path:o,caseSensitive:!1,end:!0});let[c,f]=vf(o.path,o.caseSensitive,o.end),m=u.match(c);if(!m)return null;let g=m[0],k=g.replace(/(.)\/+$/,"$1"),j=m.slice(1);return{params:f.reduce((R,B,_)=>{let{paramName:U,isOptional:G}=B;if(U==="*"){let $=j[_]||"";k=g.slice(0,g.length-$.length).replace(/(.)\/+$/,"$1")}const J=j[_];return G&&!J?R[U]=void 0:R[U]=(J||"").replace(/%2F/g,"/"),R},{}),pathname:g,pathnameBase:k,pattern:o}}function vf(o,u,c){u===void 0&&(u=!1),c===void 0&&(c=!0),Cu(o==="*"||!o.endsWith("*")||o.endsWith("/*"),'Route path "'+o+'" will be treated as if it were '+('"'+o.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+o.replace(/\*$/,"/*")+'".'));let f=[],m="^"+o.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(k,j,N)=>(f.push({paramName:j,isOptional:N!=null}),N?"/?([^\\/]+)?":"/([^\\/]+)"));return o.endsWith("*")?(f.push({paramName:"*"}),m+=o==="*"||o==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):c?m+="\\/*$":o!==""&&o!=="/"&&(m+="(?:(?=\\/|$))"),[new RegExp(m,u?void 0:"i"),f]}function wf(o){try{return o.split("/").map(u=>decodeURIComponent(u).replace(/\//g,"%2F")).join("/")}catch(u){return Cu(!1,'The URL path "'+o+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+u+").")),o}}function io(o,u){if(u==="/")return o;if(!o.toLowerCase().startsWith(u.toLowerCase()))return null;let c=u.endsWith("/")?u.length-1:u.length,f=o.charAt(c);return f&&f!=="/"?null:o.slice(c)||"/"}function kf(o,u){u===void 0&&(u="/");let{pathname:c,search:f="",hash:m=""}=typeof o=="string"?Vr(o):o,g;return c?(c=Mu(c),c.startsWith("/")?g=yu(c.substring(1),"/"):g=yu(c,u)):g=u,{pathname:g,search:Sf(f),hash:Cf(m)}}function yu(o,u){let c=u.replace(/\/+$/,"").split("/");return o.split("/").forEach(m=>{m===".."?c.length>1&&c.pop():m!=="."&&c.push(m)}),c.length>1?c.join("/"):"/"}function Xa(o,u,c,f){return"Cannot include a '"+o+"' character in a manually specified "+("`to."+u+"` field ["+JSON.stringify(f)+"].  Please separate it out to the ")+("`to."+c+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function jf(o){return o.filter((u,c)=>c===0||u.route.path&&u.route.path.length>0)}function Eu(o,u){let c=jf(o);return u?c.map((f,m)=>m===c.length-1?f.pathname:f.pathnameBase):c.map(f=>f.pathnameBase)}function Ru(o,u,c,f){f===void 0&&(f=!1);let m;typeof o=="string"?m=Vr(o):(m=zn({},o),Pe(!m.pathname||!m.pathname.includes("?"),Xa("?","pathname","search",m)),Pe(!m.pathname||!m.pathname.includes("#"),Xa("#","pathname","hash",m)),Pe(!m.search||!m.search.includes("#"),Xa("#","search","hash",m)));let g=o===""||m.pathname==="",k=g?"/":m.pathname,j;if(k==null)j=c;else{let _=u.length-1;if(!f&&k.startsWith("..")){let U=k.split("/");for(;U[0]==="..";)U.shift(),_-=1;m.pathname=U.join("/")}j=_>=0?u[_]:"/"}let N=kf(m,j),R=k&&k!=="/"&&k.endsWith("/"),B=(g||k===".")&&c.endsWith("/");return!N.pathname.endsWith("/")&&(R||B)&&(N.pathname+="/"),N}const Mu=o=>o.replace(/\/\/+/g,"/"),nr=o=>Mu(o.join("/")),Nf=o=>o.replace(/\/+$/,"").replace(/^\/*/,"/"),Sf=o=>!o||o==="?"?"":o.startsWith("?")?o:"?"+o,Cf=o=>!o||o==="#"?"":o.startsWith("#")?o:"#"+o;function Pf(o){return o!=null&&typeof o.status=="number"&&typeof o.statusText=="string"&&typeof o.internal=="boolean"&&"data"in o}const _u=["post","put","patch","delete"];new Set(_u);const bf=["get",..._u];new Set(bf);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Dn(){return Dn=Object.assign?Object.assign.bind():function(o){for(var u=1;u<arguments.length;u++){var c=arguments[u];for(var f in c)({}).hasOwnProperty.call(c,f)&&(o[f]=c[f])}return o},Dn.apply(null,arguments)}const ao=E.createContext(null),Ef=E.createContext(null),vr=E.createContext(null),Zl=E.createContext(null),wr=E.createContext({outlet:null,matches:[],isDataRoute:!1}),Bu=E.createContext(null);function Rf(o,u){let{relative:c}=u===void 0?{}:u;On()||Pe(!1);let{basename:f,navigator:m}=E.useContext(vr),{hash:g,pathname:k,search:j}=Tu(o,{relative:c}),N=k;return f!=="/"&&(N=k==="/"?f:nr([f,k])),m.createHref({pathname:N,search:j,hash:g})}function On(){return E.useContext(Zl)!=null}function Qr(){return On()||Pe(!1),E.useContext(Zl).location}function Lu(o){E.useContext(vr).static||E.useLayoutEffect(o)}function Mf(){let{isDataRoute:o}=E.useContext(wr);return o?$f():_f()}function _f(){On()||Pe(!1);let o=E.useContext(ao),{basename:u,future:c,navigator:f}=E.useContext(vr),{matches:m}=E.useContext(wr),{pathname:g}=Qr(),k=JSON.stringify(Eu(m,c.v7_relativeSplatPath)),j=E.useRef(!1);return Lu(()=>{j.current=!0}),E.useCallback(function(R,B){if(B===void 0&&(B={}),!j.current)return;if(typeof R=="number"){f.go(R);return}let _=Ru(R,JSON.parse(k),g,B.relative==="path");o==null&&u!=="/"&&(_.pathname=_.pathname==="/"?u:nr([u,_.pathname])),(B.replace?f.replace:f.push)(_,B.state,B)},[u,f,k,g,o])}function Tu(o,u){let{relative:c}=u===void 0?{}:u,{future:f}=E.useContext(vr),{matches:m}=E.useContext(wr),{pathname:g}=Qr(),k=JSON.stringify(Eu(m,f.v7_relativeSplatPath));return E.useMemo(()=>Ru(o,JSON.parse(k),g,c==="path"),[o,k,g,c])}function Bf(o,u){return Lf(o,u)}function Lf(o,u,c,f){On()||Pe(!1);let{navigator:m}=E.useContext(vr),{matches:g}=E.useContext(wr),k=g[g.length-1],j=k?k.params:{};k&&k.pathname;let N=k?k.pathnameBase:"/";k&&k.route;let R=Qr(),B;if(u){var _;let L=typeof u=="string"?Vr(u):u;N==="/"||(_=L.pathname)!=null&&_.startsWith(N)||Pe(!1),B=L}else B=R;let U=B.pathname||"/",G=U;if(N!=="/"){let L=N.replace(/^\//,"").split("/");G="/"+U.replace(/^\//,"").split("/").slice(L.length).join("/")}let J=af(o,{pathname:G}),$=Of(J&&J.map(L=>Object.assign({},L,{params:Object.assign({},j,L.params),pathname:nr([N,m.encodeLocation?m.encodeLocation(L.pathname).pathname:L.pathname]),pathnameBase:L.pathnameBase==="/"?N:nr([N,m.encodeLocation?m.encodeLocation(L.pathnameBase).pathname:L.pathnameBase])})),g,c,f);return u&&$?E.createElement(Zl.Provider,{value:{location:Dn({pathname:"/",search:"",hash:"",state:null,key:"default"},B),navigationType:rr.Pop}},$):$}function Tf(){let o=Wf(),u=Pf(o)?o.status+" "+o.statusText:o instanceof Error?o.message:JSON.stringify(o),c=o instanceof Error?o.stack:null,m={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return E.createElement(E.Fragment,null,E.createElement("h2",null,"Unexpected Application Error!"),E.createElement("h3",{style:{fontStyle:"italic"}},u),c?E.createElement("pre",{style:m},c):null,null)}const If=E.createElement(Tf,null);class zf extends E.Component{constructor(u){super(u),this.state={location:u.location,revalidation:u.revalidation,error:u.error}}static getDerivedStateFromError(u){return{error:u}}static getDerivedStateFromProps(u,c){return c.location!==u.location||c.revalidation!=="idle"&&u.revalidation==="idle"?{error:u.error,location:u.location,revalidation:u.revalidation}:{error:u.error!==void 0?u.error:c.error,location:c.location,revalidation:u.revalidation||c.revalidation}}componentDidCatch(u,c){console.error("React Router caught the following error during render",u,c)}render(){return this.state.error!==void 0?E.createElement(wr.Provider,{value:this.props.routeContext},E.createElement(Bu.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Df(o){let{routeContext:u,match:c,children:f}=o,m=E.useContext(ao);return m&&m.static&&m.staticContext&&(c.route.errorElement||c.route.ErrorBoundary)&&(m.staticContext._deepestRenderedBoundaryId=c.route.id),E.createElement(wr.Provider,{value:u},f)}function Of(o,u,c,f){var m;if(u===void 0&&(u=[]),c===void 0&&(c=null),f===void 0&&(f=null),o==null){var g;if(!c)return null;if(c.errors)o=c.matches;else if((g=f)!=null&&g.v7_partialHydration&&u.length===0&&!c.initialized&&c.matches.length>0)o=c.matches;else return null}let k=o,j=(m=c)==null?void 0:m.errors;if(j!=null){let B=k.findIndex(_=>_.route.id&&(j==null?void 0:j[_.route.id])!==void 0);B>=0||Pe(!1),k=k.slice(0,Math.min(k.length,B+1))}let N=!1,R=-1;if(c&&f&&f.v7_partialHydration)for(let B=0;B<k.length;B++){let _=k[B];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(R=B),_.route.id){let{loaderData:U,errors:G}=c,J=_.route.loader&&U[_.route.id]===void 0&&(!G||G[_.route.id]===void 0);if(_.route.lazy||J){N=!0,R>=0?k=k.slice(0,R+1):k=[k[0]];break}}}return k.reduceRight((B,_,U)=>{let G,J=!1,$=null,L=null;c&&(G=j&&_.route.id?j[_.route.id]:void 0,$=_.route.errorElement||If,N&&(R<0&&U===0?(Hf("route-fallback"),J=!0,L=null):R===U&&(J=!0,L=_.route.hydrateFallbackElement||null)));let ie=u.concat(k.slice(0,U+1)),ae=()=>{let ee;return G?ee=$:J?ee=L:_.route.Component?ee=E.createElement(_.route.Component,null):_.route.element?ee=_.route.element:ee=B,E.createElement(Df,{match:_,routeContext:{outlet:B,matches:ie,isDataRoute:c!=null},children:ee})};return c&&(_.route.ErrorBoundary||_.route.errorElement||U===0)?E.createElement(zf,{location:c.location,revalidation:c.revalidation,component:$,error:G,children:ae(),routeContext:{outlet:null,matches:ie,isDataRoute:!0}}):ae()},null)}var Iu=(function(o){return o.UseBlocker="useBlocker",o.UseRevalidator="useRevalidator",o.UseNavigateStable="useNavigate",o})(Iu||{}),zu=(function(o){return o.UseBlocker="useBlocker",o.UseLoaderData="useLoaderData",o.UseActionData="useActionData",o.UseRouteError="useRouteError",o.UseNavigation="useNavigation",o.UseRouteLoaderData="useRouteLoaderData",o.UseMatches="useMatches",o.UseRevalidator="useRevalidator",o.UseNavigateStable="useNavigate",o.UseRouteId="useRouteId",o})(zu||{});function Ff(o){let u=E.useContext(ao);return u||Pe(!1),u}function Af(o){let u=E.useContext(Ef);return u||Pe(!1),u}function Uf(o){let u=E.useContext(wr);return u||Pe(!1),u}function Du(o){let u=Uf(),c=u.matches[u.matches.length-1];return c.route.id||Pe(!1),c.route.id}function Wf(){var o;let u=E.useContext(Bu),c=Af(),f=Du();return u!==void 0?u:(o=c.errors)==null?void 0:o[f]}function $f(){let{router:o}=Ff(Iu.UseNavigateStable),u=Du(zu.UseNavigateStable),c=E.useRef(!1);return Lu(()=>{c.current=!0}),E.useCallback(function(m,g){g===void 0&&(g={}),c.current&&(typeof m=="number"?o.navigate(m):o.navigate(m,Dn({fromRouteId:u},g)))},[o,u])}const vu={};function Hf(o,u,c){vu[o]||(vu[o]=!0)}function qf(o,u){o==null||o.v7_startTransition,o==null||o.v7_relativeSplatPath}function wt(o){Pe(!1)}function Vf(o){let{basename:u="/",children:c=null,location:f,navigationType:m=rr.Pop,navigator:g,static:k=!1,future:j}=o;On()&&Pe(!1);let N=u.replace(/^\/*/,"/"),R=E.useMemo(()=>({basename:N,navigator:g,static:k,future:Dn({v7_relativeSplatPath:!1},j)}),[N,j,g,k]);typeof f=="string"&&(f=Vr(f));let{pathname:B="/",search:_="",hash:U="",state:G=null,key:J="default"}=f,$=E.useMemo(()=>{let L=io(B,N);return L==null?null:{location:{pathname:L,search:_,hash:U,state:G,key:J},navigationType:m}},[N,B,_,U,G,J,m]);return $==null?null:E.createElement(vr.Provider,{value:R},E.createElement(Zl.Provider,{children:c,value:$}))}function Qf(o){let{children:u,location:c}=o;return Bf(eo(u),c)}new Promise(()=>{});function eo(o,u){u===void 0&&(u=[]);let c=[];return E.Children.forEach(o,(f,m)=>{if(!E.isValidElement(f))return;let g=[...u,m];if(f.type===E.Fragment){c.push.apply(c,eo(f.props.children,g));return}f.type!==wt&&Pe(!1),!f.props.index||!f.props.children||Pe(!1);let k={id:f.props.id||g.join("-"),caseSensitive:f.props.caseSensitive,element:f.props.element,Component:f.props.Component,index:f.props.index,path:f.props.path,loader:f.props.loader,action:f.props.action,errorElement:f.props.errorElement,ErrorBoundary:f.props.ErrorBoundary,hasErrorBoundary:f.props.ErrorBoundary!=null||f.props.errorElement!=null,shouldRevalidate:f.props.shouldRevalidate,handle:f.props.handle,lazy:f.props.lazy};f.props.children&&(k.children=eo(f.props.children,g)),c.push(k)}),c}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function to(){return to=Object.assign?Object.assign.bind():function(o){for(var u=1;u<arguments.length;u++){var c=arguments[u];for(var f in c)({}).hasOwnProperty.call(c,f)&&(o[f]=c[f])}return o},to.apply(null,arguments)}function Kf(o,u){if(o==null)return{};var c={};for(var f in o)if({}.hasOwnProperty.call(o,f)){if(u.indexOf(f)!==-1)continue;c[f]=o[f]}return c}function Gf(o){return!!(o.metaKey||o.altKey||o.ctrlKey||o.shiftKey)}function Yf(o,u){return o.button===0&&(!u||u==="_self")&&!Gf(o)}const Xf=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Zf="6";try{window.__reactRouterVersion=Zf}catch{}const Jf="startTransition",wu=Yp[Jf];function em(o){let{basename:u,children:c,future:f,window:m}=o,g=E.useRef();g.current==null&&(g.current=rf({window:m,v5Compat:!0}));let k=g.current,[j,N]=E.useState({action:k.action,location:k.location}),{v7_startTransition:R}=f||{},B=E.useCallback(_=>{R&&wu?wu(()=>N(_)):N(_)},[N,R]);return E.useLayoutEffect(()=>k.listen(B),[k,B]),E.useEffect(()=>qf(f),[f]),E.createElement(Vf,{basename:u,children:c,location:j.location,navigationType:j.action,navigator:k,future:f})}const tm=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",rm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,V=E.forwardRef(function(u,c){let{onClick:f,relative:m,reloadDocument:g,replace:k,state:j,target:N,to:R,preventScrollReset:B,viewTransition:_}=u,U=Kf(u,Xf),{basename:G}=E.useContext(vr),J,$=!1;if(typeof R=="string"&&rm.test(R)&&(J=R,tm))try{let ee=new URL(window.location.href),oe=R.startsWith("//")?new URL(ee.protocol+R):new URL(R),je=io(oe.pathname,G);oe.origin===ee.origin&&je!=null?R=je+oe.search+oe.hash:$=!0}catch{}let L=Rf(R,{relative:m}),ie=nm(R,{replace:k,state:j,target:N,preventScrollReset:B,relative:m,viewTransition:_});function ae(ee){f&&f(ee),ee.defaultPrevented||ie(ee)}return E.createElement("a",to({},U,{href:J||L,onClick:$||g?f:ae,ref:c,target:N}))});var ku;(function(o){o.UseScrollRestoration="useScrollRestoration",o.UseSubmit="useSubmit",o.UseSubmitFetcher="useSubmitFetcher",o.UseFetcher="useFetcher",o.useViewTransitionState="useViewTransitionState"})(ku||(ku={}));var ju;(function(o){o.UseFetcher="useFetcher",o.UseFetchers="useFetchers",o.UseScrollRestoration="useScrollRestoration"})(ju||(ju={}));function nm(o,u){let{target:c,replace:f,state:m,preventScrollReset:g,relative:k,viewTransition:j}=u===void 0?{}:u,N=Mf(),R=Qr(),B=Tu(o,{relative:k});return E.useCallback(_=>{if(Yf(_,c)){_.preventDefault();let U=f!==void 0?f:Xl(R)===Xl(B);N(o,{replace:U,state:m,preventScrollReset:g,relative:k,viewTransition:j})}},[R,N,B,f,m,c,o,g,k,j])}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ou=(...o)=>o.filter((u,c,f)=>!!u&&u.trim()!==""&&f.indexOf(u)===c).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var im={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=E.forwardRef(({color:o="currentColor",size:u=24,strokeWidth:c=2,absoluteStrokeWidth:f,className:m="",children:g,iconNode:k,...j},N)=>E.createElement("svg",{ref:N,...im,width:u,height:u,stroke:o,strokeWidth:f?Number(c)*24/Number(u):c,className:Ou("lucide",m),...j},[...k.map(([R,B])=>E.createElement(R,B)),...Array.isArray(g)?g:[g]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re=(o,u)=>{const c=E.forwardRef(({className:f,...m},g)=>E.createElement(am,{ref:g,iconNode:u,className:Ou(`lucide-${lm(o)}`,f),...m}));return c.displayName=`${o}`,c};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=Re("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=Re("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fu=Re("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=Re("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=Re("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=Re("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=Re("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=Re("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Au=Re("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pm=Re("Laptop",[["path",{d:"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16",key:"tarvll"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ro=Re("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=Re("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=Re("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mm=Re("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yr=Re("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uu=Re("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=Re("Truck",[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wu=Re("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xm=Re("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);

const LF_BRAND = "Mac & Apple Division by Laptop Fixers";

const LF_Monitor = Re("Monitor", [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "m1" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "m2" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "m3" }]
]);

const LF_Battery = Re("BatteryCharging", [
  ["rect", { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2", key: "b1" }],
  ["line", { x1: "22", x2: "22", y1: "11", y2: "13", key: "b2" }],
  ["path", { d: "M10 10l-2 2h3l-2 2", key: "b3" }]
]);

const LF_Keyboard = Re("Keyboard", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "k1" }],
  ["path", { d: "M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10", key: "k2" }]
]);

const LF_Sparkles = Re("Sparkles", [
  ["path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z", key: "s1" }]
]);

function LF_WhatsAppIcon({ className = "h-4 w-4" }) {
  return E.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      className,
      "aria-hidden": "true"
    },
    E.createElement("path", {
      d: "M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5.016-4.375-5.172-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.001.578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.094.188-.219.797-.922 1.016-1.234.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z"
    })
  );
}

const LF_SERVICE_THEMES = {
  "screen-repair": {
    color: "#2563eb",
    softBg: "rgba(37, 99, 235, 0.1)",
    border: "rgba(37, 99, 235, 0.25)",
    gradient: "linear-gradient(90deg, #2563eb, #06b6d4)",
    icon: LF_Monitor
  },
  "battery-repair": {
    color: "#059669",
    softBg: "rgba(5, 150, 105, 0.1)",
    border: "rgba(5, 150, 105, 0.25)",
    gradient: "linear-gradient(90deg, #059669, #14b8a6)",
    icon: LF_Battery
  },
  "keyboard-repair": {
    color: "#7c3aed",
    softBg: "rgba(124, 58, 237, 0.1)",
    border: "rgba(124, 58, 237, 0.25)",
    gradient: "linear-gradient(90deg, #7c3aed, #4f46e5)",
    icon: LF_Keyboard
  },
  "motherboard-repair": {
    color: "#d97706",
    softBg: "rgba(217, 119, 6, 0.1)",
    border: "rgba(217, 119, 6, 0.25)",
    gradient: "linear-gradient(90deg, #ea580c, #d97706)",
    icon: um
  },
  "software-support": {
    color: "#0284c7",
    softBg: "rgba(2, 132, 199, 0.1)",
    border: "rgba(2, 132, 199, 0.25)",
    gradient: "linear-gradient(90deg, #0284c7, #6366f1)",
    icon: pm
  },
  "chip-level-repair": {
    color: "#e11d48",
    softBg: "rgba(225, 29, 72, 0.1)",
    border: "rgba(225, 29, 72, 0.25)",
    gradient: "linear-gradient(90deg, #e11d48, #f97316)",
    icon: um
  }
};

const LF_Smartphone = Re("Smartphone", [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "sp1" }],
  ["path", { d: "M12 18h.01", key: "sp2" }]
]);

const LF_Tablet = Re("Tablet", [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2", key: "tb1" }],
  ["line", { x1: "12", x2: "12.01", y1: "18", y2: "18", key: "tb2" }]
]);

const LF_Headphones = Re("Headphones", [
  ["path", { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3", key: "hp1" }]
]);

const LF_OOW_NOTE = "Note: Repairing only Out Of Warranty Products";

const LF_GALLERY_COLORS = [
  "#2563eb",
  "#d97706",
  "#0891b2",
  "#059669",
  "#7c3aed",
  "#4f46e5"
];

const LF_STEP_GRADIENTS = [
  "linear-gradient(135deg, #2563eb, #3b82f6)",
  "linear-gradient(135deg, #0891b2, #06b6d4)",
  "linear-gradient(135deg, #4f46e5, #6366f1)",
  "linear-gradient(135deg, #7c3aed, #8b5cf6)",
  "linear-gradient(135deg, #059669, #10b981)"
];

const W = {
  businessName: LF_BRAND,
  category: "Independent Out-of-Warranty MacBook, iPhone, iPad & AirPods Repair Services",
  domain: "https://laptopfixers.in",
  phone: "9130029141",
  phoneHref: "tel:9130029141",
  email: "applemacfixers@gmail.com",
  emailHref: "mailto:applemacfixers@gmail.com",
  address: "Marathe Palace, Bajirao Road, Pune, Maharashtra – 411030, India",
  shortLocation: "Marathe Palace, Bajirao Road, Central Pune",
  locationDescription: "Primary workshop in Central Pune – Heart of Bajirao Road hardware market, serving all Pune city areas.",
  mapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Laptop+Fixers,+Marathe+Palace,+Bajirao+Road,+Pune,+Maharashtra+411030",
  mapsEmbedQueryUrl: "https://maps.google.com/maps?q=Laptop+Fixers,+Marathe+Palace,+Bajirao+Road,+Pune,+Maharashtra+411030&t=&z=17&ie=UTF8&iwloc=&output=embed",
  warrantyHeadline: "Repair Warranty Available.",
  warrantyDescription: "Mac & Apple Division by Laptop Fixers provides warranty on eligible out-of-warranty repairs. Warranty duration, coverage and applicable conditions will be communicated to the customer in the repair quotation or invoice.",
  disclaimer: "Mac & Apple Division by Laptop Fixers is an independent repair service provider (repairing only Out Of Warranty products) and is not affiliated with, endorsed by, or sponsored by Apple Inc. Apple, Mac, MacBook, iPhone, iPad, and AirPods are trademarks of Apple Inc."
};

function gm(o) {
  return `https://wa.me/91${W.phone}?text=${encodeURIComponent(o)}`;
}

const LF_WA_DEFAULT_URL = gm(`Hello ${LF_BRAND} (Bajirao Road, Pune), I have an out-of-warranty Apple device repair enquiry.`);

function openQuotePopup(detail = {}) {
  window.dispatchEvent(new CustomEvent("lf:open-quote", { detail }));
}

function LF_QuoteModal() {
  const [open, setOpen] = E.useState(false);
  const [name, setName] = E.useState("");
  const [phone, setPhone] = E.useState("");
  const [model, setModel] = E.useState("MacBook Air");
  const [serviceMode, setServiceMode] = E.useState("Request Repair Quote");
  const [category, setCategory] = E.useState("General Inspection / Estimate Request");
  const [issue, setIssue] = E.useState("");
  const [err, setErr] = E.useState("");
  const [sentUrl, setSentUrl] = E.useState("");

  E.useEffect(() => {
    const onOpen = (ev) => {
      const d = ev?.detail || {};
      if (d.model) setModel(d.model);
      if (d.serviceMode) setServiceMode(d.serviceMode);
      if (d.category) setCategory(d.category);
      setErr("");
      setSentUrl("");
      setOpen(true);
      setTimeout(() => { document.getElementById("lf-q-name")?.focus(); }, 40);
    };
    const onKey = (ev) => {
      if (ev.key === "Escape") setOpen(false);
    };
    window.addEventListener("lf:open-quote", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("lf:open-quote", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!open) return null;

  const submitQuote = (ev) => {
    ev.preventDefault();
    setErr("");
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[^\d+]/g, "").trim();
    const cleanIssue = issue.trim();
    if (!cleanName || cleanPhone.length < 10 || !cleanIssue) {
      setErr("Please enter your name, valid 10-digit mobile number, and device issue.");
      return;
    }
    const msg = [
      `Hello ${LF_BRAND} (Bajirao Road, Pune), I would like to Request a Quote:`,
      `Name: ${cleanName}`,
      `Phone: ${phone.trim()}`,
      `Product / Model: ${model}`,
      `Service Type: ${serviceMode}`,
      `Category: ${category}`,
      `Issue Details: ${cleanIssue}`
    ].join("\n");
    const waUrl = gm(msg);
    setSentUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return i.jsx("div", {
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "lf-quote-modal-title",
    className: "fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
    onClick: (ev) => {
      if (ev.target === ev.currentTarget) setOpen(false);
    },
    children: i.jsxs("div", {
      className: "relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl",
      children: [
        i.jsx("div", {
          className: "h-2 w-full",
          style: { background: "linear-gradient(90deg, #2563eb 0%, #4f46e5 50%, #059669 100%)" }
        }),
        i.jsxs("div", {
          className: "p-6 sm:p-7",
          children: [
            i.jsxs("div", {
              className: "flex items-start justify-between gap-3",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "lf-pill-badge", children: "Instant Estimate Enquiry" }),
                    i.jsx("h3", {
                      id: "lf-quote-modal-title",
                      className: "mt-2 font-display text-xl font-extrabold text-charcoal sm:text-2xl",
                      children: "Request a Repair Quote"
                    })
                  ]
                }),
                i.jsx("button", {
                  type: "button",
                  onClick: () => setOpen(false),
                  "aria-label": "Close quote popup",
                  className: "inline-flex h-9 w-9 items-center justify-center rounded-xl border border-softsilver text-graphite hover:bg-lightgrey",
                  children: i.jsx(Wu, { className: "h-4 w-4" })
                })
              ]
            }),
            i.jsx("p", {
              className: "mt-2 text-xs text-gray-600",
              children: "MacBook, iPhone, iPad & AirPods repair specialists at Marathe Palace, Bajirao Road, Pune. Connect directly via WhatsApp or Call."
            }),
            i.jsxs("div", {
              className: "lf-oow-note mt-3",
              children: [
                i.jsx(Au, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                i.jsx("span", { children: LF_OOW_NOTE })
              ]
            }),
            i.jsxs("form", {
              onSubmit: submitQuote,
              noValidate: true,
              className: "mt-5 space-y-3.5",
              children: [
                err && i.jsx("div", {
                  role: "alert",
                  className: "rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700",
                  children: err
                }),
                i.jsxs("div", {
                  className: "grid gap-3 sm:grid-cols-2",
                  children: [
                    i.jsxs("div", {
                      children: [
                        i.jsx("label", { htmlFor: "lf-q-name", className: "block text-[11px] font-bold uppercase tracking-wider text-graphite", children: "Your Name *" }),
                        i.jsx("input", {
                          id: "lf-q-name",
                          type: "text",
                          required: true,
                          value: name,
                          onChange: (ev) => setName(ev.target.value),
                          placeholder: "Full name",
                          className: "lf-input mt-1 w-full px-3 py-2 text-sm text-charcoal outline-none"
                        })
                      ]
                    }),
                    i.jsxs("div", {
                      children: [
                        i.jsx("label", { htmlFor: "lf-q-phone", className: "block text-[11px] font-bold uppercase tracking-wider text-graphite", children: "Mobile / WhatsApp *" }),
                        i.jsx("input", {
                          id: "lf-q-phone",
                          type: "tel",
                          required: true,
                          value: phone,
                          onChange: (ev) => setPhone(ev.target.value),
                          placeholder: "10-digit mobile number",
                          className: "lf-input mt-1 w-full px-3 py-2 text-sm text-charcoal outline-none"
                        })
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  className: "grid gap-3 sm:grid-cols-2",
                  children: [
                    i.jsxs("div", {
                      children: [
                        i.jsx("label", { htmlFor: "lf-q-model", className: "block text-[11px] font-bold uppercase tracking-wider text-graphite", children: "Apple Product / Model" }),
                        i.jsxs("select", {
                          id: "lf-q-model",
                          value: model,
                          onChange: (ev) => setModel(ev.target.value),
                          className: "lf-input mt-1 w-full px-3 py-2 text-sm text-charcoal outline-none",
                          children: [
                            i.jsx("option", { value: "MacBook Air", children: "MacBook Air" }),
                            i.jsx("option", { value: "MacBook Pro", children: "MacBook Pro" }),
                            i.jsx("option", { value: "iPhone", children: "iPhone" }),
                            i.jsx("option", { value: "iPad", children: "iPad" }),
                            i.jsx("option", { value: "AirPods", children: "AirPods" }),
                            i.jsx("option", { value: "Other Apple Product", children: "Other Apple Product" })
                          ]
                        })
                      ]
                    }),
                    i.jsxs("div", {
                      children: [
                        i.jsx("label", { htmlFor: "lf-q-mode", className: "block text-[11px] font-bold uppercase tracking-wider text-graphite", children: "Service Mode" }),
                        i.jsxs("select", {
                          id: "lf-q-mode",
                          value: serviceMode,
                          onChange: (ev) => setServiceMode(ev.target.value),
                          className: "lf-input mt-1 w-full px-3 py-2 text-sm text-charcoal outline-none",
                          children: [
                            i.jsx("option", { value: "Walk-in Inspection (Bajirao Road)", children: "Walk-in Inspection" }),
                            i.jsx("option", { value: "Pickup / Drop Enquiry", children: "Pickup & Drop Request" }),
                            i.jsx("option", { value: "Out-of-Warranty Estimate", children: "Out-of-Warranty Estimate" })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  children: [
                    i.jsx("label", { htmlFor: "lf-q-cat", className: "block text-[11px] font-bold uppercase tracking-wider text-graphite", children: "Service Needed" }),
                    i.jsxs("select", {
                      id: "lf-q-cat",
                      value: category,
                      onChange: (ev) => setCategory(ev.target.value),
                      className: "lf-input mt-1 w-full px-3 py-2 text-sm text-charcoal outline-none",
                      children: [
                        i.jsx("option", { value: "Screen Repair and Replacement", children: "Screen Repair & Replacement" }),
                        i.jsx("option", { value: "Battery Repair and Replacement", children: "Battery Repair & Replacement" }),
                        i.jsx("option", { value: "Keyboard Repair", children: "Keyboard Repair" }),
                        i.jsx("option", { value: "Motherboard and Logic Board Repair", children: "Motherboard / Logic Board Repair" }),
                        i.jsx("option", { value: "Chip Level Repair", children: "Chip Level Repair" }),
                        i.jsx("option", { value: "Data Safety, Backup & macOS Recovery", children: "Data Backup & macOS Recovery" }),
                        i.jsx("option", { value: "General Inspection / Estimate Request", children: "General Estimate / Out-of-Warranty Check" })
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  children: [
                    i.jsx("label", { htmlFor: "lf-q-issue", className: "block text-[11px] font-bold uppercase tracking-wider text-graphite", children: "Fault / Issue Summary *" }),
                    i.jsx("textarea", {
                      id: "lf-q-issue",
                      rows: 3,
                      required: true,
                      value: issue,
                      onChange: (ev) => setIssue(ev.target.value),
                      placeholder: "e.g., Cracked Retina display, battery draining fast, no power, water spill",
                      className: "lf-input mt-1 w-full px-3 py-2 text-sm text-charcoal outline-none"
                    })
                  ]
                }),
                i.jsx("div", {
                  className: "rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-[11px] leading-relaxed text-emerald-900",
                  children: "Data Safety Notice: Your SSD/files remain private. We recommend backing up important files before hardware or macOS service (backup help available on request)."
                }),
                i.jsxs("div", {
                  className: "grid gap-2.5 pt-1 sm:grid-cols-2",
                  children: [
                    i.jsxs("button", {
                      type: "submit",
                      className: "lf-btn-whatsapp inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white",
                      children: [
                        i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                        "Send Quote via WhatsApp"
                      ]
                    }),
                    i.jsxs("a", {
                      href: W.phoneHref,
                      className: "lf-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white",
                      children: [
                        i.jsx(yr, { className: "h-4 w-4", "aria-hidden": "true" }),
                        "Call ",
                        W.phone
                      ]
                    })
                  ]
                }),
                sentUrl && i.jsxs("div", {
                  className: "rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs text-charcoal",
                  children: [
                    "WhatsApp quote prepared! If a tab did not open automatically, ",
                    i.jsx("a", { href: sentUrl, target: "_blank", rel: "noopener noreferrer", className: "font-bold text-electric underline", children: "click here to send on WhatsApp" }),
                    "."
                  ]
                })
              ]
            })
          ]
        })
      ]
    })
  });
}

function LF_DataSafetySection() {
  const pillars = [
    {
      title: "Strict Storage Confidentiality",
      desc: "Standard screen, battery, hinge, and keyboard repairs are performed without wiping or accessing your personal documents, accounts, or photos."
    },
    {
      title: "Pre-Repair Backup Recommendation",
      desc: "Before component-level motherboard work or macOS reinstallation, our desk reminds you to keep a Time Machine / external drive backup when the Mac boots."
    },
    {
      title: "Optional Backup Assistance",
      desc: "If your MacBook fails to boot or has display failure while the SSD stays healthy, ask our technicians at Bajirao Road about safe data extraction before OS recovery."
    }
  ];
  return i.jsx("section", {
    id: "data-safety",
    className: "lf-tint-blue border-b border-softsilver py-14 sm:py-20",
    children: i.jsxs("div", {
      className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
      children: [
        i.jsxs("div", {
          className: "flex flex-col justify-between gap-4 border-b border-softsilver pb-7 md:flex-row md:items-end",
          children: [
            i.jsxs("div", {
              className: "max-w-2xl",
              children: [
                i.jsx("span", { className: "lf-pill-badge", children: "Customer Privacy & SSD Protection" }),
                i.jsx("h2", { className: "mt-3 font-display text-3xl font-extrabold text-charcoal sm:text-4xl", children: "Data Safety & Backup Protocol" }),
                i.jsx("p", { className: "mt-2 text-sm leading-relaxed text-gray-600 sm:text-base", children: "Workstations, codebases, and personal photos matter as much as hardware. Every repair at Marathe Palace follows a clear privacy-first handling checklist." })
              ]
            }),
            i.jsx("button", {
              type: "button",
              onClick: () => openQuotePopup({ category: "Data Safety, Backup & macOS Recovery" }),
              className: "lf-btn-primary self-start px-5 py-2.5 text-xs font-bold text-white md:self-auto",
              children: "Request Quote / Backup Help"
            })
          ]
        }),
        i.jsx("div", {
          className: "mt-8 grid gap-5 md:grid-cols-3",
          children: pillars.map((p, idx) =>
            i.jsxs("div", {
              className: "lf-card h-full min-w-0 p-6",
              children: [
                i.jsxs("span", {
                  className: "inline-flex h-7 w-9 items-center justify-center rounded-lg text-xs font-extrabold text-white",
                  style: { backgroundColor: idx === 0 ? "#2563eb" : idx === 1 ? "#059669" : "#7c3aed" },
                  children: ["0", idx + 1]
                }),
                i.jsx("h3", { className: "mt-3 font-display text-lg font-bold text-charcoal", children: p.title }),
                i.jsx("p", { className: "mt-2 text-sm leading-relaxed text-gray-600", children: p.desc })
              ]
            }, p.title)
          )
        })
      ]
    })
  });
}

function LF_WhatsAppFab() {
  return i.jsxs("a", {
    href: LF_WA_DEFAULT_URL,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": `Chat on WhatsApp with ${LF_BRAND}`,
    title: `Chat on WhatsApp (${W.phone})`,
    className: "lf-whatsapp-fab",
    children: [
      i.jsx(LF_WhatsAppIcon, { className: "h-5 w-5 shrink-0" }),
      i.jsx("span", { className: "hidden sm:inline", children: "WhatsApp" })
    ]
  });
}

const ym = [
  {
    step: "01",
    title: "Book a Repair",
    description: "Contact the team by phone on 9130029141 or submit a website enquiry with your MacBook issue."
  },
  {
    step: "02",
    title: "Device Inspection",
    description: "Walk in at Bajirao Road or schedule pickup so a technician can inspect your MacBook and identify the fault."
  },
  {
    step: "03",
    title: "Repair Quotation",
    description: "Receive a clear explanation of available repair options, estimated cost, warranty eligibility, and expected timeline."
  },
  {
    step: "04",
    title: "Customer Approval",
    description: "Actual repair work begins only after you review the quotation and confirm approval."
  },
  {
    step: "05",
    title: "Repair and Handover",
    description: "After completing the approved repair and functional verification checks, arrange workshop pickup or return delivery."
  }
];

const vm = [
  {
    title: "Out-of-Warranty Repair Specialists",
    description: "Dedicated independent repair solutions for out-of-warranty, older, or AppleCare-expired MacBook Air and MacBook Pro systems without expensive whole-unit replacement costs."
  },
  {
    title: "Detailed Device Diagnosis",
    description: "Thorough initial inspection to isolate display, battery, keyboard, liquid-damage, or logic board faults before quoting."
  },
  {
    title: "Clear Repair Quotations",
    description: "Every repair is preceded by a direct estimate covering scope, warranty, and timeline—no hidden work without approval."
  },
  {
    title: "Data Safety & Backup Guidance",
    description: "Strict respect for personal files during service, with pre-repair backup guidance and assistance before logic board or macOS work."
  },
  {
    title: "Pickup and Drop Facility",
    description: "Convenient device pickup and drop arrangement across Central Pune and surrounding areas upon booking confirmation."
  },
  {
    title: "Repair Warranty Available",
    description: "Eligible repairs include clear warranty coverage documented directly in your quotation or service invoice."
  },
  {
    title: "Direct Customer Communication",
    description: "Speak directly with the Bajirao Road technician desk on 9130029141 or WhatsApp throughout your repair."
  },
  {
    title: "Convenient Central Pune Location",
    description: "Walk in directly at Marathe Palace, Bajirao Road in the heart of Central Pune’s electronics hardware market."
  }
];

const wm = [
  "Contact Mac & Apple Division by Laptop Fixers by phone (9130029141) or online form.",
  "Share your MacBook model and reported problem.",
  "Request pickup and confirm pickup availability and any applicable charges.",
  "Receive a thorough device inspection and clear repair estimate.",
  "Approve the repair before work begins.",
  "Receive progress updates and arrange workshop handover or return delivery."
];

const Za = [
  { to: "/macbook-screen-repair", label: "Screen Repair", color: "#2563eb" },
  { to: "/macbook-battery-repair", label: "Battery Repair", color: "#059669" },
  { to: "/macbook-keyboard-repair", label: "Keyboard Repair", color: "#7c3aed" },
  { to: "/macbook-motherboard-repair", label: "Motherboard & Logic Board", color: "#d97706" },
  { to: "/chip-level-repair", label: "Chip Level Repair", color: "#e11d48" },
  { to: "/macbook-software-support", label: "macOS & Software Support", color: "#0284c7" }
];

const LF_PRODUCT_NAV = [
  { to: "/macbook-air-repair", label: "MacBook Air", color: "#2563eb" },
  { to: "/macbook-pro-repair", label: "MacBook Pro", color: "#4f46e5" },
  { to: "/iphone-repair", label: "iPhone", color: "#0891b2" },
  { to: "/ipad-repair", label: "iPad", color: "#7c3aed" },
  { to: "/airpods-repair", label: "AirPods", color: "#059669" }
];

function km() {
  const { pathname: o } = Qr();
  const [u, c] = E.useState(false);
  const [openMenu, setOpenMenu] = E.useState(null);
  E.useEffect(() => {
    c(false);
    setOpenMenu(null);
  }, [o]);
  E.useEffect(() => {
    if (!openMenu) return;
    const onDocClick = (ev) => {
      if (!ev.target.closest?.("[data-lf-dropdown]")) setOpenMenu(null);
    };
    const onKey = (ev) => {
      if (ev.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("click", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);
  const f = Za.some((m) => o === m.to);
  const fProd = LF_PRODUCT_NAV.some((m) => o === m.to);

  return i.jsxs("header", {
    className: "sticky top-0 z-50 border-b border-softsilver bg-white/95 backdrop-blur-md shadow-sm",
    children: [
      i.jsx("div", {
        className: "lf-topbar text-[11px]",
        children: i.jsxs("div", {
          className: "mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8",
          children: [
            i.jsxs("div", {
              className: "flex min-w-0 items-center gap-1.5",
              children: [
                i.jsx(Fn, { className: "h-3.5 w-3.5 shrink-0", style: { color: "#38bdf8" }, "aria-hidden": "true" }),
                i.jsx("span", { className: "truncate font-medium", children: W.shortLocation })
              ]
            }),
            i.jsxs("div", {
              className: "flex shrink-0 items-center gap-3 sm:gap-4",
              children: [
                i.jsx("a", {
                  href: W.emailHref,
                  className: "hidden transition-colors hover:text-white sm:inline-block",
                  style: { color: "#cbd5e1" },
                  children: W.email
                }),
                i.jsx("span", { className: "hidden sm:inline-block", "aria-hidden": "true", style: { color: "rgba(255,255,255,0.3)" }, children: "|" }),
                i.jsxs("a", {
                  href: W.phoneHref,
                  className: "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold text-white whitespace-nowrap transition",
                  style: { backgroundColor: "rgba(255,255,255,0.16)" },
                  children: [
                    i.jsx(yr, { className: "h-3 w-3 shrink-0", style: { color: "#38bdf8" }, "aria-hidden": "true" }),
                    W.phone
                  ]
                })
              ]
            })
          ]
        })
      }),
      i.jsxs("div", {
        className: "mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8",
        children: [
          i.jsxs(V, {
            to: "/",
            className: "lf-brand-lockup focus:outline-none",
            "aria-label": `${LF_BRAND} Home`,
            children: [
              i.jsx("span", {
                className: "lf-brand-logo-wrap",
                children: i.jsx("img", {
                  src: "/laptop-fixers-logo.webp",
                  alt: `${LF_BRAND} Logo`,
                  width: 156,
                  height: 40,
                  className: "h-8 w-auto object-contain",
                  decoding: "async"
                })
              }),
              i.jsxs("span", {
                className: "flex min-w-0 flex-col",
                children: [
                  i.jsx("span", { className: "lf-brand-title", children: "Mac & Apple Division" }),
                  i.jsx("span", { className: "lf-brand-sub", children: "by Laptop Fixers" })
                ]
              })
            ]
          }),
          i.jsxs("nav", {
            className: "hidden items-center gap-0.5 lg:flex xl:gap-1",
            "aria-label": "Primary Navigation",
            children: [
              i.jsxs("div", {
                className: "group relative",
                "data-lf-dropdown": "products",
                children: [
                  i.jsxs("button", {
                    type: "button",
                    onClick: () => setOpenMenu((m) => (m === "products" ? null : "products")),
                    "aria-expanded": openMenu === "products",
                    className: `lf-nav-link inline-flex items-center gap-1 text-[13px] xl:text-sm font-medium ${fProd ? "lf-nav-link-active" : "text-graphite"}`,
                    "aria-haspopup": "true",
                    children: [
                      "Products",
                      i.jsx(Fu, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                    ]
                  }),
                  i.jsx("div", {
                    className: `invisible absolute left-0 top-full z-50 w-56 translate-y-1 rounded-2xl border border-softsilver bg-white p-2 opacity-0 shadow-2xl transition-all duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${openMenu === "products" ? "lf-dropdown-open" : ""}`,
                    children: LF_PRODUCT_NAV.map((m) =>
                      i.jsxs(
                        V,
                        {
                          to: m.to,
                          className: `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${o === m.to ? "bg-lightgrey font-semibold text-electric" : "text-graphite hover:bg-lightgrey hover:text-charcoal"}`,
                          children: [
                            i.jsx("span", {
                              className: "h-2 w-2 rounded-full shrink-0",
                              style: { backgroundColor: m.color },
                              "aria-hidden": "true"
                            }),
                            i.jsx("span", { children: m.label })
                          ]
                        },
                        m.to
                      )
                    )
                  })
                ]
              }),
              i.jsxs("div", {
                className: "group relative",
                "data-lf-dropdown": "services",
                children: [
                  i.jsxs("button", {
                    type: "button",
                    onClick: () => setOpenMenu((m) => (m === "services" ? null : "services")),
                    "aria-expanded": openMenu === "services",
                    className: `lf-nav-link inline-flex items-center gap-1 text-[13px] xl:text-sm font-medium ${f ? "lf-nav-link-active" : "text-graphite"}`,
                    "aria-haspopup": "true",
                    children: [
                      "Services",
                      i.jsx(Fu, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                    ]
                  }),
                  i.jsx("div", {
                    className: `invisible absolute left-0 top-full z-50 w-64 translate-y-1 rounded-2xl border border-softsilver bg-white p-2 opacity-0 shadow-2xl transition-all duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${openMenu === "services" ? "lf-dropdown-open" : ""}`,
                    children: Za.map((m) =>
                      i.jsxs(
                        V,
                        {
                          to: m.to,
                          className: `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${o === m.to ? "bg-lightgrey font-semibold text-electric" : "text-graphite hover:bg-lightgrey hover:text-charcoal"}`,
                          children: [
                            i.jsx("span", {
                              className: "h-2 w-2 rounded-full shrink-0",
                              style: { backgroundColor: m.color },
                              "aria-hidden": "true"
                            }),
                            i.jsx("span", { children: m.label })
                          ]
                        },
                        m.to
                      )
                    )
                  })
                ]
              }),
              i.jsx(V, {
                to: "/pickup-drop",
                className: `lf-nav-link text-[13px] xl:text-sm font-medium ${o === "/pickup-drop" ? "lf-nav-link-active" : "text-graphite"}`,
                children: "Pickup & Drop"
              }),
              i.jsx(V, {
                to: "/gallery",
                className: `lf-nav-link text-[13px] xl:text-sm font-medium ${o === "/gallery" ? "lf-nav-link-active" : "text-graphite"}`,
                children: "Gallery"
              }),
              i.jsx(V, {
                to: "/warranty",
                className: `lf-nav-link text-[13px] xl:text-sm font-medium ${o === "/warranty" ? "lf-nav-link-active" : "text-graphite"}`,
                children: "Warranty"
              }),
              i.jsx(V, {
                to: "/contact",
                className: `lf-nav-link text-[13px] xl:text-sm font-medium ${o === "/contact" ? "lf-nav-link-active" : "text-graphite"}`,
                children: "Contact"
              })
            ]
          }),
          i.jsxs("div", {
            className: "flex shrink-0 items-center gap-2",
            children: [
              i.jsx("a", {
                href: LF_WA_DEFAULT_URL,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": `WhatsApp ${LF_BRAND}`,
                title: `WhatsApp ${W.phone}`,
                className: "lf-btn-whatsapp inline-flex h-10 w-10 items-center justify-center sm:h-9 sm:w-9",
                children: i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" })
              }),
              i.jsxs("a", {
                href: W.phoneHref,
                className: "lf-btn-secondary hidden items-center gap-1.5 whitespace-nowrap px-3 py-2 text-xs font-semibold sm:inline-flex",
                children: [
                  i.jsx(yr, { className: "h-3.5 w-3.5 text-electric", "aria-hidden": "true" }),
                  W.phone
                ]
              }),
              i.jsx("button", {
                type: "button",
                onClick: () => openQuotePopup({}),
                className: "lf-btn-primary hidden whitespace-nowrap px-3.5 py-2 text-xs font-semibold sm:inline-flex",
                children: "Request Quote"
              }),
              i.jsx("button", {
                type: "button",
                onClick: () => c((m) => !m),
                "aria-expanded": u,
                "aria-controls": "mobile-nav-drawer",
                "aria-label": u ? "Close navigation menu" : "Open navigation menu",
                className: "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-softsilver text-charcoal lg:hidden",
                children: u ? i.jsx(Wu, { className: "h-5 w-5" }) : i.jsx(fm, { className: "h-5 w-5" })
              })
            ]
          })
        ]
      }),
      u &&
        i.jsx("nav", {
          id: "mobile-nav-drawer",
          "aria-label": "Mobile Navigation",
          className: "border-t border-softsilver bg-white px-4 py-4 lg:hidden",
          children: i.jsxs("div", {
            className: "flex flex-col space-y-1",
            children: [
              i.jsxs("div", {
                className: "mb-2 rounded-xl px-3 py-2.5",
                style: { backgroundColor: "rgba(37, 99, 235, 0.06)" },
                children: [
                  i.jsx("p", { className: "font-display text-xs font-bold text-charcoal", children: LF_BRAND }),
                  i.jsx("p", { className: "mt-0.5 text-[11px] text-gray-500", children: W.shortLocation })
                ]
              }),
              i.jsxs("div", {
                className: "my-1 pt-1",
                children: [
                  i.jsx("p", {
                    className: "px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-gray-500",
                    children: "Apple Products"
                  }),
                  LF_PRODUCT_NAV.map((m) =>
                    i.jsxs(
                      V,
                      {
                        to: m.to,
                        className: "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-charcoal hover:bg-lightgrey",
                        children: [
                          i.jsx("span", {
                            className: "h-2 w-2 rounded-full",
                            style: { backgroundColor: m.color },
                            "aria-hidden": "true"
                          }),
                          i.jsx("span", { children: m.label })
                        ]
                      },
                      m.to
                    )
                  )
                ]
              }),
              i.jsxs("div", {
                className: "my-1 border-t border-softsilver/60 pt-2",
                children: [
                  i.jsx("p", {
                    className: "px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-gray-500",
                    children: "Repair Services"
                  }),
                  Za.map((m) =>
                    i.jsxs(
                      V,
                      {
                        to: m.to,
                        className: "flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-graphite hover:bg-lightgrey",
                        children: [
                          i.jsx("span", {
                            className: "h-2 w-2 rounded-full",
                            style: { backgroundColor: m.color },
                            "aria-hidden": "true"
                          }),
                          i.jsx("span", { children: m.label })
                        ]
                      },
                      m.to
                    )
                  )
                ]
              }),
              i.jsxs("div", {
                className: "my-1 border-t border-softsilver/60 pt-1",
                children: [
                  i.jsx(V, {
                    to: "/pickup-drop",
                    className: "block rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-lightgrey",
                    children: "Pickup & Drop"
                  }),
                  i.jsx(V, {
                    to: "/warranty",
                    className: "block rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-lightgrey",
                    children: "Repair Warranty Terms"
                  }),
                  i.jsx(V, {
                    to: "/gallery",
                    className: "block rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-lightgrey",
                    children: "Repair Gallery"
                  }),
                  i.jsx(V, {
                    to: "/service-areas",
                    className: "block rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-lightgrey",
                    children: "Pune Service Areas"
                  }),
                  i.jsx(V, {
                    to: "/contact",
                    className: "block rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-lightgrey",
                    children: "Contact & Location"
                  })
                ]
              }),
              i.jsxs("div", {
                className: "grid grid-cols-2 gap-2.5 pt-3",
                children: [
                  i.jsxs("a", {
                    href: W.phoneHref,
                    className: "lf-btn-secondary flex min-h-[44px] items-center justify-center gap-1.5 text-xs font-semibold",
                    children: [
                      i.jsx(yr, { className: "h-3.5 w-3.5 text-electric", "aria-hidden": "true" }),
                      "Call ",
                      W.phone
                    ]
                  }),
                  i.jsx("button", {
                    type: "button",
                    onClick: () => { c(false); openQuotePopup({}); },
                    className: "lf-btn-primary flex min-h-[44px] items-center justify-center text-xs font-semibold text-white",
                    children: "Request Quote"
                  })
                ]
              }),
              i.jsxs("a", {
                href: LF_WA_DEFAULT_URL,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "lf-btn-whatsapp mt-2 flex min-h-[44px] items-center justify-center gap-2 text-xs font-bold text-white",
                children: [
                  i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                  "Chat on WhatsApp (",
                  W.phone,
                  ")"
                ]
              })
            ]
          })
        })
    ]
  });
}

function jm() {
  const o = new Date().getFullYear();
  return i.jsxs("footer", {
    className: "lf-footer-bg text-softsilver",
    children: [
      i.jsx("div", { className: "lf-footer-top-accent" }),
      i.jsxs("div", {
        className: "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8",
        children: [
          i.jsxs("div", {
            className: "grid gap-10 md:grid-cols-12",
            children: [
              i.jsxs("div", {
                className: "min-w-0 md:col-span-4",
                children: [
                  i.jsxs("div", {
                    className: "inline-flex items-center gap-3 rounded-xl bg-white px-3.5 py-2 shadow-md",
                    children: [
                      i.jsx("img", {
                        src: "/laptop-fixers-logo.webp",
                        alt: `${LF_BRAND} Pune`,
                        width: 144,
                        height: 36,
                        loading: "lazy",
                        decoding: "async",
                        className: "h-8 w-auto object-contain"
                      }),
                      i.jsxs("div", {
                        className: "flex flex-col",
                        children: [
                          i.jsx("span", {
                            className: "font-display text-xs font-extrabold text-charcoal leading-tight",
                            children: "Mac & Apple Division"
                          }),
                          i.jsx("span", {
                            className: "text-[11px] font-bold text-electric",
                            children: "by Laptop Fixers"
                          })
                        ]
                      })
                    ]
                  }),
                  i.jsxs("p", {
                    className: "mt-4 text-sm leading-relaxed text-gray-300",
                    children: [W.category, " located in the heart of Central Pune’s Bajirao Road hardware market."]
                  }),
                  i.jsxs("div", {
                    className: "lf-oow-note-dark mt-4",
                    children: [
                      i.jsx(Au, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                      i.jsx("span", { children: LF_OOW_NOTE })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "mt-5 space-y-2.5 text-sm text-gray-300",
                    children: [
                      i.jsxs("p", {
                        className: "flex items-start gap-2.5",
                        children: [
                          i.jsx("span", {
                            className: "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                            style: { backgroundColor: "rgba(56, 189, 248, 0.14)", color: "#38bdf8" },
                            children: i.jsx(Fn, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                          }),
                          i.jsx("span", { children: W.address })
                        ]
                      }),
                      i.jsxs("p", {
                        className: "flex items-center gap-2.5",
                        children: [
                          i.jsx("span", {
                            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                            style: { backgroundColor: "rgba(16, 185, 129, 0.14)", color: "#34d399" },
                            children: i.jsx(yr, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                          }),
                          i.jsx("a", {
                            href: W.phoneHref,
                            className: "font-semibold text-white hover:text-electric",
                            children: W.phone
                          })
                        ]
                      }),
                      i.jsxs("p", {
                        className: "flex items-center gap-2.5",
                        children: [
                          i.jsx("span", {
                            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                            style: { backgroundColor: "rgba(37, 211, 102, 0.18)", color: "#25D366" },
                            children: i.jsx(LF_WhatsAppIcon, { className: "h-3.5 w-3.5" })
                          }),
                          i.jsxs("a", {
                            href: LF_WA_DEFAULT_URL,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "font-semibold text-white hover:text-electric",
                            children: ["WhatsApp (", W.phone, ")"]
                          })
                        ]
                      }),
                      i.jsxs("p", {
                        className: "flex items-center gap-2.5",
                        children: [
                          i.jsx("span", {
                            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                            style: { backgroundColor: "rgba(139, 92, 246, 0.14)", color: "#a78bfa" },
                            children: i.jsx(ro, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                          }),
                          i.jsx("a", {
                            href: W.emailHref,
                            className: "hover:text-white",
                            children: W.email
                          })
                        ]
                      })
                    ]
                  })
                ]
              }),
              i.jsxs("div", {
                className: "min-w-0 md:col-span-3",
                children: [
                  i.jsx("h3", {
                    className: "text-xs font-bold uppercase tracking-wider text-white",
                    children: "Repair Services"
                  }),
                  i.jsxs("ul", {
                    className: "mt-4 space-y-2.5 text-sm text-gray-300",
                    children: [
                      i.jsx("li", { children: i.jsx(V, { to: "/macbook-screen-repair", className: "hover:text-white", children: "Screen Repair & Replacement" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/macbook-battery-repair", className: "hover:text-white", children: "Battery Repair & Replacement" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/macbook-keyboard-repair", className: "hover:text-white", children: "Keyboard Repair" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/macbook-motherboard-repair", className: "hover:text-white", children: "Motherboard & Logic Board" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/chip-level-repair", className: "hover:text-white", children: "Chip Level Repair" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/macbook-software-support", className: "hover:text-white", children: "macOS & Software Support" }) })
                    ]
                  }),
                  i.jsx("h3", {
                    className: "mt-6 text-xs font-bold uppercase tracking-wider text-white",
                    children: "Apple Products"
                  }),
                  i.jsxs("ul", {
                    className: "mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-gray-300",
                    children: [
                      i.jsx("li", { children: i.jsx(V, { to: "/macbook-air-repair", className: "hover:text-white", children: "MacBook Air" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/macbook-pro-repair", className: "hover:text-white", children: "MacBook Pro" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/iphone-repair", className: "hover:text-white", children: "iPhone" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/ipad-repair", className: "hover:text-white", children: "iPad" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/airpods-repair", className: "hover:text-white", children: "AirPods" }) })
                    ]
                  })
                ]
              }),
              i.jsxs("div", {
                className: "min-w-0 md:col-span-2",
                children: [
                  i.jsx("h3", {
                    className: "text-xs font-bold uppercase tracking-wider text-white",
                    children: "Customer Info"
                  }),
                  i.jsxs("ul", {
                    className: "mt-4 space-y-2.5 text-sm text-gray-300",
                    children: [
                      i.jsx("li", { children: i.jsx(V, { to: "/pickup-drop", className: "hover:text-white", children: "Pickup & Drop" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/warranty", className: "hover:text-white", children: "Warranty Terms" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/gallery", className: "hover:text-white", children: "Repair Gallery" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/service-areas", className: "hover:text-white", children: "Pune Service Areas" }) }),
                      i.jsx("li", { children: i.jsx(V, { to: "/contact", className: "hover:text-white", children: "Book a Repair" }) })
                    ]
                  })
                ]
              }),
              i.jsxs("div", {
                className: "min-w-0 md:col-span-3",
                children: [
                  i.jsx("h3", {
                    className: "text-xs font-bold uppercase tracking-wider text-white",
                    children: "Workshop Location"
                  }),
                  i.jsxs("p", {
                    className: "mt-4 text-sm leading-relaxed text-gray-300",
                    children: [W.locationDescription, " Walk-in inspections and confirmed pickup requests handled directly from Bajirao Road."]
                  }),
                  i.jsxs("div", {
                    className: "mt-5 flex flex-col gap-2.5",
                    children: [
                      i.jsxs("a", {
                        href: W.mapsDirectionsUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold text-white transition hover:border-electric",
                        style: { borderColor: "rgba(96, 165, 250, 0.45)", backgroundColor: "rgba(37, 99, 235, 0.22)" },
                        children: [
                          i.jsx(Fn, { className: "h-4 w-4", style: { color: "#38bdf8" }, "aria-hidden": "true" }),
                          "Get Location"
                        ]
                      }),
                      i.jsxs("a", {
                        href: LF_WA_DEFAULT_URL,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "lf-btn-whatsapp inline-flex min-h-[42px] items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white",
                        children: [
                          i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                          "WhatsApp"
                        ]
                      }),
                      i.jsxs(V, {
                        to: "/contact",
                        className: "inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-gray-700 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:border-white",
                        children: [
                          i.jsx(yr, { className: "h-3.5 w-3.5", style: { color: "#38bdf8" }, "aria-hidden": "true" }),
                          "Contact"
                        ]
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          i.jsx("div", {
            className: "mt-12 border-t border-graphite pt-6 text-xs leading-relaxed text-gray-400",
            children: i.jsxs("div", {
              className: "flex flex-col items-center justify-between gap-3 sm:flex-row",
              children: [
                i.jsxs("div", {
                  className: "flex items-center gap-2.5",
                  children: [
                    i.jsx("span", { children: "Developed by" }),
                    i.jsxs("a", {
                      href: "https://lnkitinfra.in",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "inline-flex items-center gap-2 font-semibold text-white underline-offset-4 hover:text-electric hover:underline",
                      children: [
                        i.jsx("img", {
                          src: "/lnk-it-infra-logo.webp",
                          alt: "LNK IT Infra",
                          width: 22,
                          height: 22,
                          loading: "lazy",
                          className: "h-5 w-5 rounded object-contain bg-white/90 p-0.5"
                        }),
                        "LNK IT Infra"
                      ]
                    })
                  ]
                }),
                i.jsx("a", {
                  href: "https://lnkitinfra.in",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-gray-300 underline-offset-4 hover:text-white hover:underline",
                  children: "lnkitinfra.in"
                })
              ]
            })
          })
        ]
      })
    ]
  });
}

function zt({ title: o, description: u, canonicalPath: c, keywords: f, noindex: m = false, schemas: g = [] }) {
  const k = `${W.domain}${c === "/" ? "/" : c}`;
  E.useEffect(() => {
    document.title = o;
    const j = (R, B, _, U) => {
      let G = document.querySelector(R);
      if (!G) {
        G = document.createElement("meta");
        G.setAttribute(B, _);
        document.head.appendChild(G);
      }
      G.setAttribute("content", U);
    };
    j('meta[name="description"]', "name", "description", u);
    if (f) j('meta[name="keywords"]', "name", "keywords", f);
    j('meta[name="robots"]', "name", "robots", m ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large");
    j('meta[property="og:url"]', "property", "og:url", k);
    j('meta[property="og:title"]', "property", "og:title", o);
    j('meta[property="og:description"]', "property", "og:description", u);
    j('meta[name="twitter:title"]', "name", "twitter:title", o);
    j('meta[name="twitter:description"]', "name", "twitter:description", u);

    let N = document.querySelector('link[rel="canonical"]');
    if (!N) {
      N = document.createElement("link");
      N.setAttribute("rel", "canonical");
      document.head.appendChild(N);
    }
    N.setAttribute("href", k);
    document.querySelectorAll('script[data-lf-schema="true"]').forEach((R) => R.remove());
    g.forEach((R) => {
      const B = document.createElement("script");
      B.type = "application/ld+json";
      B.setAttribute("data-lf-schema", "true");
      B.textContent = JSON.stringify(R);
      document.head.appendChild(B);
    });
  }, [o, u, k, f, m, g]);
  return null;
}

function Nm({ onBookClick: o }) {
  const heroBadges = [
    { label: "MacBook Air & Pro", icon: pm, color: "#2563eb", bg: "rgba(37, 99, 235, 0.1)" },
    { label: "iPhone, iPad & AirPods", icon: LF_Smartphone, color: "#0891b2", bg: "rgba(8, 145, 178, 0.1)" },
    { label: "Chip Level & Logic Board", icon: um, color: "#e11d48", bg: "rgba(225, 29, 72, 0.1)" },
    { label: "Repair Warranty", icon: Uu, color: "#059669", bg: "rgba(5, 150, 105, 0.1)" }
  ];

  return i.jsx("section", {
    className: "lf-hero-bg border-b border-softsilver",
    children: i.jsxs("div", {
      className: "relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 pb-14 sm:px-6 sm:pb-20 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20 lg:pb-24",
      children: [
        i.jsxs("div", {
          className: "min-w-0 lg:col-span-6",
          children: [
            i.jsxs("div", {
              className: "lf-pill-badge",
              children: [
                i.jsx("span", { className: "lf-pulse-dot", "aria-hidden": "true" }),
                i.jsx("span", { className: "truncate", children: "Mac & Apple Division by Laptop Fixers" })
              ]
            }),
            i.jsxs("h1", {
              className: "mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.25rem]",
              children: [
                "Expert MacBook Repair ",
                i.jsx("span", { className: "lf-gradient-text", children: "in Central Pune." })
              ]
            }),
            i.jsx("p", {
              className: "mt-4 font-display text-lg font-semibold text-graphite sm:text-xl",
              children: "MacBook Air, MacBook Pro, iPhone, iPad & AirPods Repair."
            }),
            i.jsxs("p", {
              className: "mt-3 max-w-xl text-base leading-relaxed text-gray-600",
              children: [
                "From screen, battery, keyboard, and motherboard work to precision ",
                i.jsx("strong", { className: "font-semibold text-charcoal", children: "Chip Level Repair" }),
                ", ",
                i.jsx("strong", { className: "font-semibold text-charcoal", children: LF_BRAND }),
                " delivers trusted diagnostics across Pune with a clear quotation process."
              ]
            }),
            i.jsxs("div", {
              className: "lf-oow-note mt-4",
              children: [
                i.jsx(Au, { className: "h-4 w-4 shrink-0", "aria-hidden": "true" }),
                i.jsx("span", { children: LF_OOW_NOTE })
              ]
            }),
            i.jsxs("div", {
              className: "mt-7 flex flex-wrap items-center gap-3",
              children: [
                i.jsxs("button", {
                  type: "button",
                  onClick: () => openQuotePopup({}),
                  className: "lf-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap px-5 py-3 text-sm font-semibold text-white",
                  children: [
                    "Request Quote",
                    i.jsx(bt, { className: "h-4 w-4", "aria-hidden": "true" })
                  ]
                }),
                i.jsxs("a", {
                  href: LF_WA_DEFAULT_URL,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "lf-btn-whatsapp inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap px-5 py-3 text-sm font-semibold text-white",
                  children: [
                    i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                    "WhatsApp"
                  ]
                }),
                i.jsxs("a", {
                  href: W.phoneHref,
                  className: "lf-btn-secondary inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap px-5 py-3 text-sm font-semibold",
                  children: [
                    i.jsx(yr, { className: "h-4 w-4 text-electric", "aria-hidden": "true" }),
                    "Call ",
                    W.phone
                  ]
                }),
                i.jsx("a", {
                  href: "#repair-services",
                  className: "inline-flex min-h-[44px] items-center justify-center whitespace-nowrap px-2 py-2 text-sm font-semibold text-electric underline-offset-4 hover:underline",
                  children: "Explore Services →"
                })
              ]
            }),
            i.jsx("div", {
              className: "mt-7 grid grid-cols-2 gap-2.5 sm:gap-3",
              children: heroBadges.map((b) =>
                i.jsxs(
                  "div",
                  {
                    className: "flex h-full min-w-0 items-center gap-2.5 rounded-xl border border-softsilver/80 bg-white/90 px-3 py-2.5 shadow-sm",
                    children: [
                      i.jsx("span", {
                        className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                        style: { backgroundColor: b.bg, color: b.color },
                        children: i.jsx(b.icon, { className: "h-4 w-4", "aria-hidden": "true" })
                      }),
                      i.jsx("span", {
                        className: "min-w-0 text-xs font-semibold leading-snug text-charcoal",
                        children: b.label
                      })
                    ]
                  },
                  b.label
                )
              )
            }),
            i.jsxs("div", {
              className: "mt-6 flex items-start gap-2.5 border-t border-softsilver pt-5 text-sm text-graphite",
              children: [
                i.jsx(Fn, { className: "mt-0.5 h-4 w-4 shrink-0 text-electric", "aria-hidden": "true" }),
                i.jsxs("span", {
                  children: [
                    i.jsx("strong", { className: "font-semibold text-charcoal", children: W.shortLocation }),
                    " — Heart of Bajirao Road hardware market. Pickup & drop available."
                  ]
                })
              ]
            })
          ]
        }),
        i.jsx("div", {
          className: "min-w-0 lg:col-span-6",
          children: i.jsxs("div", {
            className: "relative",
            children: [
              i.jsx("div", {
                className: "lf-hero-frame",
                children: i.jsxs("div", {
                  className: "relative overflow-hidden rounded-xl bg-white",
                  children: [
                    i.jsx("img", {
                      src: "/images/hero-workstation.jpg",
                      alt: `Unbranded aluminum MacBook on colorful technician workstation at ${LF_BRAND} with logic board inspection tools`,
                      width: 1200,
                      height: 675,
                      fetchPriority: "high",
                      decoding: "async",
                      className: "aspect-[16/10] w-full object-cover"
                    }),
                    i.jsxs("div", {
                      className: "absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow-md backdrop-blur-md",
                      style: { backgroundColor: "rgba(15, 23, 42, 0.78)" },
                      children: [
                        i.jsx("span", {
                          className: "h-2 w-2 rounded-full",
                          style: { backgroundColor: "#34d399" },
                          "aria-hidden": "true"
                        }),
                        "Central Pune Repair Lab"
                      ]
                    })
                  ]
                })
              }),
              i.jsxs("div", {
                className: "lf-floating-glass mt-4 flex items-center gap-4 p-3 sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:max-w-xs",
                children: [
                  i.jsx("img", {
                    src: "/images/motherboard-repair.jpg",
                    alt: "Close-up view of colorful MacBook motherboard component diagnostics",
                    width: 160,
                    height: 120,
                    loading: "eager",
                    decoding: "async",
                    className: "h-16 w-20 shrink-0 rounded-lg object-cover shadow-sm"
                  }),
                  i.jsxs("div", {
                    className: "min-w-0 text-xs",
                    children: [
                      i.jsx("p", {
                        className: "font-bold uppercase tracking-wider text-electric",
                        children: "Board Diagnostics"
                      }),
                      i.jsx("p", {
                        className: "mt-0.5 font-medium text-charcoal",
                        children: "Clean bench inspection before every quotation."
                      })
                    ]
                  })
                ]
              })
            ]
          })
        })
      ]
    })
  });
}

const so = [
  {
    slug: "screen-repair",
    route: "/macbook-screen-repair",
    shortTitle: "MacBook Screen Repair",
    title: "MacBook Screen Repair & Display Replacement",
    seoTitle: `MacBook Screen Replacement in Pune | ${LF_BRAND}`,
    seoDescription: `MacBook Air and MacBook Pro screen repair and display replacement in Central Pune by ${LF_BRAND}. Broken display, cracked glass, black screen, and flickering display diagnostics at Marathe Palace, Bajirao Road.`,
    keywords: "MacBook Screen Replacement Pune, MacBook Display Repair Bajirao Road, MacBook Repair Pune",
    summary: "Display inspection and screen replacement for cracked panels, dead backlights, vertical lines, and flickering displays.",
    overview: `Display damage or flex-cable faults can make a MacBook unusable for daily work. At ${LF_BRAND} in Central Pune, our technicians inspect whether the fault lies in the LCD panel, display assembly, hinge cable, or logic board backlight circuit before providing a repair quotation.`,
    symptoms: [
      "Broken display glass or impact cracks",
      "Cracked internal LCD showing ink blotches or lines",
      "Black screen even when the MacBook powers on",
      "Flickering display brightness or backlight drop",
      "Distorted colors and display-related hinge issues"
    ],
    diagnosticProcess: [
      "External monitor test to rule out GPU or logic board output faults",
      "Visual and connector inspection of display cable and hinges",
      "Model verification for exact display assembly compatibility",
      "Written quotation with warranty terms before ordering or installing parts"
    ],
    image: "/images/screen-repair.jpg",
    imageAlt: "MacBook aluminum display assembly showing vivid color calibration glow on an anti-static repair mat during screen replacement"
  },
  {
    slug: "battery-repair",
    route: "/macbook-battery-repair",
    shortTitle: "MacBook Battery Repair",
    title: "MacBook Battery Replacement & Power Cell Assessment",
    seoTitle: `MacBook Battery Replacement Pune | ${LF_BRAND}`,
    seoDescription: `MacBook battery testing and replacement at Marathe Palace, Bajirao Road, Pune by ${LF_BRAND}. Quick drain, swollen battery safety inspection, and charging checks for MacBook Air & Pro.`,
    keywords: "MacBook Battery Replacement Pune, MacBook Not Charging Pune, Apple Laptop Repair Pune",
    summary: "Safe assessment and replacement for rapidly draining, non-charging, warning-status, or physically swollen MacBook batteries.",
    overview: `Aging or degraded lithium-polymer cells reduce portability and can put physical pressure on the trackpad and bottom case if swollen. At ${LF_BRAND}, we assess battery cycle health, adapter charging current, and power management circuits before replacing worn batteries cleanly.`,
    symptoms: [
      "Battery draining quickly during normal usage",
      "MacBook not charging or dropping off power unexpectedly",
      "System Service Recommended battery health warning",
      "Swollen battery lifting the trackpad or bottom casing",
      "Need for safe battery removal and replacement"
    ],
    diagnosticProcess: [
      "Charger and USB-C / MagSafe port power-draw verification",
      "Physical safety inspection for cell swelling around chassis seams",
      "Full cycle-count and power-retention diagnostics",
      "Careful cell replacement, calibration check, and quotation-backed warranty note"
    ],
    image: "/images/battery-repair.jpg",
    imageAlt: "Opened aluminum MacBook chassis exposing internal battery pack and colorful precision drivers on teal ESD mat"
  },
  {
    slug: "keyboard-repair",
    route: "/macbook-keyboard-repair",
    shortTitle: "MacBook Keyboard Repair",
    title: "MacBook Keyboard Repair & Keycap Troubleshooting",
    seoTitle: `MacBook Keyboard Repair in Pune | ${LF_BRAND}`,
    seoDescription: `MacBook keyboard repair in Pune by ${LF_BRAND} for unresponsive keyboards, single faulty keys, stuck keys, and liquid spill keyboard faults at Marathe Palace, Bajirao Road.`,
    keywords: "MacBook Keyboard Repair Pune, MacBook Liquid Spill Keyboard Pune, MacBook Repair Bajirao Road",
    summary: "Diagnostic inspection and keyboard repair for dead keys, repeating characters, physical keycap damage, and liquid-affected keyboards.",
    overview: `Whether a few keys stop registering or minor spills cause sticky input and trackpad erratic behavior, ${LF_BRAND} evaluates both the keyboard matrix and flex interconnects so only the necessary assembly work is quoted.`,
    symptoms: [
      "Entire MacBook keyboard or numeric row not responding",
      "Individual keys not working or typing double characters",
      "Physical scissor-mechanism or keycap damage",
      "Liquid-related keyboard malfunction and corrosion checks"
    ],
    diagnosticProcess: [
      "Key-by-key input testing inside diagnostics mode",
      "Internal flex-cable and liquid-indicator check to ensure logic board safety",
      "Assessment for targeted key mechanism repair versus full top-case/keyboard module replacement",
      "Clear cost & timeline estimate prior to repair"
    ],
    image: "/images/keyboard-repair.jpg",
    imageAlt: "Close-up of a vibrant backlit MacBook aluminum keyboard deck and colorful precision repair tools"
  },
  {
    slug: "motherboard-repair",
    route: "/macbook-motherboard-repair",
    shortTitle: "Motherboard & Logic Board Repair",
    title: "MacBook Motherboard & Logic Board Diagnostics and Repair",
    seoTitle: `MacBook Motherboard & Logic Board Repair Pune | ${LF_BRAND}`,
    seoDescription: `Component-level MacBook motherboard and logic board inspection in Central Pune by ${LF_BRAND} for no-power faults, charging IC checks, and spill recovery at Bajirao Road.`,
    keywords: "MacBook Motherboard Repair Pune, MacBook Logic Board Repair Pune, MacBook Service Centre Pune",
    summary: "Microscope inspection and component-level logic board diagnostics for dead MacBooks, charging failures, and liquid spills.",
    overview: `When a MacBook refuses to power on or stops negotiating USB-C power, an accurate logic board diagnosis at ${LF_BRAND} can often isolate damaged power rails or corroded SMD components—subject to actual technical capability verified during bench testing.`,
    symptoms: [
      "MacBook completely dead / not powering on",
      "Intermittent shutdowns or USB-C power rail faults",
      "Requires component-level power & short-circuit diagnostics",
      "Liquid spill corrosion requiring logic board inspection",
      "Chip-level repair feasibility evaluated per board revision"
    ],
    diagnosticProcess: [
      "Thermal and multimeter rail tracing across main power buses",
      "Microscopic inspection for oxidation, burned resistors, or lifted pads",
      "Transparent feasibility update explaining whether component-level repair is viable",
      "Post-repair stress testing once customer approves the quotation"
    ],
    image: "/images/motherboard-repair.jpg",
    imageAlt: "Macro bench inspection of a vibrant sapphire-and-gold MacBook logic board under focused microscope lighting with probes"
  },
  {
    slug: "chip-level-repair",
    route: "/chip-level-repair",
    shortTitle: "Chip Level Repair",
    title: "Chip Level Repair & Micro-Soldering Services",
    seoTitle: `Chip Level Repair in Pune | MacBook, iPhone & iPad | ${LF_BRAND}`,
    seoDescription: `Precision chip-level repair and micro-soldering in Pune by ${LF_BRAND}. Power IC, charging IC, GPU/SMC, short-circuit, and dead logic board diagnostics at Marathe Palace, Bajirao Road.`,
    keywords: "Chip Level Repair Pune, MacBook Chip Level Repair Pune, iPhone Chip Level Repair Pune, Micro Soldering Pune",
    summary: "Microscope-guided chip-level repair and micro-soldering for power ICs, charging controllers, short circuits, and dead boards.",
    overview: `Instead of costly whole-board replacements, ${LF_BRAND} performs targeted chip-level diagnostics and SMD micro-soldering for out-of-warranty MacBook, iPhone, and iPad logic boards. Every board is evaluated under a microscope before issuing a clear repair estimate.`,
    symptoms: [
      "Dead device / no power or zero charging response",
      "Faulty charging IC, power management IC (PMIC), or backlight IC",
      "Short circuits on main power rails or liquid-spill oxidation",
      "No display, Wi-Fi/audio IC faults, or USB-C controller failure",
      "Intermittent restarts and overheating caused by faulty board components"
    ],
    diagnosticProcess: [
      "Thermal camera and multimeter probing to isolate shorted rails and ICs",
      "Microscopic board inspection for corroded pads, capacitors, and burnt chips",
      "Feasibility confirmation and written quotation before micro-soldering begins",
      "Post-repair load testing, thermal stability check, and invoice warranty note"
    ],
    image: "/images/motherboard-repair.jpg",
    imageAlt: "Precision chip-level micro-soldering and logic board diagnostics under microscope illumination"
  },
  {
    slug: "software-support",
    route: "/macbook-software-support",
    shortTitle: "MacBook Software Support",
    title: "macOS Recovery, Installation & Software Troubleshooting",
    seoTitle: `MacBook macOS Installation & Software Support Pune | ${LF_BRAND}`,
    seoDescription: `Clean macOS installation, startup troubleshooting, folder-with-question-mark errors, recovery assistance, and performance tune-ups at ${LF_BRAND}, Pune.`,
    keywords: "MacBook Software Support Pune, macOS Recovery Bajirao Road, Apple Laptop Repair Pune",
    summary: "Startup troubleshooting, macOS installation, recovery assistance, and system performance diagnostics for Intel & Apple Silicon Macs.",
    overview: `Boot loops, interrupted macOS updates, corrupted startup disks, or sluggish performance do not always require hardware replacement. At ${LF_BRAND}, we run hardware health verification alongside clean macOS recovery and system troubleshooting.`,
    symptoms: [
      "Clean macOS installation and OS upgrade failures",
      "MacBook stuck on loading bar or flashing folder icon",
      "Frequent kernel panics and software-related faults",
      "macOS recovery utility and startup disk assistance",
      "System storage pressure and performance troubleshooting"
    ],
    diagnosticProcess: [
      "SSD health and partition integrity verification before any OS changes",
      "Data backup consultation prior to clean macOS installation when possible",
      "Apple Silicon DFU/Recovery firmware restore assistance where supported",
      "Thermal and background-process performance verification"
    ],
    image: "/images/software-support.jpg",
    imageAlt: "Vibrant silver aluminum MacBook running colorful macOS system diagnostics and recovery tools on a warm studio desk"
  }
];

const Ae = [
  {
    id: "workstation",
    title: "Technician Workstation & Diagnostics",
    category: "Workshop Setup",
    image: "/images/hero-workstation.jpg",
    alt: "MacBook open on colorful ESD technician bench alongside digital microscope and anodized screwdriver kit",
    caption: "Primary MacBook diagnostic workstation configured at Marathe Palace, Bajirao Road."
  },
  {
    id: "logic-board",
    title: "Logic Board & Motherboard Inspection",
    category: "Motherboard Repair",
    image: "/images/motherboard-repair.jpg",
    alt: "Close-up macro photograph of vibrant sapphire-and-gold MacBook logic board circuits and diagnostic probe tips",
    caption: "Detailed board-level inspection for power rails, shorts, and component faults."
  },
  {
    id: "display-assembly",
    title: "MacBook Display Assembly Replacement",
    category: "Screen Repair",
    image: "/images/screen-repair.jpg",
    alt: "Aluminum MacBook Retina display assembly showing vibrant calibration colors on anti-static mat",
    caption: "Careful hinge, flex-cable alignment, and panel testing for screen repairs."
  },
  {
    id: "battery-service",
    title: "Internal Battery Cell Inspection & Replacement",
    category: "Battery Repair",
    image: "/images/battery-repair.jpg",
    alt: "Top-down view of opened MacBook chassis on teal ESD mat showing internal battery cells and colored torque drivers",
    caption: "Checking swelling risk, power connectors, and clean replacement cell installation."
  },
  {
    id: "keyboard-deck",
    title: "Keyboard & Top-Case Precision Service",
    category: "Keyboard Repair",
    image: "/images/keyboard-repair.jpg",
    alt: "Close-up photograph of illuminated MacBook backlit keyboard and colorful precision ESD cleaning tools",
    caption: "Key mechanism verification and flex inspection for liquid-affected or stuck keys."
  },
  {
    id: "macos-diagnostics",
    title: "macOS Recovery & Startup Diagnostics",
    category: "Software Support",
    image: "/images/software-support.jpg",
    alt: "Clean aluminum MacBook running colorful system diagnostic utilities on a warm studio bench",
    caption: "Storage integrity verification, OS installation, and startup fault resolution."
  }
];

function Sm() {
  const services = so;

  return i.jsx("section", {
    id: "repair-services",
    className: "lf-section-soft border-b border-softsilver py-16 sm:py-24",
    children: i.jsxs("div", {
      className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
      children: [
        i.jsxs("div", {
          className: "flex flex-col justify-between gap-4 border-b border-softsilver pb-8 md:flex-row md:items-end",
          children: [
            i.jsxs("div", {
              className: "max-w-2xl",
              children: [
                i.jsx("span", {
                  className: "lf-pill-badge",
                  children: "Confirmed Repair Services"
                }),
                i.jsx("h2", {
                  className: "mt-3 font-display text-3xl font-extrabold text-charcoal sm:text-4xl",
                  children: "Precision Apple Hardware, Chip Level & Software Repair"
                })
              ]
            }),
            i.jsxs("div", {
              className: "flex flex-wrap gap-2 text-xs font-semibold",
              children: [
                i.jsx(V, { to: "/macbook-air-repair", className: "lf-btn-secondary px-3.5 py-2", children: "MacBook Air →" }),
                i.jsx(V, { to: "/macbook-pro-repair", className: "lf-btn-secondary px-3.5 py-2", children: "MacBook Pro →" }),
                i.jsx(V, { to: "/iphone-repair", className: "lf-btn-secondary px-3.5 py-2", children: "iPhone →" }),
                i.jsx(V, { to: "/ipad-repair", className: "lf-btn-secondary px-3.5 py-2", children: "iPad →" }),
                i.jsx(V, { to: "/airpods-repair", className: "lf-btn-secondary px-3.5 py-2", children: "AirPods →" })
              ]
            })
          ]
        }),
        i.jsx("div", {
          className: "mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3",
          children: services.map((c, f) => {
            const theme = LF_SERVICE_THEMES[c.slug] || LF_SERVICE_THEMES["screen-repair"];
            return i.jsxs(
              "article",
              {
                className: "lf-card-hover group flex h-full min-w-0 flex-col justify-between overflow-hidden",
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("div", {
                        className: "h-1.5 w-full",
                        style: { background: theme.gradient }
                      }),
                      i.jsxs("div", {
                        className: "p-6 pb-1",
                        children: [
                          i.jsxs("div", {
                            className: "flex flex-wrap items-center justify-between gap-2",
                            children: [
                              i.jsxs("span", {
                                className: "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider",
                                style: { backgroundColor: theme.softBg, color: theme.color },
                                children: [
                                  i.jsx(theme.icon, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                                  "0",
                                  f + 1,
                                  " • Service"
                                ]
                              }),
                              i.jsx(V, {
                                to: c.route,
                                className: "text-xs font-semibold text-charcoal hover:text-electric",
                                children: "Details →"
                              })
                            ]
                          }),
                          i.jsx("div", {
                            className: "mt-4 overflow-hidden rounded-xl border border-softsilver/80 bg-lightgrey",
                            children: i.jsx("img", {
                              src: c.image,
                              alt: c.imageAlt,
                              width: 800,
                              height: 520,
                              loading: "lazy",
                              decoding: "async",
                              className: "media-zoom aspect-[16/10] w-full object-cover"
                            })
                          }),
                          i.jsx("h3", {
                            className: "mt-5 font-display text-xl font-bold text-charcoal group-hover:text-electric",
                            children: i.jsx(V, { to: c.route, children: c.shortTitle })
                          }),
                          i.jsx("p", {
                            className: "mt-2 text-sm leading-relaxed text-gray-600",
                            children: c.summary
                          }),
                          i.jsx("ul", {
                            className: "mt-4 space-y-2 text-xs text-graphite",
                            children: c.symptoms.slice(0, 4).map((m) =>
                              i.jsxs(
                                "li",
                                {
                                  className: "flex items-start gap-2",
                                  children: [
                                    i.jsx("span", {
                                      className: "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                                      style: { backgroundColor: theme.color },
                                      "aria-hidden": "true"
                                    }),
                                    i.jsx("span", { children: m })
                                  ]
                                },
                                m
                              )
                            )
                          })
                        ]
                      })
                    ]
                  }),
                  i.jsx("div", {
                    className: "mx-6 mt-5 border-t border-softsilver/70 py-4",
                    children: i.jsxs(V, {
                      to: c.route,
                      className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors",
                      style: { color: theme.color },
                      children: [
                        "Inspect ",
                        c.shortTitle,
                        " Process",
                        i.jsx(bt, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                      ]
                    })
                  })
                ]
              },
              c.slug
            );
          })
        })
      ]
    })
  });
}

const In = [
  {
    id: "air",
    name: "MacBook Air",
    route: "/macbook-air-repair",
    icon: pm,
    color: "#2563eb",
    tagline: "Thin-chassis display, battery, keyboard & logic board support",
    description: "Focused out-of-warranty repair and diagnostics for thin-profile MacBook Air notebooks across Intel-based and Apple Silicon M1, M2, M3, and M4 generations.",
    architectures: [
      "Intel-based MacBook Air",
      "Apple Silicon M1",
      "Apple Silicon M2",
      "Apple Silicon M3",
      "Apple Silicon M4",
      "Not sure — check during inspection"
    ],
    commonServices: [
      "Retina / Liquid Retina display assembly replacement checks",
      "Battery drain & swollen cell assessment",
      "Keyboard, trackpad, chip-level & liquid spill bench testing",
      "Charging port / USB-C rail & macOS recovery troubleshooting"
    ],
    verificationNote: "Exact model identifier (printed on the underside casing, e.g. Model Axxxx) is verified during diagnosis to confirm parts availability before quoting. Repairing only Out Of Warranty products."
  },
  {
    id: "pro",
    name: "MacBook Pro",
    route: "/macbook-pro-repair",
    icon: pm,
    color: "#4f46e5",
    tagline: "Workstation-grade thermal, logic board, screen & battery service",
    description: "Component-level and chip-level inspection and assembly repair for out-of-warranty MacBook Pro laptops across Intel and Apple Silicon M1, M2, M3, and M4 lines.",
    architectures: [
      "Intel-based MacBook Pro",
      "Apple Silicon M1",
      "Apple Silicon M2",
      "Apple Silicon M3",
      "Apple Silicon M4",
      "Not sure — check during inspection"
    ],
    commonServices: [
      "Cracked or black display replacement feasibility & hinge flex inspection",
      "High-capacity multi-cell battery health evaluation and replacement",
      "Chip-level & logic board diagnostics for power-delivery faults",
      "Keyboard repair, cooling maintenance & macOS troubleshooting"
    ],
    verificationNote: "Repair feasibility and part lead times depend on exact screen size and chip generation — confirmed in your individual quotation. Repairing only Out Of Warranty products."
  },
  {
    id: "iphone",
    name: "iPhone",
    route: "/iphone-repair",
    icon: LF_Smartphone,
    color: "#0891b2",
    tagline: "Screen, battery, charging port & chip-level motherboard repair",
    description: "Independent out-of-warranty iPhone diagnostics and hardware repair for cracked screens, battery drain, charging faults, back glass damage, and logic board IC issues.",
    architectures: [
      "iPhone X / 11 Series",
      "iPhone 12 / 13 Series",
      "iPhone 14 Series",
      "iPhone 15 / 16 Series",
      "Older iPhone Models",
      "Not sure — check during inspection"
    ],
    commonServices: [
      "OLED / LCD display & touch panel replacement",
      "Battery replacement & charging port / IC repair",
      "Back glass, camera module & speaker/mic troubleshooting",
      "Chip-level motherboard repair for dead or liquid-damaged iPhones"
    ],
    verificationNote: "Parts compatibility and repair cost are confirmed after physical inspection of your exact iPhone model. Repairing only Out Of Warranty products."
  },
  {
    id: "ipad",
    name: "iPad",
    route: "/ipad-repair",
    icon: LF_Tablet,
    color: "#7c3aed",
    tagline: "Display/glass, battery, charging port & board-level iPad repair",
    description: "Specialist out-of-warranty iPad servicing across iPad, iPad Air, iPad Pro, and iPad mini for broken glass, display lines, battery replacement, and power faults.",
    architectures: [
      "iPad (Standard)",
      "iPad Air",
      "iPad Pro",
      "iPad mini",
      "Not sure — check during inspection"
    ],
    commonServices: [
      "Cracked digitizer glass & LCD / OLED display replacement",
      "Battery replacement & rapid-drain assessment",
      "USB-C / Lightning charging port repair & audio issues",
      "Chip-level logic board diagnostics for no-power or water-damaged iPads"
    ],
    verificationNote: "Model code (Axxxx on back casing) is verified during diagnosis before quoting. Repairing only Out Of Warranty products."
  },
  {
    id: "airpods",
    name: "AirPods",
    route: "/airpods-repair",
    icon: LF_Headphones,
    color: "#059669",
    tagline: "Battery, charging case, sound & mic diagnostics for AirPods",
    description: "Out-of-warranty inspection and repair support for AirPods, AirPods Pro, and AirPods Max experiencing battery drain, charging case failure, or audio imbalance.",
    architectures: [
      "AirPods (1st / 2nd / 3rd / 4th Gen)",
      "AirPods Pro (1st / 2nd Gen)",
      "AirPods Max",
      "Not sure — check during inspection"
    ],
    commonServices: [
      "Charging case port, hinge & power-rail diagnostics",
      "Rapid battery drain & one-side-not-charging checks",
      "Low volume, crackling audio & microphone troubleshooting",
      "Connectivity & pairing fault inspection"
    ],
    verificationNote: "Repair feasibility is evaluated per generation after bench inspection at Bajirao Road. Repairing only Out Of Warranty products."
  }
];

const no = [
  "Intel-based MacBook",
  "Apple Silicon M1",
  "Apple Silicon M2",
  "Apple Silicon M3",
  "Apple Silicon M4",
  "Not sure — check during inspection"
];

function $u({ onSelectModel: o }) {
  const [u, c] = E.useState("air");
  const g = In.find((j) => j.id === u) || In[0];
  const [f, m] = E.useState(g.architectures[0]);

  E.useEffect(() => {
    m(g.architectures[0]);
  }, [g.id]);

  const k = () => {
    if (o) o({ model: g.name, chip: f });
    const j = document.getElementById("enquiry-form");
    if (j) {
      j.scrollIntoView({ behavior: "smooth" });
    } else {
      openQuotePopup({ model: g.name });
    }
  };

  return i.jsx("section", {
    className: "border-b border-softsilver bg-white py-16 sm:py-24",
    children: i.jsxs("div", {
      className: "mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8",
      children: [
        i.jsxs("div", {
          className: "min-w-0 lg:col-span-6",
          children: [
            i.jsx("span", {
              className: "lf-pill-badge",
              children: "Apple Products We Repair"
            }),
            i.jsx("h2", {
              className: "mt-3 font-display text-3xl font-extrabold text-charcoal sm:text-4xl",
              children: "Select Your MacBook, iPhone, iPad or AirPods"
            }),
            i.jsx("p", {
              className: "mt-3 text-base leading-relaxed text-gray-600",
              children: "Choose your Apple product line and model generation below to review repair focus areas and request a quick out-of-warranty quote."
            }),
            i.jsxs("div", {
              className: "mt-7",
              children: [
                i.jsx("p", {
                  className: "text-xs font-bold uppercase tracking-wider text-graphite",
                  children: "1. Select Product"
                }),
                i.jsx("div", {
                  className: "mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-3",
                  children: In.map((j) => {
                    const N = u === j.id;
                    const PIcon = j.icon || pm;
                    return i.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => c(j.id),
                        "aria-pressed": N,
                        className: `flex min-h-[60px] min-w-0 items-center gap-2.5 rounded-xl border px-3 py-3 text-left transition sm:gap-3 sm:px-4 ${N ? "lf-model-card-active" : "border-softsilver bg-lightgrey text-charcoal hover:border-electric"}`,
                        children: [
                          i.jsx("span", {
                            className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-9 sm:w-9",
                            style: {
                              backgroundColor: N ? "rgba(255,255,255,0.16)" : `${j.color || "#2563eb"}18`,
                              color: N ? "#38bdf8" : (j.color || "#2563eb")
                            },
                            children: i.jsx(PIcon, { className: "h-4 w-4 sm:h-5 sm:w-5", "aria-hidden": "true" })
                          }),
                          i.jsx("span", {
                            className: "font-display text-sm font-bold",
                            children: j.name
                          })
                        ]
                      },
                      j.id
                    );
                  })
                })
              ]
            }),
            i.jsxs("div", {
              className: "mt-6",
              children: [
                i.jsx("p", {
                  className: "text-xs font-bold uppercase tracking-wider text-graphite",
                  children: "2. Select Model / Series (Optional)"
                }),
                i.jsx("div", {
                  className: "mt-2.5 flex flex-wrap gap-2",
                  children: g.architectures.map((j) => {
                    const N = f === j;
                    return i.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => m(j),
                        "aria-pressed": N,
                        className: `lf-chip-pill min-h-[40px] border px-4 py-2 text-xs font-semibold ${N ? "lf-chip-pill-active" : "border-softsilver bg-white text-graphite hover:border-electric hover:text-charcoal"}`,
                        children: j
                      },
                      j
                    );
                  })
                })
              ]
            }),
            i.jsxs("div", {
              className: "mt-8 flex flex-wrap items-center gap-3",
              children: [
                i.jsxs("button", {
                  type: "button",
                  onClick: k,
                  className: "lf-btn-primary inline-flex min-h-[46px] items-center gap-2 px-6 py-3 text-sm font-semibold text-white",
                  children: [
                    "Enquire for ",
                    g.name,
                    i.jsx(bt, { className: "h-4 w-4", "aria-hidden": "true" })
                  ]
                }),
                i.jsxs(V, {
                  to: g.route,
                  className: "lf-btn-secondary inline-flex min-h-[46px] items-center px-5 py-3 text-sm font-semibold",
                  children: ["Read dedicated ", g.name, " page →"]
                })
              ]
            })
          ]
        }),
        i.jsxs("div", {
          className: "lf-card min-w-0 overflow-hidden lg:col-span-6",
          children: [
            i.jsxs("div", {
              className: "flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-white",
              style: { background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)" },
              children: [
                i.jsxs("div", {
                  className: "flex items-center gap-2 text-xs font-bold uppercase tracking-wider",
                  children: [
                    i.jsx(um, { className: "h-4 w-4 shrink-0", style: { color: "#38bdf8" }, "aria-hidden": "true" }),
                    i.jsxs("span", { children: [g.name, " • ", f] })
                  ]
                }),
                i.jsx("span", {
                  className: "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                  style: { backgroundColor: "rgba(255,255,255,0.16)" },
                  children: "Selected"
                })
              ]
            }),
            i.jsxs("div", {
              className: "p-6 sm:p-8",
              children: [
                i.jsx("h3", {
                  className: "font-display text-2xl font-bold text-charcoal",
                  children: g.tagline
                }),
                i.jsx("p", {
                  className: "mt-2 text-sm leading-relaxed text-gray-600",
                  children: g.description
                }),
                i.jsx("ul", {
                  className: "mt-6 space-y-3 border-t border-softsilver pt-5 text-sm text-charcoal",
                  children: g.commonServices.map((j) =>
                    i.jsxs(
                      "li",
                      {
                        className: "flex items-start gap-2.5",
                        children: [
                          i.jsx("span", {
                            className: "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                            style: { backgroundColor: "rgba(37, 99, 235, 0.1)", color: "#2563eb" },
                            children: i.jsx(oo, { className: "h-3 w-3", "aria-hidden": "true" })
                          }),
                          i.jsx("span", { children: j })
                        ]
                      },
                      j
                    )
                  )
                }),
                i.jsxs("div", {
                  className: "mt-6 flex items-start gap-2.5 rounded-xl border p-4 text-xs leading-relaxed text-graphite",
                  style: { backgroundColor: "#eff6ff", borderColor: "rgba(37, 99, 235, 0.22)" },
                  children: [
                    i.jsx(Au, { className: "mt-0.5 h-4 w-4 shrink-0 text-electric", "aria-hidden": "true" }),
                    i.jsx("span", { children: g.verificationNote })
                  ]
                })
              ]
            })
          ]
        })
      ]
    })
  });
}

function Cm() {
  const badgeColors = [
    "#2563eb",
    "#0891b2",
    "#059669",
    "#7c3aed",
    "#d97706",
    "#ec4899",
    "#0284c7"
  ];
  return i.jsx("section", {
    className: "lf-dark-section border-b border-graphite py-16 text-white sm:py-24",
    children: i.jsxs("div", {
      className: "relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8",
      children: [
        i.jsxs("div", {
          className: "min-w-0 lg:col-span-4",
          children: [
            i.jsx("span", {
              className: "inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-widest",
              style: { backgroundColor: "rgba(56, 189, 248, 0.14)", color: "#38bdf8", border: "1px solid rgba(56, 189, 248, 0.3)" },
              children: `Why Choose ${LF_BRAND}`
            }),
            i.jsx("h2", {
              className: "mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl",
              children: "Built Around Clear Diagnostics & Direct Communication."
            }),
            i.jsx("p", {
              className: "mt-4 text-sm leading-relaxed text-gray-300",
              children: `Located at Marathe Palace on Bajirao Road, ${LF_BRAND} follows an inspection-first repair workflow so you know what is faulty and what the quotation covers before approving any work.`
            }),
            i.jsxs("div", {
              className: "lf-dark-card mt-7 p-5",
              children: [
                i.jsx("p", {
                  className: "text-xs font-bold uppercase tracking-wider",
                  style: { color: "#38bdf8" },
                  children: "Direct Workshop Desk"
                }),
                i.jsx("p", {
                  className: "mt-1.5 font-display text-base font-bold text-white",
                  children: LF_BRAND
                }),
                i.jsx("p", {
                  className: "mt-1 text-xs text-gray-300",
                  children: W.shortLocation
                }),
                i.jsxs("div", {
                  className: "mt-4 flex flex-wrap gap-2",
                  children: [
                    i.jsxs("a", {
                      href: LF_WA_DEFAULT_URL,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "lf-btn-whatsapp inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white",
                      children: [
                        i.jsx(LF_WhatsAppIcon, { className: "h-3.5 w-3.5" }),
                        "WhatsApp"
                      ]
                    }),
                    i.jsxs("a", {
                      href: W.phoneHref,
                      className: "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition",
                      style: { backgroundColor: "#2563eb" },
                      children: [
                        i.jsx(yr, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                        W.phone
                      ]
                    }),
                    i.jsx("button", {
                      type: "button",
                      onClick: () => openQuotePopup({ serviceMode: "Out-of-Warranty Estimate" }),
                      className: "inline-flex items-center rounded-lg border px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white",
                      style: { borderColor: "rgba(255,255,255,0.25)" },
                      children: "Request Quote →"
                    })
                  ]
                })
              ]
            })
          ]
        }),
        i.jsx("div", {
          className: "grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-8",
          children: vm.map((o, u) => {
            const accent = badgeColors[u % badgeColors.length];
            return i.jsxs(
              "div",
              {
                className: "lf-dark-card h-full min-w-0 p-5 sm:p-6",
                children: [
                  i.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [
                      i.jsxs("span", {
                        className: "inline-flex h-7 w-9 items-center justify-center rounded-lg text-xs font-extrabold text-white",
                        style: { backgroundColor: accent },
                        children: ["0", u + 1]
                      }),
                      i.jsx(LF_Sparkles, {
                        className: "h-4 w-4",
                        style: { color: accent },
                        "aria-hidden": "true"
                      })
                    ]
                  }),
                  i.jsx("h3", {
                    className: "mt-3 font-display text-lg font-bold text-white",
                    children: o.title
                  }),
                  i.jsx("p", {
                    className: "mt-1.5 text-sm leading-relaxed text-gray-300",
                    children: o.description
                  })
                ]
              },
              o.title
            );
          })
        })
      ]
    })
  });
}

function Hu({ onRequestPickup: o }) {
  const u = () => {
    if (o) o();
    const c = document.getElementById("enquiry-form");
    if (c) {
      c.scrollIntoView({ behavior: "smooth" });
    } else {
      openQuotePopup({ serviceMode: "Pickup / Drop Enquiry" });
    }
  };

  return i.jsx("section", {
    id: "pickup-drop",
    className: "lf-tint-blue border-b border-softsilver py-16 sm:py-24",
    children: i.jsx("div", {
      className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
      children: i.jsxs("div", {
        className: "grid items-start gap-12 lg:grid-cols-12",
        children: [
          i.jsxs("div", {
            className: "min-w-0 lg:col-span-5",
            children: [
              i.jsxs("div", {
                className: "lf-pill-badge",
                children: [
                  i.jsx(hm, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                  "Pickup and Drop Available"
                ]
              }),
              i.jsx("h2", {
                className: "mt-4 font-display text-3xl font-extrabold text-charcoal sm:text-4xl",
                children: "MacBook Repair Made Convenient – Pickup and Drop Available."
              }),
              i.jsx("p", {
                className: "mt-4 text-base leading-relaxed text-gray-600",
                children: "Unable to visit Bajirao Road immediately? Schedule a pickup request with your MacBook model and issue. Pickup charges, service radius, and pickup slot availability are confirmed directly upon enquiry."
              }),
              i.jsxs("div", {
                className: "mt-7 flex flex-wrap gap-3",
                children: [
                  i.jsxs("button", {
                    type: "button",
                    onClick: u,
                    className: "lf-btn-primary inline-flex min-h-[46px] items-center gap-2 px-5 py-3 text-sm font-semibold text-white",
                    children: [
                      "Request Pickup",
                      i.jsx(bt, { className: "h-4 w-4", "aria-hidden": "true" })
                    ]
                  }),
                  i.jsxs("a", {
                    href: gm(`Hello ${LF_BRAND}, I would like to schedule a MacBook pickup and drop in Pune.`),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "lf-btn-whatsapp inline-flex min-h-[46px] items-center gap-2 px-5 py-3 text-sm font-semibold text-white",
                    children: [
                      i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                      "WhatsApp Pickup"
                    ]
                  }),
                  i.jsxs("a", {
                    href: W.phoneHref,
                    className: "lf-btn-secondary inline-flex min-h-[46px] items-center gap-2 px-5 py-3 text-sm font-semibold",
                    children: [
                      i.jsx(yr, { className: "h-4 w-4 text-electric", "aria-hidden": "true" }),
                      "Call ",
                      W.phone
                    ]
                  })
                ]
              })
            ]
          }),
          i.jsx("div", {
            className: "min-w-0 lg:col-span-7",
            children: i.jsx("ol", {
              className: "grid gap-4 sm:grid-cols-2",
              children: wm.map((c, f) =>
                i.jsxs(
                  "li",
                  {
                    className: "lf-card-hover h-full min-w-0 p-5 sm:p-6",
                    children: [
                      i.jsxs("span", {
                        className: "inline-flex items-center rounded-full px-3 py-1 font-display text-[11px] font-extrabold tracking-widest",
                        style: { backgroundColor: "rgba(37, 99, 235, 0.1)", color: "#2563eb" },
                        children: ["STEP 0", f + 1]
                      }),
                      i.jsx("p", {
                        className: "mt-3 text-sm font-medium leading-relaxed text-charcoal",
                        children: c
                      })
                    ]
                  },
                  c
                )
              )
            })
          })
        ]
      })
    })
  });
}

function co() {
  return i.jsx("section", {
    className: "border-b border-softsilver bg-white py-14 sm:py-20",
    children: i.jsx("div", {
      className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
      children: i.jsxs("div", {
        className: "lf-warranty-banner flex flex-col items-start justify-between gap-8 p-7 text-white sm:p-12 lg:flex-row lg:items-center",
        children: [
          i.jsxs("div", {
            className: "max-w-2xl min-w-0",
            children: [
              i.jsxs("div", {
                className: "inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-widest",
                style: { backgroundColor: "rgba(52, 211, 153, 0.16)", color: "#6ee7b7", border: "1px solid rgba(52, 211, 153, 0.35)" },
                children: [
                  i.jsx(Uu, { className: "h-4 w-4", "aria-hidden": "true" }),
                  "Service Assurance"
                ]
              }),
              i.jsx("h2", {
                className: "mt-3 font-display text-3xl font-extrabold text-white",
                children: W.warrantyHeadline
              }),
              i.jsx("p", {
                className: "mt-3 text-base leading-relaxed",
                style: { color: "#dbeafe" },
                children: W.warrantyDescription
              })
            ]
          }),
          i.jsx("div", {
            className: "w-full shrink-0 sm:w-auto",
            children: i.jsxs(V, {
              to: "/warranty",
              className: "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-charcoal shadow-lg transition hover:bg-lightgrey sm:w-auto",
              children: [
                "Warranty Terms and Conditions",
                i.jsx(bt, { className: "h-4 w-4 text-electric", "aria-hidden": "true" })
              ]
            })
          })
        ]
      })
    })
  });
}

function Pm() {
  return i.jsx("section", {
    className: "border-b border-softsilver bg-white py-16 sm:py-24",
    children: i.jsxs("div", {
      className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
      children: [
        i.jsxs("div", {
          className: "max-w-2xl",
          children: [
            i.jsx("span", {
              className: "lf-pill-badge",
              children: "Five-Step Repair Process"
            }),
            i.jsx("h2", {
              className: "mt-3 font-display text-3xl font-extrabold text-charcoal sm:text-4xl",
              children: "How Every MacBook Repair Works"
            })
          ]
        }),
        i.jsx("ol", {
          className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5",
          children: ym.map((o, idx) => {
            const grad = LF_STEP_GRADIENTS[idx % LF_STEP_GRADIENTS.length];
            const isLast = idx === ym.length - 1;
            return i.jsxs(
              "li",
              {
                className: `lf-card-hover flex h-full min-w-0 flex-col overflow-hidden ${isLast ? "sm:col-span-2 lg:col-span-1" : ""}`,
                children: [
                  i.jsx("div", { className: "h-1.5 w-full", style: { background: grad } }),
                  i.jsxs("div", {
                    className: "p-5",
                    children: [
                      i.jsx("span", {
                        className: "inline-flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-extrabold text-white shadow-sm",
                        style: { background: grad },
                        children: o.step
                      }),
                      i.jsx("h3", {
                        className: "mt-4 font-display text-lg font-bold text-charcoal",
                        children: o.title
                      }),
                      i.jsx("p", {
                        className: "mt-2 text-sm leading-relaxed text-gray-600",
                        children: o.description
                      })
                    ]
                  })
                ]
              },
              o.step
            );
          })
        })
      ]
    })
  });
}

function qu({ compact: o = false }) {
  const [u, c] = E.useState(null);
  const f = o ? Ae.slice(0, 6) : Ae;

  E.useEffect(() => {
    if (!u) return;
    const m = (g) => {
      if (g.key === "Escape") c(null);
      if (g.key === "ArrowRight") {
        const k = Ae.findIndex((j) => j.id === u.id);
        c(Ae[(k + 1) % Ae.length]);
      }
      if (g.key === "ArrowLeft") {
        const k = Ae.findIndex((j) => j.id === u.id);
        c(Ae[(k - 1 + Ae.length) % Ae.length]);
      }
    };
    window.addEventListener("keydown", m);
    return () => window.removeEventListener("keydown", m);
  }, [u]);

  return i.jsxs("section", {
    className: "lf-section-soft border-b border-softsilver py-16 sm:py-24",
    children: [
      i.jsxs("div", {
        className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
        children: [
          i.jsxs("div", {
            className: "max-w-2xl",
            children: [
              i.jsx("span", {
                className: "lf-pill-badge",
                children: "Repair Gallery & Diagnostics Showcase"
              }),
              i.jsx("h2", {
                className: "mt-3 font-display text-3xl font-extrabold text-charcoal sm:text-4xl",
                children: "Inside the MacBook Diagnostic & Repair Bench"
              }),
              i.jsx("p", {
                className: "mt-3 text-sm leading-relaxed text-gray-600",
                children: "Visual reference of workstation diagnostics, logic board inspection, display assembly fitting, battery checks, and keyboard servicing. Click any visual to expand."
              })
            ]
          }),
          i.jsx("div", {
            className: "mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
            children: f.map((m, idx) => {
              const catColor = LF_GALLERY_COLORS[idx % LF_GALLERY_COLORS.length];
              return i.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => c(m),
                  className: "lf-card-hover group flex h-full min-w-0 flex-col overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-electric",
                  children: [
                    i.jsxs("div", {
                      className: "relative aspect-[4/3] w-full overflow-hidden bg-lightgrey",
                      children: [
                        i.jsx("img", {
                          src: m.image,
                          alt: m.alt,
                          width: 640,
                          height: 480,
                          loading: "lazy",
                          decoding: "async",
                          className: "media-zoom h-full w-full object-cover"
                        }),
                        i.jsxs("span", {
                          className: "absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white shadow-md backdrop-blur-md",
                          style: { backgroundColor: "rgba(15, 23, 42, 0.78)" },
                          children: [
                            i.jsx(xm, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                            "Inspect"
                          ]
                        })
                      ]
                    }),
                    i.jsxs("div", {
                      className: "p-5",
                      children: [
                        i.jsx("span", {
                          className: "inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider",
                          style: { backgroundColor: `${catColor}18`, color: catColor },
                          children: m.category
                        }),
                        i.jsx("h3", {
                          className: "mt-2 font-display text-base font-bold text-charcoal group-hover:text-electric",
                          children: m.title
                        }),
                        i.jsx("p", {
                          className: "mt-1.5 text-xs leading-relaxed text-gray-600",
                          children: m.caption
                        })
                      ]
                    })
                  ]
                },
                m.id
              );
            })
          })
        ]
      }),
      u &&
        i.jsx("div", {
          role: "dialog",
          "aria-modal": "true",
          "aria-label": u.title,
          className: "fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm",
          onClick: () => c(null),
          children: i.jsxs("div", {
            className: "relative w-full max-w-4xl overflow-hidden rounded-2xl border border-graphite bg-charcoal text-white shadow-2xl",
            onClick: (m) => m.stopPropagation(),
            children: [
              i.jsxs("div", {
                className: "flex items-center justify-between border-b border-graphite px-5 py-3.5",
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("p", {
                        className: "text-[11px] font-bold uppercase tracking-wider text-electric",
                        children: u.category
                      }),
                      i.jsx("p", {
                        className: "font-display text-sm font-bold text-white",
                        children: u.title
                      })
                    ]
                  }),
                  i.jsx("button", {
                    type: "button",
                    onClick: () => c(null),
                    "aria-label": "Close lightbox",
                    className: "flex h-10 w-10 items-center justify-center rounded-xl border border-graphite text-white hover:border-white",
                    children: i.jsx(Wu, { className: "h-5 w-5" })
                  })
                ]
              }),
              i.jsx("div", {
                className: "bg-black",
                children: i.jsx("img", {
                  src: u.image,
                  alt: u.alt,
                  className: "max-h-[68vh] w-full object-contain"
                })
              }),
              i.jsxs("div", {
                className: "flex flex-wrap items-center justify-between gap-4 border-t border-graphite px-5 py-3.5 text-xs text-gray-300",
                children: [
                  i.jsx("span", { children: u.caption }),
                  i.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [
                      i.jsx("button", {
                        type: "button",
                        "aria-label": "Previous image",
                        onClick: () => {
                          const m = Ae.findIndex((g) => g.id === u.id);
                          c(Ae[(m - 1 + Ae.length) % Ae.length]);
                        },
                        className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-graphite text-white hover:border-white",
                        children: i.jsx(om, { className: "h-4 w-4" })
                      }),
                      i.jsx("button", {
                        type: "button",
                        "aria-label": "Next image",
                        onClick: () => {
                          const m = Ae.findIndex((g) => g.id === u.id);
                          c(Ae[(m + 1) % Ae.length]);
                        },
                        className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-graphite text-white hover:border-white",
                        children: i.jsx(sm, { className: "h-4 w-4" })
                      })
                    ]
                  })
                ]
              })
            ]
          })
        })
    ]
  });
}

const bm = [
  {
    name: "Bajirao Road (Primary Workshop)",
    slug: "bajirao-road",
    role: "Primary Walk-in Service Center",
    distanceNote: "Marathe Palace, Bajirao Road, Pune 411030",
    description: "Located right in the heart of Central Pune’s established hardware market. Customers can walk in directly with their MacBook Air or MacBook Pro for inspection and quotation."
  },
  {
    name: "Shaniwar Peth & Narayan Peth",
    slug: "shaniwar-peth",
    role: "Immediate Central Pune Neighbourhood",
    distanceNote: "Adjacent to Bajirao Road",
    description: "Residents, students, and small studios across Shaniwar Peth and Narayan Peth reach Marathe Palace within minutes for drop-off diagnostics or pickup requests."
  },
  {
    name: "Sadashiv Peth & Budhwar Peth",
    slug: "sadashiv-peth",
    role: "Old Pune Commercial & Academic Belt",
    distanceNote: "Central Pune Core",
    description: "Convenient access for design professionals, CA offices, and coaching teams needing urgent keyboard, screen, battery, or macOS recovery support."
  },
  {
    name: "Deccan & Erandwane",
    slug: "deccan-erandwane",
    role: "Central-West Education & Studio Hub",
    distanceNote: "Short commute to Bajirao Road / Pickup inquiry",
    description: "Creators, freelancers, and faculty around Deccan Gymkhana and Erandwane can request doorstep pickup confirmation or visit our Central Pune workshop."
  },
  {
    name: "Shivajinagar & Pune Camp",
    slug: "shivajinagar-camp",
    role: "Business & Office Corridor",
    distanceNote: "Central Pune Connectivity",
    description: "Office-goers and agencies in Shivajinagar and Camp can share model details first by phone (9130029141) to coordinate pickup availability or quick drop-off."
  },
  {
    name: "Swargate & Kothrud",
    slug: "swargate-kothrud",
    role: "South & West Connecting Zones",
    distanceNote: "Pickup/drop subject to booking confirmation",
    description: "Customers travelling from Swargate, Tilak Road, or Kothrud can confirm pickup charges and service slot availability with our Bajirao Road desk before dispatch."
  },
  {
    name: "Koregaon Park & Kalyani Nagar",
    slug: "koregaon-park-kalyani-nagar",
    role: "East Pune Residential & Studio Zone",
    distanceNote: "Pickup/drop available across East Pune",
    description: "Apple users in Koregaon Park and Kalyani Nagar can schedule confirmed doorstep pickup and drop for out-of-warranty MacBook, iPhone, iPad, and AirPods repairs."
  },
  {
    name: "Viman Nagar & Kharadi",
    slug: "viman-nagar-kharadi",
    role: "East IT Corridor & Airport Belt",
    distanceNote: "Confirmed pickup slots for offices & homes",
    description: "IT professionals and students in Viman Nagar, Phoenix Marketcity area, and Kharadi EON IT Park can request repair pickup or share issue details on WhatsApp first."
  },
  {
    name: "Hadapsar & Magarpatta City",
    slug: "hadapsar-magarpatta",
    role: "South-East IT & Township Hub",
    distanceNote: "South-East Pune pickup enquiry",
    description: "Doorstep pickup coordination for Magarpatta City, Amanora Park Town, and Hadapsar for screen, battery, chip-level, and logic board diagnostics."
  },
  {
    name: "Baner & Balewadi",
    slug: "baner-balewadi",
    role: "West Pune IT & High-Street Belt",
    distanceNote: "West Pune pickup/drop confirmation",
    description: "Serving professionals and creators across Baner, Balewadi High Street, and Sus Road with transparent quotation-first out-of-warranty Apple repairs."
  },
  {
    name: "Aundh & Pashan",
    slug: "aundh-pashan",
    role: "North-West Pune Hub",
    distanceNote: "Short route via University Circle",
    description: "Easy connectivity to Bajirao Road or scheduled pickup for residents, researchers, and offices across Aundh, Pashan, and Baner-Pashan Link Road."
  },
  {
    name: "Hinjewadi & Wakad",
    slug: "hinjewadi-wakad",
    role: "West IT Park Belt",
    distanceNote: "Hinjewadi Phase 1–3 & Wakad",
    description: "Dedicated repair enquiry and pickup coordination for corporate teams and residents in Wakad, Hinjewadi IT Park, and surrounding areas."
  },
  {
    name: "Pimpri-Chinchwad (PCMC)",
    slug: "pimpri-chinchwad",
    role: "North-West Twin City",
    distanceNote: "PCMC pickup confirmation available",
    description: "Customers across Pimpri, Chinchwad, Nigdi, and Pimple Saudagar can reach our Bajirao Road chip-level specialists or request confirmed pickup."
  },
  {
    name: "Karve Nagar & Warje",
    slug: "karve-nagar-warje",
    role: "South-West Residential Belt",
    distanceNote: "Quick commute along Karve Road",
    description: "Convenient service access for students, designers, and home users in Karve Nagar, Warje, and Bavdhan needing screen, battery, or motherboard service."
  },
  {
    name: "Katraj, Bibwewadi & Kondhwa",
    slug: "katraj-bibwewadi-kondhwa",
    role: "South Pune Neighbourhoods",
    distanceNote: "South Pune pickup enquiry",
    description: "Pickup and drop confirmation and direct walk-in support for customers across Katraj, Bibwewadi, Sahakar Nagar, and Kondhwa."
  }
];

function Vu() {
  return i.jsx("section", {
    className: "border-b border-softsilver bg-white py-16 sm:py-24",
    children: i.jsxs("div", {
      className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
      children: [
        i.jsxs("div", {
          className: "flex flex-col justify-between gap-4 border-b border-softsilver pb-8 md:flex-row md:items-end",
          children: [
            i.jsxs("div", {
              className: "max-w-2xl",
              children: [
                i.jsx("span", {
                  className: "lf-pill-badge",
                  children: "Pune City Service Areas"
                }),
                i.jsx("h2", {
                  className: "mt-3 font-display text-3xl font-extrabold text-charcoal sm:text-4xl",
                  children: "Serving All Across Pune City & PCMC"
                }),
                i.jsxs("p", {
                  className: "mt-3 text-sm leading-relaxed text-gray-600",
                  children: [
                    "Primary workshop at ",
                    i.jsx("strong", { children: W.shortLocation }),
                    ", with pickup and drop confirmation available across Central, East, West, North & South Pune."
                  ]
                })
              ]
            }),
            i.jsxs(V, {
              to: "/service-areas",
              className: "lf-btn-secondary inline-flex items-center gap-1.5 self-start px-4 py-2 text-xs font-semibold md:self-auto",
              children: [
                "Explore Pune service areas",
                i.jsx(bt, { className: "h-4 w-4 text-electric", "aria-hidden": "true" })
              ]
            })
          ]
        }),
        i.jsx("div", {
          className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
          children: bm.map((o, idx) =>
            i.jsxs(
              "div",
              {
                className: `${idx === 0 ? "lf-area-primary" : "lf-card-hover"} h-full min-w-0 p-6`,
                children: [
                  i.jsx("div", {
                    className: "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider",
                    style: {
                      backgroundColor: idx === 0 ? "#2563eb" : "rgba(37, 99, 235, 0.08)",
                      color: idx === 0 ? "#ffffff" : "#2563eb"
                    },
                    children: [
                      i.jsx(Fn, { className: "h-3 w-3 shrink-0", "aria-hidden": "true" }),
                      i.jsx("span", { children: o.role })
                    ]
                  }),
                  i.jsx("h3", {
                    className: "mt-3 font-display text-lg font-bold text-charcoal",
                    children: o.name
                  }),
                  i.jsx("p", {
                    className: "mt-1 text-xs font-semibold text-electric",
                    children: o.distanceNote
                  }),
                  i.jsx("p", {
                    className: "mt-2.5 text-sm leading-relaxed text-gray-600",
                    children: o.description
                  })
                ]
              },
              o.slug
            )
          )
        })
      ]
    })
  });
}

const Qu = [
  {
    question: "Do you repair MacBook, iPhone, iPad, and AirPods?",
    answer: `Yes. ${LF_BRAND} provides independent diagnostics and repair services for MacBook Air, MacBook Pro, iPhone, iPad, and AirPods—strictly for Out Of Warranty products, subject to model and part verification.`
  },
  {
    question: "Do you provide MacBook screen replacement?",
    answer: "Yes. We inspect cracked glass, dead displays, black screens, flickering panels, and display cable issues. After verifying the exact MacBook model, we provide a quotation before fitting a replacement screen assembly."
  },
  {
    question: "Can you repair MacBook motherboard issues?",
    answer: "Yes. Our technicians perform component-level logic board diagnostics for power failures, charging faults, and liquid-affected boards. Feasibility for chip-level repair is confirmed truthfully after bench inspection."
  },
  {
    question: "Do you replace MacBook batteries?",
    answer: "Yes. If your MacBook drains rapidly, will not charge, displays battery warnings, or shows signs of swelling, we assess battery health and replace faulty battery packs following your quotation approval."
  },
  {
    question: "Is pickup and drop available?",
    answer: "Yes, pickup and drop is available. When you submit a request or call 9130029141, our team confirms pickup availability, any applicable pickup charges, and schedule for your Pune location."
  },
  {
    question: "Do you provide a repair warranty?",
    answer: `${LF_BRAND} provides warranty on eligible repairs. Exact warranty duration, coverage, and conditions depend on the type of repair and are shared clearly in your quotation or service invoice.`
  },
  {
    question: "How can I get a repair estimate?",
    answer: "Share your product model and issue by phone (9130029141), email (applemacfixers@gmail.com), or the Request Quote popup. Once our technician inspects the device, we provide an estimate—and work begins only after you approve it."
  },
  {
    question: `Where is ${LF_BRAND} located in Pune?`,
    answer: "We are located at Marathe Palace, Bajirao Road, Pune, Maharashtra – 411030, in the heart of Central Pune’s hardware market, serving customers across all areas of Pune and PCMC."
  },
  {
    question: "How do I book a repair?",
    answer: "You can book by calling 9130029141, emailing applemacfixers@gmail.com, or using the Request Quote button / Contact page on this website."
  },
  {
    question: "Is my MacBook data safe during repair, and should I take a backup?",
    answer: "Yes, customer data privacy is strictly respected during all diagnostics and hardware replacements—standard screen, battery, and keyboard repairs do not touch your SSD. However, for logic board or macOS software work, we strongly advise maintaining a Time Machine or external backup first, and our team can guide you on backup options upon request."
  },
  {
    question: "Do you repair only Out Of Warranty products?",
    answer: `Yes. ${LF_OOW_NOTE}. ${LF_BRAND} specializes exclusively in out-of-warranty MacBook Air, MacBook Pro, iPhone, iPad, and AirPods repairs, including Chip Level Repair, screen, battery, and logic board services.`
  },
  {
    question: "Can I enquire through WhatsApp?",
    answer: "Yes. Submitting the booking form or Request Quote popup connects directly to WhatsApp (9130029141) with your MacBook details pre-filled, alongside direct call (9130029141) and email options."
  }
];

function Em({ items: o = Qu }) {
  const [u, c] = E.useState(0);

  return i.jsx("section", {
    id: "faq",
    className: "lf-section-soft border-b border-softsilver py-16 sm:py-24",
    children: i.jsxs("div", {
      className: "mx-auto max-w-4xl px-4 sm:px-6 lg:px-8",
      children: [
        i.jsxs("div", {
          className: "text-center",
          children: [
            i.jsx("span", {
              className: "lf-pill-badge",
              children: "Frequently Asked Questions"
            }),
            i.jsx("h2", {
              className: "mt-3 font-display text-3xl font-extrabold text-charcoal sm:text-4xl",
              children: "Common Questions About MacBook Repair in Pune"
            })
          ]
        }),
        i.jsx("div", {
          className: "mt-10 space-y-3",
          children: o.map((f, m) => {
            const g = u === m;
            return i.jsxs(
              "div",
              {
                className: `lf-faq-item ${g ? "lf-faq-item-open" : ""}`,
                children: [
                  i.jsxs("button", {
                    type: "button",
                    onClick: () => c(g ? null : m),
                    "aria-expanded": g,
                    className: "flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-charcoal transition sm:px-6 sm:text-base",
                    style: { backgroundColor: g ? "#eff6ff" : "#ffffff" },
                    children: [
                      i.jsx("span", { className: "min-w-0 flex-1", children: f.question }),
                      i.jsx("span", {
                        className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition",
                        style: {
                          backgroundColor: g ? "#2563eb" : "rgba(37, 99, 235, 0.08)",
                          color: g ? "#ffffff" : "#2563eb"
                        },
                        children: i.jsx(Fu, {
                          className: `h-4 w-4 transition-transform duration-200 ${g ? "rotate-180" : ""}`,
                          "aria-hidden": "true"
                        })
                      })
                    ]
                  }),
                  g &&
                    i.jsx("div", {
                      className: "border-t border-softsilver/60 bg-white px-5 py-4 text-sm leading-relaxed text-graphite sm:px-6",
                      children: f.answer
                    })
                ]
              },
              f.question
            );
          })
        })
      ]
    })
  });
}

function lr({
  preselectedModel: o = "MacBook Air",
  preselectedChip: u = "",
  preselectedServiceMode: c = "Walk-in Enquiry",
  preselectedCategory: f = "Screen Repair and Replacement",
  showForm: showForm = true
}) {
  const [m, g] = E.useState("");
  const [k, j] = E.useState("");
  const [N, R] = E.useState("");
  const [B, _] = E.useState(o);
  const [U, G] = E.useState(u);
  const [J, $] = E.useState(f);
  const [L, ie] = E.useState("");
  const [ae, ee] = E.useState(c);
  const [oe, je] = E.useState("");
  const [ve, Ie] = E.useState("");

  E.useEffect(() => {
    if (o) _(o);
  }, [o]);
  E.useEffect(() => {
    if (u) G(u);
  }, [u]);
  E.useEffect(() => {
    if (c) ee(c);
  }, [c]);
  E.useEffect(() => {
    if (f) $(f);
  }, [f]);

  const He = (se) => {
    se.preventDefault();
    je("");
    const Je = m.trim();
    const Ue = k.replace(/[^\d+]/g, "").trim();
    const qe = L.trim();
    if (!Je || Ue.length < 10 || !qe) {
      je("Please enter your name, a valid 10-digit contact number, and a brief problem description.");
      return;
    }
    const it = [
      `Hello ${LF_BRAND} (Bajirao Road, Pune), I would like to book a repair enquiry:`,
      `Name: ${Je}`,
      `Contact Number: ${k.trim()}`,
      N.trim() ? `Email: ${N.trim()}` : null,
      `MacBook Model: ${B}`,
      U ? `Year / Chip Generation: ${U}` : null,
      `Repair Category: ${J}`,
      `Preferred Service: ${ae}`,
      `Problem Description: ${qe}`
    ].filter(Boolean);
    const fullMsg = it.join("\n");
    Ie(fullMsg);
    window.open(gm(fullMsg), "_blank", "noopener,noreferrer");
  };

  const kt = ve ? gm(ve) : "";
  const pt = ve
    ? `${W.emailHref}?subject=${encodeURIComponent(`MacBook Repair Enquiry — ${B}`)}&body=${encodeURIComponent(ve)}`
    : W.emailHref;

  return i.jsx("section", {
    id: showForm ? "enquiry-form" : "workshop-location",
    className: "bg-white py-16 sm:py-24",
    children: i.jsx("div", {
      className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
      children: i.jsxs("div", {
        className: "grid gap-12 lg:grid-cols-12 items-start",
        children: [
          i.jsxs("div", {
            className: showForm ? "min-w-0 lg:col-span-5" : "min-w-0 lg:col-span-6",
            children: [
              i.jsx("span", {
                className: "lf-pill-badge",
                children: "Location & Contact"
              }),
              i.jsx("h2", {
                className: "mt-3 font-display text-3xl font-extrabold text-charcoal sm:text-4xl",
                children: "Visit Marathe Palace, Bajirao Road"
              }),
              i.jsxs("p", {
                className: "mt-3 text-base leading-relaxed text-gray-600",
                children: [
                  W.locationDescription,
                  showForm
                    ? " Call directly, message on WhatsApp, email your query, or prepare a structured booking message using the enquiry form."
                    : " Call directly, message on WhatsApp, email your query, or click Request Quote to get an instant estimate."
                ]
              }),
              i.jsxs("div", {
                className: "lf-oow-note mt-4",
                children: [
                  i.jsx(Au, { className: "h-4 w-4 shrink-0", "aria-hidden": "true" }),
                  i.jsx("span", { children: LF_OOW_NOTE })
                ]
              }),
              i.jsxs("div", {
                className: "lf-card mt-7 space-y-4 p-5",
                children: [
                  i.jsxs("div", {
                    className: "flex items-start gap-3",
                    children: [
                      i.jsx("span", {
                        className: "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                        style: { backgroundColor: "rgba(37, 99, 235, 0.1)", color: "#2563eb" },
                        children: i.jsx(Fn, { className: "h-4 w-4", "aria-hidden": "true" })
                      }),
                      i.jsxs("div", {
                        className: "min-w-0",
                        children: [
                          i.jsx("p", { className: "font-display font-bold text-charcoal", children: W.businessName }),
                          i.jsx("p", { className: "mt-0.5 text-sm text-gray-600", children: W.address })
                        ]
                      })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "flex flex-wrap gap-2.5 border-t border-softsilver pt-4",
                    children: [
                      i.jsxs("a", {
                        href: LF_WA_DEFAULT_URL,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "lf-btn-whatsapp inline-flex min-h-[42px] items-center gap-2 px-4 py-2 text-xs font-bold text-white",
                        children: [
                          i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                          "WhatsApp"
                        ]
                      }),
                      i.jsxs("a", {
                        href: W.phoneHref,
                        className: "lf-btn-primary inline-flex min-h-[42px] items-center gap-2 px-4 py-2 text-xs font-semibold text-white",
                        children: [
                          i.jsx(yr, { className: "h-4 w-4", "aria-hidden": "true" }),
                          "Call ",
                          W.phone
                        ]
                      }),
                      i.jsxs("a", {
                        href: W.emailHref,
                        className: "lf-btn-secondary inline-flex min-h-[42px] items-center gap-2 px-4 py-2 text-xs font-semibold",
                        children: [
                          i.jsx(ro, { className: "h-4 w-4 text-electric", "aria-hidden": "true" }),
                          W.email
                        ]
                      }),
                      i.jsxs("a", {
                        href: W.mapsDirectionsUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "lf-btn-secondary inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 text-xs font-semibold",
                        children: [
                          "Google Maps Directions",
                          i.jsx(dm, { className: "h-3.5 w-3.5 text-electric", "aria-hidden": "true" })
                        ]
                      }),
                      !showForm && i.jsxs("button", {
                        type: "button",
                        onClick: () => openQuotePopup({}),
                        className: "lf-btn-primary inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white",
                        children: [
                          "Request Quote",
                          i.jsx(bt, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                        ]
                      })
                    ]
                  })
                ]
              }),
              showForm && i.jsx("div", {
                className: "mt-6 overflow-hidden rounded-2xl border border-softsilver bg-lightgrey shadow-md",
                children: i.jsx("iframe", {
                  title: `${LF_BRAND} Marathe Palace Bajirao Road Pune Map`,
                  src: W.mapsEmbedQueryUrl,
                  loading: "lazy",
                  referrerPolicy: "no-referrer-when-downgrade",
                  className: "h-64 w-full border-0"
                })
              })
            ]
          }),
          showForm ? i.jsx("div", {
            className: "min-w-0 lg:col-span-7",
            children: i.jsxs("div", {
              className: "lf-card overflow-hidden",
              children: [
                i.jsx("div", {
                  className: "h-2 w-full",
                  style: { background: "linear-gradient(90deg, #2563eb 0%, #4f46e5 50%, #06b6d4 100%)" }
                }),
                i.jsxs("div", {
                  className: "bg-lightgrey/40 p-6 sm:p-9",
                  children: [
                    i.jsx("h3", {
                      className: "font-display text-2xl font-bold text-charcoal",
                      children: "Book a MacBook Repair or Pickup"
                    }),
                    i.jsx("p", {
                      className: "mt-1.5 text-sm text-gray-600",
                      children: "Complete the fields below to generate a ready-to-send enquiry for WhatsApp, phone, or email—no details are stored on an external backend."
                    }),
                    i.jsxs("form", {
                      onSubmit: He,
                      noValidate: true,
                      className: "mt-6 space-y-4",
                      children: [
                        oe &&
                          i.jsx("div", {
                            role: "alert",
                            className: "rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700",
                            children: oe
                          }),
                        i.jsxs("div", {
                          className: "grid gap-4 sm:grid-cols-2",
                          children: [
                            i.jsxs("div", {
                              className: "min-w-0",
                              children: [
                                i.jsx("label", {
                                  htmlFor: "lf-name",
                                  className: "block text-xs font-bold uppercase tracking-wider text-graphite",
                                  children: "Customer Name *"
                                }),
                                i.jsx("input", {
                                  id: "lf-name",
                                  type: "text",
                                  required: true,
                                  value: m,
                                  onChange: (se) => g(se.target.value),
                                  placeholder: "Your full name",
                                  className: "lf-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-charcoal outline-none"
                                })
                              ]
                            }),
                            i.jsxs("div", {
                              className: "min-w-0",
                              children: [
                                i.jsx("label", {
                                  htmlFor: "lf-phone",
                                  className: "block text-xs font-bold uppercase tracking-wider text-graphite",
                                  children: "Contact Number *"
                                }),
                                i.jsx("input", {
                                  id: "lf-phone",
                                  type: "tel",
                                  required: true,
                                  value: k,
                                  onChange: (se) => j(se.target.value),
                                  placeholder: "10-digit mobile number",
                                  className: "lf-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-charcoal outline-none"
                                })
                              ]
                            })
                          ]
                        }),
                        i.jsxs("div", {
                          className: "grid gap-4 sm:grid-cols-2",
                          children: [
                            i.jsxs("div", {
                              className: "min-w-0",
                              children: [
                                i.jsx("label", {
                                  htmlFor: "lf-email",
                                  className: "block text-xs font-bold uppercase tracking-wider text-graphite",
                                  children: "Email Address (Optional)"
                                }),
                                i.jsx("input", {
                                  id: "lf-email",
                                  type: "email",
                                  value: N,
                                  onChange: (se) => R(se.target.value),
                                  placeholder: "you@example.com",
                                  className: "lf-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-charcoal outline-none"
                                })
                              ]
                            }),
                            i.jsxs("div", {
                              className: "min-w-0",
                              children: [
                                i.jsx("label", {
                                  htmlFor: "lf-service-mode",
                                  className: "block text-xs font-bold uppercase tracking-wider text-graphite",
                                  children: "Preferred Service *"
                                }),
                                i.jsxs("select", {
                                  id: "lf-service-mode",
                                  value: ae,
                                  onChange: (se) => ee(se.target.value),
                                  className: "lf-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-charcoal outline-none",
                                  children: [
                                    i.jsx("option", { value: "Walk-in Enquiry", children: "Walk-in Enquiry (Bajirao Road)" }),
                                    i.jsx("option", { value: "Pickup / Drop Enquiry", children: "Pickup / Drop Enquiry" })
                                  ]
                                })
                              ]
                            })
                          ]
                        }),
                        i.jsxs("div", {
                          className: "grid gap-4 sm:grid-cols-2",
                          children: [
                            i.jsxs("div", {
                              className: "min-w-0",
                              children: [
                                i.jsx("label", {
                                  htmlFor: "lf-model",
                                  className: "block text-xs font-bold uppercase tracking-wider text-graphite",
                                  children: "Apple Product / Model *"
                                }),
                                i.jsxs("select", {
                                  id: "lf-model",
                                  value: B,
                                  onChange: (se) => {
                                    const val = se.target.value;
                                    _(val);
                                    const validChips = In.find((p) => p.name === val)?.architectures || no;
                                    if (U && !validChips.includes(U)) G("");
                                  },
                                  className: "lf-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-charcoal outline-none",
                                  children: [
                                    i.jsx("option", { value: "MacBook Air", children: "MacBook Air" }),
                                    i.jsx("option", { value: "MacBook Pro", children: "MacBook Pro" }),
                                    i.jsx("option", { value: "iPhone", children: "iPhone" }),
                                    i.jsx("option", { value: "iPad", children: "iPad" }),
                                    i.jsx("option", { value: "AirPods", children: "AirPods" }),
                                    i.jsx("option", { value: "Intel-based MacBook", children: "Intel-based MacBook" }),
                                    i.jsx("option", { value: "Apple Silicon MacBook", children: "Apple Silicon MacBook" }),
                                    i.jsx("option", { value: "Other Apple Product", children: "Other Apple Product" })
                                  ]
                                })
                              ]
                            }),
                            i.jsxs("div", {
                              className: "min-w-0",
                              children: [
                                i.jsx("label", {
                                  htmlFor: "lf-chip",
                                  className: "block text-xs font-bold uppercase tracking-wider text-graphite",
                                  children: "Model Year or Chip Generation (Optional)"
                                }),
                                i.jsxs("select", {
                                  id: "lf-chip",
                                  value: U,
                                  onChange: (se) => G(se.target.value),
                                  className: "lf-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-charcoal outline-none",
                                  children: [
                                    i.jsx("option", { value: "", children: "Select generation / optional" }),
                                    (In.find((p) => p.name === B)?.architectures || no).map((se) => i.jsx("option", { value: se, children: se }, se))
                                  ]
                                })
                              ]
                            })
                          ]
                        }),
                        i.jsxs("div", {
                          children: [
                            i.jsx("label", {
                              htmlFor: "lf-category",
                              className: "block text-xs font-bold uppercase tracking-wider text-graphite",
                              children: "Repair Category *"
                            }),
                            i.jsxs("select", {
                              id: "lf-category",
                              value: J,
                              onChange: (se) => $(se.target.value),
                              className: "lf-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-charcoal outline-none",
                              children: [
                                i.jsx("option", { value: "Screen Repair and Replacement", children: "Screen Repair and Replacement" }),
                                i.jsx("option", { value: "Battery Repair and Replacement", children: "Battery Repair and Replacement" }),
                                i.jsx("option", { value: "Keyboard Repair", children: "Keyboard Repair" }),
                                i.jsx("option", { value: "Motherboard and Logic Board Repair", children: "Motherboard and Logic Board Repair" }),
                                i.jsx("option", { value: "Chip Level Repair", children: "Chip Level Repair" }),
                                i.jsx("option", { value: "macOS and Software Support", children: "macOS and Software Support" }),
                                i.jsx("option", { value: "General Inspection / Estimate Request", children: "General Inspection / Estimate Request" })
                              ]
                            })
                          ]
                        }),
                        i.jsxs("div", {
                          children: [
                            i.jsx("label", {
                              htmlFor: "lf-desc",
                              className: "block text-xs font-bold uppercase tracking-wider text-graphite",
                              children: "Problem Description *"
                            }),
                            i.jsx("textarea", {
                              id: "lf-desc",
                              rows: 3,
                              required: true,
                              value: L,
                              onChange: (se) => ie(se.target.value),
                              placeholder: "Briefly describe the fault (e.g., cracked Retina screen, not powering on, battery swelling, keys unresponsive)",
                              className: "lf-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-charcoal outline-none"
                            })
                          ]
                        }),
                        i.jsxs("div", {
                          className: "grid gap-3 pt-1 sm:grid-cols-2",
                          children: [
                            i.jsxs("button", {
                              type: "submit",
                              className: "lf-btn-whatsapp inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white",
                              children: [
                                i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                                "Book via WhatsApp"
                              ]
                            }),
                            i.jsxs("a", {
                              href: W.phoneHref,
                              className: "lf-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white",
                              children: [
                                i.jsx(yr, { className: "h-4 w-4", "aria-hidden": "true" }),
                                "Call ",
                                W.phone
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    ve &&
                      i.jsx("div", {
                        className: "mt-6 rounded-xl border border-blue-200 bg-white p-5 shadow-sm",
                        children: i.jsxs("div", {
                          className: "flex items-start gap-2.5",
                          children: [
                            i.jsx(cm, { className: "mt-0.5 h-5 w-5 shrink-0 text-electric", "aria-hidden": "true" }),
                            i.jsxs("div", {
                              className: "min-w-0 flex-1",
                              children: [
                                i.jsx("h4", {
                                  className: "font-display text-sm font-bold text-charcoal",
                                  children: "Enquiry Ready — Choose How to Send It"
                                }),
                                i.jsx("p", {
                                  className: "mt-1 text-xs text-gray-600",
                                  children: "Use WhatsApp below or fall back to direct phone call / email if you prefer."
                                }),
                                i.jsx("pre", {
                                  className: "mt-3 whitespace-pre-wrap rounded-xl border border-softsilver bg-lightgrey p-3.5 font-sans text-xs text-charcoal",
                                  children: ve
                                }),
                                i.jsxs("div", {
                                  className: "mt-4 flex flex-wrap gap-2.5",
                                  children: [
                                    i.jsxs("a", {
                                      href: kt,
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                      className: "lf-btn-whatsapp inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 text-xs font-bold text-white",
                                      children: [
                                        i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                                        "Send on WhatsApp (",
                                        W.phone,
                                        ")"
                                      ]
                                    }),
                                    i.jsxs("a", {
                                      href: W.phoneHref,
                                      className: "inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-charcoal px-4 py-2 text-xs font-bold text-white transition hover:bg-graphite",
                                      children: [
                                        i.jsx(yr, { className: "h-4 w-4", "aria-hidden": "true" }),
                                        "Call ",
                                        W.phone
                                      ]
                                    }),
                                    i.jsxs("a", {
                                      href: pt,
                                      className: "lf-btn-secondary inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 text-xs font-bold",
                                      children: [
                                        i.jsx(ro, { className: "h-4 w-4 text-electric", "aria-hidden": "true" }),
                                        "Email Fallback"
                                      ]
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        })
                      })
                  ]
                })
              ]
            })
          }) : i.jsx("div", {
            className: "min-w-0 lg:col-span-6",
            children: i.jsx("div", {
              className: "overflow-hidden rounded-2xl border border-softsilver bg-lightgrey shadow-md",
              children: i.jsx("iframe", {
                title: `${LF_BRAND} Marathe Palace Bajirao Road Pune Map`,
                src: W.mapsEmbedQueryUrl,
                loading: "lazy",
                referrerPolicy: "no-referrer-when-downgrade",
                className: "h-64 w-full border-0",
                style: { height: "360px" }
              })
            })
          })
        ]
      })
    })
  });
}

function Rm() {
  const [o, u] = E.useState("MacBook Air");
  const [c, f] = E.useState("");
  const [m, g] = E.useState("Walk-in Enquiry");

  const k = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${W.domain}/#localbusiness`,
    name: W.businessName,
    url: W.domain,
    telephone: W.phone,
    email: W.email,
    image: `${W.domain}/images/hero-workstation.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Marathe Palace, Bajirao Road",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411030",
      addressCountry: "IN"
    },
    areaServed: {
      "@type": "City",
      name: "Pune"
    }
  };

  const j = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: Qu.map((R) => ({
      "@type": "Question",
      name: R.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: R.answer
      }
    }))
  };

  const N = () => {
    const R = document.getElementById("enquiry-form");
    if (R) R.scrollIntoView({ behavior: "smooth" });
  };

  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(zt, {
        title: `Expert MacBook, iPhone, iPad & AirPods Repair in Pune | ${LF_BRAND}`,
        description: `Out-of-warranty MacBook Air, MacBook Pro, iPhone, iPad & AirPods repair at Marathe Palace, Bajirao Road, Pune by ${LF_BRAND}. Screen, battery, keyboard, chip-level & logic board diagnostics across Pune.`,
        canonicalPath: "/",
        keywords: "MacBook Repair Pune, MacBook Service Centre Pune, MacBook Repair Bajirao Road, MacBook Air Repair Pune, MacBook Pro Repair Pune, Apple Laptop Repair Pune",
        schemas: [k, j]
      }),
      i.jsx(Nm, { onBookClick: N }),
      i.jsx(Sm, {}),
      i.jsx($u, {
        onSelectModel: ({ model: R, chip: B }) => {
          u(R);
          f(B);
        }
      }),
      i.jsx(Cm, {}),
      i.jsx(LF_DataSafetySection, {}),
      i.jsx(Pm, {}),
      i.jsx(Vu, {}),
      i.jsx(Em, {}),
      i.jsx(lr, { preselectedModel: o, preselectedChip: c, preselectedServiceMode: m, showForm: false })
    ]
  });
}

function Mm({ service: o }) {
  const theme = LF_SERVICE_THEMES[o.slug] || LF_SERVICE_THEMES["screen-repair"];
  const u = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${W.domain}/` },
      { "@type": "ListItem", position: 2, name: o.shortTitle, item: `${W.domain}${o.route}` }
    ]
  };

  const c = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: o.title,
    provider: {
      "@type": "LocalBusiness",
      name: W.businessName,
      address: W.address,
      telephone: W.phone
    },
    areaServed: { "@type": "City", name: "Pune" },
    description: o.seoDescription
  };

  const f = so.filter((m) => m.slug !== o.slug);

  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(zt, {
        title: o.seoTitle,
        description: o.seoDescription,
        canonicalPath: o.route,
        keywords: o.keywords,
        schemas: [u, c]
      }),
      i.jsx("section", {
        className: "lf-subpage-hero border-b border-softsilver py-12 sm:py-16",
        children: i.jsxs("div", {
          className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          children: [
            i.jsxs("nav", {
              "aria-label": "Breadcrumb",
              className: "inline-flex items-center rounded-full border border-softsilver bg-white px-3.5 py-1 text-xs font-medium text-gray-500 shadow-sm",
              children: [
                i.jsx(V, { to: "/", className: "hover:text-electric", children: "Home" }),
                i.jsx("span", { className: "mx-2", children: "/" }),
                i.jsx("span", { className: "font-semibold text-charcoal", children: o.shortTitle })
              ]
            }),
            i.jsxs("div", {
              className: "mt-6 grid items-center gap-10 lg:grid-cols-12",
              children: [
                i.jsxs("div", {
                  className: "min-w-0 lg:col-span-6",
                  children: [
                    i.jsxs("span", {
                      className: "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest",
                      style: { backgroundColor: theme.softBg, color: theme.color },
                      children: [
                        i.jsx(theme.icon, { className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true" }),
                        `${LF_BRAND} • Bajirao Road`
                      ]
                    }),
                    i.jsx("h1", {
                      className: "mt-3 font-display text-3xl font-extrabold text-charcoal sm:text-5xl",
                      children: o.title
                    }),
                    i.jsx("p", {
                      className: "mt-4 text-base leading-relaxed text-gray-600 sm:text-lg",
                      children: o.overview
                    }),
                    i.jsxs("div", {
                      className: "mt-7 flex flex-wrap gap-3",
                      children: [
                        i.jsxs("a", {
                          href: "#enquiry-form",
                          className: "lf-btn-primary inline-flex min-h-[46px] items-center gap-2 px-6 py-3 text-sm font-semibold text-white",
                          children: [
                            "Request Quotation",
                            i.jsx(bt, { className: "h-4 w-4", "aria-hidden": "true" })
                          ]
                        }),
                        i.jsxs("a", {
                          href: gm(`Hello ${LF_BRAND}, I need help with ${o.shortTitle}.`),
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "lf-btn-whatsapp inline-flex min-h-[46px] items-center gap-2 px-5 py-3 text-sm font-semibold text-white",
                          children: [
                            i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                            "WhatsApp"
                          ]
                        }),
                        i.jsxs("a", {
                          href: W.phoneHref,
                          className: "lf-btn-secondary inline-flex min-h-[46px] items-center gap-2 px-6 py-3 text-sm font-semibold",
                          children: [
                            i.jsx(yr, { className: "h-4 w-4 text-electric", "aria-hidden": "true" }),
                            "Call ",
                            W.phone
                          ]
                        })
                      ]
                    })
                  ]
                }),
                i.jsx("div", {
                  className: "min-w-0 lg:col-span-6",
                  children: i.jsx("div", {
                    className: "lf-hero-frame",
                    children: i.jsx("div", {
                      className: "overflow-hidden rounded-xl bg-white",
                      children: i.jsx("img", {
                        src: o.image,
                        alt: o.imageAlt,
                        width: 960,
                        height: 720,
                        loading: "eager",
                        decoding: "async",
                        className: "aspect-[4/3] w-full object-cover"
                      })
                    })
                  })
                })
              ]
            })
          ]
        })
      }),
      i.jsxs("section", {
        className: "border-b border-softsilver bg-white py-16",
        children: [
          i.jsxs("div", {
            className: "mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8",
            children: [
              i.jsxs("div", {
                className: "lf-card min-w-0 overflow-hidden lg:col-span-6",
                children: [
                  i.jsx("div", { className: "h-1.5 w-full", style: { background: theme.gradient } }),
                  i.jsxs("div", {
                    className: "p-7",
                    children: [
                      i.jsx("h2", {
                        className: "font-display text-2xl font-bold text-charcoal",
                        children: "Common Symptoms Covered"
                      }),
                      i.jsx("ul", {
                        className: "mt-5 space-y-3 text-sm text-graphite",
                        children: o.symptoms.map((m) =>
                          i.jsxs(
                            "li",
                            {
                              className: "flex items-start gap-2.5",
                              children: [
                                i.jsx("span", {
                                  className: "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                                  style: { backgroundColor: theme.softBg, color: theme.color },
                                  children: i.jsx(oo, { className: "h-3 w-3", "aria-hidden": "true" })
                                }),
                                i.jsx("span", { children: m })
                              ]
                            },
                            m
                          )
                        )
                      })
                    ]
                  })
                ]
              }),
              i.jsxs("div", {
                className: "lf-card min-w-0 overflow-hidden lg:col-span-6",
                children: [
                  i.jsx("div", { className: "h-1.5 w-full", style: { background: "linear-gradient(90deg, #0f172a, #2563eb)" } }),
                  i.jsxs("div", {
                    className: "p-7",
                    children: [
                      i.jsx("h2", {
                        className: "font-display text-2xl font-bold text-charcoal",
                        children: "Diagnostic & Repair Workflow"
                      }),
                      i.jsx("ol", {
                        className: "mt-5 space-y-3.5 text-sm text-graphite",
                        children: o.diagnosticProcess.map((m, g) =>
                          i.jsxs(
                            "li",
                            {
                              className: "flex items-start gap-3",
                              children: [
                                i.jsxs("span", {
                                  className: "inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-lg font-display text-xs font-extrabold text-white",
                                  style: { backgroundColor: theme.color },
                                  children: ["0", g + 1]
                                }),
                                i.jsx("span", { className: "pt-0.5", children: m })
                              ]
                            },
                            m
                          )
                        )
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          i.jsxs("div", {
            className: "mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8",
            children: [
              i.jsx("h3", {
                className: "text-xs font-bold uppercase tracking-wider text-gray-500",
                children: "Related MacBook Repair Services"
              }),
              i.jsxs("div", {
                className: "mt-3 flex flex-wrap gap-3",
                children: [
                  f.map((m) =>
                    i.jsx(
                      V,
                      {
                        to: m.route,
                        className: "lf-btn-secondary px-4 py-2 text-xs font-semibold",
                        children: m.shortTitle
                      },
                      m.slug
                    )
                  ),
                  i.jsx(V, {
                    to: "/macbook-air-repair",
                    className: "rounded-xl border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-electric hover:border-electric",
                    children: "MacBook Air Repair"
                  }),
                  i.jsx(V, {
                    to: "/macbook-pro-repair",
                    className: "rounded-xl border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-electric hover:border-electric",
                    children: "MacBook Pro Repair"
                  })
                ]
              })
            ]
          })
        ]
      }),
      i.jsx(co, {}),
      i.jsx(lr, {
        preselectedCategory: ({
          "screen-repair": "Screen Repair and Replacement",
          "battery-repair": "Battery Repair and Replacement",
          "keyboard-repair": "Keyboard Repair",
          "motherboard-repair": "Motherboard and Logic Board Repair",
          "chip-level-repair": "Chip Level Repair",
          "software-support": "macOS and Software Support"
        })[o.slug] || "General Inspection / Estimate Request"
      })
    ]
  });
}

function Nu({ seriesId: o }) {
  const u = In.find((g) => g.id === o) || In[0];
  const [c, f] = E.useState("");
  const m = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${W.domain}/` },
      { "@type": "ListItem", position: 2, name: `${u.name} Repair`, item: `${W.domain}${u.route}` }
    ]
  };

  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(zt, {
        title: `${u.name} Repair in Pune | Out Of Warranty | ${LF_BRAND}`,
        description: `${u.description} Located at Marathe Palace, Bajirao Road, serving all across Pune.`,
        canonicalPath: u.route,
        keywords: `${u.name} Repair Pune, MacBook Repair Pune, MacBook Repair Bajirao Road`,
        schemas: [m]
      }),
      i.jsx("section", {
        className: "lf-subpage-hero border-b border-softsilver py-14 sm:py-20",
        children: i.jsxs("div", {
          className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          children: [
            i.jsxs("nav", {
              "aria-label": "Breadcrumb",
              className: "inline-flex items-center rounded-full border border-softsilver bg-white px-3.5 py-1 text-xs font-medium text-gray-500 shadow-sm",
              children: [
                i.jsx(V, { to: "/", className: "hover:text-electric", children: "Home" }),
                i.jsx("span", { className: "mx-2", children: "/" }),
                i.jsxs("span", { className: "font-semibold text-charcoal", children: [u.name, " Repair"] })
              ]
            }),
            i.jsx("span", {
              className: "lf-pill-badge mt-6",
              children: `Model-Focused Service • ${LF_BRAND}`
            }),
            i.jsxs("h1", {
              className: "mt-3 font-display text-4xl font-extrabold text-charcoal sm:text-5xl",
              children: [u.name, " Repair Services in Pune"]
            }),
            i.jsx("p", {
              className: "mt-4 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg",
              children: u.description
            }),
            i.jsxs("div", {
              className: "mt-8 grid gap-8 lg:grid-cols-12",
              children: [
                i.jsxs("div", {
                  className: "lf-card min-w-0 p-7 lg:col-span-6",
                  children: [
                    i.jsx("h2", {
                      className: "font-display text-xl font-bold text-charcoal",
                      children: "Supported Models & Series (Subject to Check)"
                    }),
                    i.jsx("div", {
                      className: "mt-4 flex flex-wrap gap-2",
                      children: u.architectures.map((g) =>
                        i.jsx(
                          "span",
                          {
                            className: "rounded-full border border-softsilver bg-lightgrey px-3.5 py-1.5 text-xs font-semibold text-charcoal",
                            children: g
                          },
                          g
                        )
                      )
                    }),
                    i.jsxs("p", {
                      className: "mt-5 flex items-start gap-2 rounded-xl border p-3.5 text-xs leading-relaxed text-graphite",
                      style: { backgroundColor: "#eff6ff", borderColor: "rgba(37,99,235,0.22)" },
                      children: [
                        i.jsx(Au, { className: "mt-0.5 h-4 w-4 shrink-0 text-electric", "aria-hidden": "true" }),
                        i.jsx("span", { children: u.verificationNote })
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  className: "lf-card min-w-0 p-7 lg:col-span-6",
                  children: [
                    i.jsxs("h2", {
                      className: "font-display text-xl font-bold text-charcoal",
                      children: ["Common ", u.name, " Repairs"]
                    }),
                    i.jsx("ul", {
                      className: "mt-4 space-y-3 text-sm text-graphite",
                      children: u.commonServices.map((g) =>
                        i.jsxs(
                          "li",
                          {
                            className: "flex items-start gap-2.5",
                            children: [
                              i.jsx("span", {
                                className: "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                                style: { backgroundColor: "rgba(37,99,235,0.1)", color: "#2563eb" },
                                children: i.jsx(oo, { className: "h-3 w-3", "aria-hidden": "true" })
                              }),
                              i.jsx("span", { children: g })
                            ]
                          },
                          g
                        )
                      )
                    }),
                    i.jsxs("div", {
                      className: "mt-6 flex flex-wrap gap-3",
                      children: [
                        i.jsxs("a", {
                          href: "#enquiry-form",
                          className: "lf-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white",
                          children: [
                            "Enquire for ",
                            u.name,
                            i.jsx(bt, { className: "h-4 w-4", "aria-hidden": "true" })
                          ]
                        }),
                        i.jsxs("a", {
                          href: gm(`Hello ${LF_BRAND}, I have a ${u.name} repair enquiry.`),
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "lf-btn-whatsapp inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white",
                          children: [
                            i.jsx(LF_WhatsAppIcon, { className: "h-4 w-4" }),
                            "WhatsApp"
                          ]
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        })
      }),
      i.jsx($u, {
        onSelectModel: ({ chip: g }) => {
          f(g);
        }
      }),
      i.jsx(co, {}),
      i.jsx(lr, { preselectedModel: u.name, preselectedChip: c })
    ]
  });
}

function _m() {
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(zt, {
        title: `MacBook Pickup and Drop Service in Pune | ${LF_BRAND}`,
        description: `Convenient MacBook pickup and drop available in Pune by ${LF_BRAND}. Share your MacBook model, request pickup, get a clear estimate after workshop inspection, and approve repair before work begins.`,
        canonicalPath: "/pickup-drop"
      }),
      i.jsx("section", {
        className: "lf-subpage-hero border-b border-softsilver py-12",
        children: i.jsxs("div", {
          className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          children: [
            i.jsxs("nav", {
              "aria-label": "Breadcrumb",
              className: "inline-flex items-center rounded-full border border-softsilver bg-white px-3.5 py-1 text-xs font-medium text-gray-500 shadow-sm",
              children: [
                i.jsx(V, { to: "/", className: "hover:text-electric", children: "Home" }),
                i.jsx("span", { className: "mx-2", children: "/" }),
                i.jsx("span", { className: "font-semibold text-charcoal", children: "Pickup and Drop" })
              ]
            }),
            i.jsx("h1", {
              className: "mt-4 font-display text-4xl font-extrabold text-charcoal",
              children: "MacBook Pickup and Drop Service in Pune"
            }),
            i.jsx("p", {
              className: "mt-3 max-w-2xl text-base text-gray-600",
              children: "Pickup charges, covered Pune service radius, and collection timings are confirmed directly when you request pickup via phone (9130029141) or online form."
            })
          ]
        })
      }),
      i.jsx(Hu, {}),
      i.jsx(lr, { preselectedServiceMode: "Pickup / Drop Enquiry" })
    ]
  });
}

function Bm() {
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(zt, {
        title: `Repair Warranty Terms & Conditions | ${LF_BRAND}`,
        description: `Read repair warranty terms for ${LF_BRAND} in Central Pune. Warranty eligibility, duration, and specific terms are communicated transparently in your quotation or invoice.`,
        canonicalPath: "/warranty"
      }),
      i.jsx("section", {
        className: "lf-subpage-hero border-b border-softsilver py-14 sm:py-20",
        children: i.jsxs("div", {
          className: "mx-auto max-w-4xl px-4 sm:px-6 lg:px-8",
          children: [
            i.jsxs("nav", {
              "aria-label": "Breadcrumb",
              className: "inline-flex items-center rounded-full border border-softsilver bg-white px-3.5 py-1 text-xs font-medium text-gray-500 shadow-sm",
              children: [
                i.jsx(V, { to: "/", className: "hover:text-electric", children: "Home" }),
                i.jsx("span", { className: "mx-2", children: "/" }),
                i.jsx("span", { className: "font-semibold text-charcoal", children: "Warranty Terms and Conditions" })
              ]
            }),
            i.jsxs("div", {
              className: "lf-pill-badge mt-6",
              children: [
                i.jsx(Uu, { className: "h-4 w-4", "aria-hidden": "true" }),
                i.jsx("span", { children: "Warranty Information" })
              ]
            }),
            i.jsx("h1", {
              className: "mt-3 font-display text-4xl font-extrabold text-charcoal",
              children: "Warranty Terms and Conditions"
            }),
            i.jsx("p", {
              className: "mt-4 text-base leading-relaxed text-gray-600",
              children: W.warrantyDescription
            })
          ]
        })
      }),
      i.jsx("section", {
        className: "border-b border-softsilver bg-white py-14",
        children: i.jsxs("div", {
          className: "mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-graphite sm:px-6 lg:px-8",
          children: [
            i.jsxs("div", {
              className: "lf-card p-6",
              children: [
                i.jsx("h2", {
                  className: "font-display text-xl font-bold text-charcoal",
                  children: "1. Quotation & Invoice-Based Terms"
                }),
                i.jsx("p", {
                  className: "mt-2",
                  children: "Because hardware repairs vary across screen replacements, battery swaps, keyboards, logic board work, and software recovery, exact warranty duration and coverage terms are determined per repair and written directly on your customer quotation or final invoice."
                })
              ]
            }),
            i.jsxs("div", {
              className: "lf-card p-6",
              children: [
                i.jsx("h2", {
                  className: "font-display text-xl font-bold text-charcoal",
                  children: "2. Scope of Eligible Coverage"
                }),
                i.jsx("p", {
                  className: "mt-2",
                  children: "Where warranty applies, coverage relates specifically to the component replaced or fault serviced as documented in the invoice. Physical impact damage, subsequent liquid exposure, third-party tampering after handover, or unrelated secondary faults are excluded."
                })
              ]
            }),
            i.jsxs("div", {
              className: "lf-card p-6",
              children: [
                i.jsx("h2", {
                  className: "font-display text-xl font-bold text-charcoal",
                  children: "3. Software & Liquid Spill Clarifications"
                }),
                i.jsx("p", {
                  className: "mt-2",
                  children: "Software recovery, operating system installations, and corroded liquid-damaged logic boards carry repair-specific conditions communicated before work proceeds."
                })
              ]
            }),
            i.jsxs("div", {
              className: "rounded-xl border border-softsilver bg-lightgrey p-5 text-xs text-gray-600",
              children: [
                i.jsx("strong", { children: "Independent Service Notice:" }),
                " ",
                W.disclaimer
              ]
            })
          ]
        })
      }),
      i.jsx(lr, {})
    ]
  });
}

function Lm() {
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(zt, {
        title: `MacBook Repair Gallery & Diagnostics Bench | ${LF_BRAND}`,
        description: `Inspect MacBook repair visuals from ${LF_BRAND} including logic board inspection, screen assembly replacement, battery service, keyboard repair, and diagnostic workstation tools.`,
        canonicalPath: "/gallery"
      }),
      i.jsx("section", {
        className: "lf-subpage-hero border-b border-softsilver py-12",
        children: i.jsxs("div", {
          className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          children: [
            i.jsxs("nav", {
              "aria-label": "Breadcrumb",
              className: "inline-flex items-center rounded-full border border-softsilver bg-white px-3.5 py-1 text-xs font-medium text-gray-500 shadow-sm",
              children: [
                i.jsx(V, { to: "/", className: "hover:text-electric", children: "Home" }),
                i.jsx("span", { className: "mx-2", children: "/" }),
                i.jsx("span", { className: "font-semibold text-charcoal", children: "Repair Gallery" })
              ]
            }),
            i.jsx("h1", {
              className: "mt-4 font-display text-4xl font-extrabold text-charcoal",
              children: "Workshop & MacBook Diagnostics Gallery"
            }),
            i.jsx("p", {
              className: "mt-3 max-w-2xl text-base text-gray-600",
              children: "Illustrative workshop photographs showcasing motherboard probing, Retina screen replacement, battery removal, keyboard assemblies, and software diagnostics."
            })
          ]
        })
      }),
      i.jsx(qu, {}),
      i.jsx(lr, {})
    ]
  });
}

function Tm() {
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(zt, {
        title: `Pune Service Areas for Apple & MacBook Repair | ${LF_BRAND}`,
        description: `Visit ${LF_BRAND} at Marathe Palace, Bajirao Road, Central Pune. Serving Kothrud, Baner, Balewadi, Wakad, Hinjewadi, Aundh, Viman Nagar, Kharadi, Koregaon Park, Hadapsar, Magarpatta, Swargate, Camp, Katraj & PCMC.`,
        canonicalPath: "/service-areas"
      }),
      i.jsx("section", {
        className: "lf-subpage-hero border-b border-softsilver py-12",
        children: i.jsxs("div", {
          className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          children: [
            i.jsxs("nav", {
              "aria-label": "Breadcrumb",
              className: "inline-flex items-center rounded-full border border-softsilver bg-white px-3.5 py-1 text-xs font-medium text-gray-500 shadow-sm",
              children: [
                i.jsx(V, { to: "/", className: "hover:text-electric", children: "Home" }),
                i.jsx("span", { className: "mx-2", children: "/" }),
                i.jsx("span", { className: "font-semibold text-charcoal", children: "Pune Service Areas" })
              ]
            }),
            i.jsx("h1", {
              className: "mt-4 font-display text-4xl font-extrabold text-charcoal",
              children: "MacBook Repair Service Areas in Pune"
            }),
            i.jsx("p", {
              className: "mt-3 max-w-2xl text-base text-gray-600",
              children: "All hardware diagnostics and component repairs are performed at our Bajirao Road workshop in Central Pune, with confirmed pickup/drop available upon booking."
            })
          ]
        })
      }),
      i.jsx(Vu, {}),
      i.jsx(lr, {})
    ]
  });
}

function Im() {
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(zt, {
        title: `Contact ${LF_BRAND} | Marathe Palace, Bajirao Road, Central Pune`,
        description: `Contact ${LF_BRAND} on 9130029141 or applemacfixers@gmail.com. Visit Marathe Palace, Bajirao Road, Pune 411030 or request a repair quotation for out-of-warranty MacBook, iPhone, iPad & AirPods.`,
        canonicalPath: "/contact"
      }),
      i.jsx("section", {
        className: "lf-subpage-hero border-b border-softsilver py-12",
        children: i.jsxs("div", {
          className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          children: [
            i.jsxs("nav", {
              "aria-label": "Breadcrumb",
              className: "inline-flex items-center rounded-full border border-softsilver bg-white px-3.5 py-1 text-xs font-medium text-gray-500 shadow-sm",
              children: [
                i.jsx(V, { to: "/", className: "hover:text-electric", children: "Home" }),
                i.jsx("span", { className: "mx-2", children: "/" }),
                i.jsx("span", { className: "font-semibold text-charcoal", children: "Contact" })
              ]
            }),
            i.jsx("h1", {
              className: "mt-4 font-display text-4xl font-extrabold text-charcoal",
              children: "Contact & Book a MacBook Repair"
            }),
            i.jsx("p", {
              className: "mt-3 max-w-2xl text-base text-gray-600",
              children: "Walk in at Marathe Palace, Bajirao Road, Central Pune, or send your repair / pickup details directly below."
            })
          ]
        })
      }),
      i.jsx(lr, {})
    ]
  });
}

function zm() {
  return i.jsxs(i.Fragment, {
    children: [
      i.jsx(zt, {
        title: `Page Not Found | ${LF_BRAND}`,
        description: `The requested page could not be found on ${LF_BRAND}.`,
        canonicalPath: "/",
        noindex: true
      }),
      i.jsx("section", {
        className: "bg-white py-24 text-center",
        children: i.jsxs("div", {
          className: "mx-auto max-w-xl px-4",
          children: [
            i.jsx("p", {
              className: "text-xs font-bold uppercase tracking-widest text-electric",
              children: "404 Error"
            }),
            i.jsx("h1", {
              className: "mt-2 font-display text-4xl font-extrabold text-charcoal",
              children: "Page Not Found"
            }),
            i.jsx("p", {
              className: "mt-4 text-sm text-gray-600",
              children: "The page you requested may have moved. Return home or explore MacBook Air and Pro repair services below."
            }),
            i.jsxs("div", {
              className: "mt-8 flex flex-wrap justify-center gap-4",
              children: [
                i.jsx(V, {
                  to: "/",
                  className: "lf-btn-primary px-6 py-3 text-sm font-semibold text-white",
                  children: "Go Home"
                }),
                i.jsx(V, {
                  to: "/contact",
                  className: "lf-btn-secondary px-6 py-3 text-sm font-semibold",
                  children: "Contact Workshop"
                })
              ]
            })
          ]
        })
      })
    ]
  });
}

class LF_ErrorBoundary extends E.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) {
      return i.jsx("section", {
        className: "bg-white py-20 text-center",
        children: i.jsxs("div", {
          className: "mx-auto max-w-lg px-4",
          children: [
            i.jsx("h1", { className: "font-display text-2xl font-extrabold text-charcoal", children: "Unable to display this section" }),
            i.jsx("p", { className: "mt-3 text-sm text-gray-600", children: "Please reload the page or contact our Marathe Palace workshop desk directly on 9130029141." }),
            i.jsxs("div", {
              className: "mt-6 flex flex-wrap justify-center gap-3",
              children: [
                i.jsx("button", { type: "button", onClick: () => window.location.reload(), className: "lf-btn-primary px-5 py-2.5 text-xs font-bold text-white", children: "Reload Page" }),
                i.jsx("a", { href: W.phoneHref, className: "lf-btn-secondary px-5 py-2.5 text-xs font-bold", children: "Call 9130029141" })
              ]
            })
          ]
        })
      });
    }
    return this.props.children;
  }
}

function Dm() {
  const { pathname: o, hash: u } = Qr();
  E.useEffect(() => {
    if (u) {
      const c = document.getElementById(u.replace("#", ""));
      if (c) {
        c.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [o, u]);
  return null;
}

function Om() {
  return i.jsxs("div", {
    className: "flex min-h-screen flex-col bg-white text-charcoal",
    children: [
      i.jsx(Dm, {}),
      i.jsx("a", {
        href: "#main-content",
        className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-electric focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white",
        children: "Skip to main content"
      }),
      i.jsx(km, {}),
      i.jsx("main", {
        id: "main-content",
        className: "flex-1",
        children: i.jsx(LF_ErrorBoundary, {
          children: i.jsxs(Qf, {
          children: [
            i.jsx(wt, { path: "/", element: i.jsx(Rm, {}) }),
            i.jsx(wt, { path: "/macbook-air-repair", element: i.jsx(Nu, { seriesId: "air" }) }),
            i.jsx(wt, { path: "/macbook-pro-repair", element: i.jsx(Nu, { seriesId: "pro" }) }),
            i.jsx(wt, { path: "/iphone-repair", element: i.jsx(Nu, { seriesId: "iphone" }) }),
            i.jsx(wt, { path: "/ipad-repair", element: i.jsx(Nu, { seriesId: "ipad" }) }),
            i.jsx(wt, { path: "/airpods-repair", element: i.jsx(Nu, { seriesId: "airpods" }) }),
            so.map((o) =>
              i.jsx(wt, { path: o.route, element: i.jsx(Mm, { service: o }) }, o.slug)
            ),
            i.jsx(wt, { path: "/pickup-drop", element: i.jsx(_m, {}) }),
            i.jsx(wt, { path: "/warranty", element: i.jsx(Bm, {}) }),
            i.jsx(wt, { path: "/gallery", element: i.jsx(Lm, {}) }),
            i.jsx(wt, { path: "/service-areas", element: i.jsx(Tm, {}) }),
            i.jsx(wt, { path: "/contact", element: i.jsx(Im, {}) }),
            i.jsx(wt, { path: "*", element: i.jsx(zm, {}) })
          ]
        })
        })
      }),
      i.jsx(jm, {}),
      i.jsx(LF_WhatsAppFab, {}),
      i.jsx(LF_QuoteModal, {})
    ]
  });
}

tf.createRoot(document.getElementById("root")).render(
  i.jsx(E.StrictMode, {
    children: i.jsx(em, {
      children: i.jsx(Om, {})
    })
  })
);
