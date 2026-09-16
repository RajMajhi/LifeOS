var Sp=Object.defineProperty;var Np=(f,h,u)=>h in f?Sp(f,h,{enumerable:!0,configurable:!0,writable:!0,value:u}):f[h]=u;var el=(f,h,u)=>Np(f,typeof h!="symbol"?h+"":h,u);(function(){const h=document.createElement("link").relList;if(h&&h.supports&&h.supports("modulepreload"))return;for(const b of document.querySelectorAll('link[rel="modulepreload"]'))S(b);new MutationObserver(b=>{for(const j of b)if(j.type==="childList")for(const k of j.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&S(k)}).observe(document,{childList:!0,subtree:!0});function u(b){const j={};return b.integrity&&(j.integrity=b.integrity),b.referrerPolicy&&(j.referrerPolicy=b.referrerPolicy),b.crossOrigin==="use-credentials"?j.credentials="include":b.crossOrigin==="anonymous"?j.credentials="omit":j.credentials="same-origin",j}function S(b){if(b.ep)return;b.ep=!0;const j=u(b);fetch(b.href,j)}})();function xu(f){return f&&f.__esModule&&Object.prototype.hasOwnProperty.call(f,"default")?f.default:f}var qa={exports:{}},Ur={},Ka={exports:{}},he={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qc;function Cp(){if(Qc)return he;Qc=1;var f=Symbol.for("react.element"),h=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),k=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),C=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),V=Symbol.iterator;function L(o){return o===null||typeof o!="object"?null:(o=V&&o[V]||o["@@iterator"],typeof o=="function"?o:null)}var W={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},re=Object.assign,O={};function v(o,x,I){this.props=o,this.context=x,this.refs=O,this.updater=I||W}v.prototype.isReactComponent={},v.prototype.setState=function(o,x){if(typeof o!="object"&&typeof o!="function"&&o!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,o,x,"setState")},v.prototype.forceUpdate=function(o){this.updater.enqueueForceUpdate(this,o,"forceUpdate")};function A(){}A.prototype=v.prototype;function $(o,x,I){this.props=o,this.context=x,this.refs=O,this.updater=I||W}var pe=$.prototype=new A;pe.constructor=$,re(pe,v.prototype),pe.isPureReactComponent=!0;var ge=Array.isArray,ke=Object.prototype.hasOwnProperty,ie={current:null},H={key:!0,ref:!0,__self:!0,__source:!0};function be(o,x,I){var F,Q={},G=null,U=null;if(x!=null)for(F in x.ref!==void 0&&(U=x.ref),x.key!==void 0&&(G=""+x.key),x)ke.call(x,F)&&!H.hasOwnProperty(F)&&(Q[F]=x[F]);var K=arguments.length-2;if(K===1)Q.children=I;else if(1<K){for(var ae=Array(K),me=0;me<K;me++)ae[me]=arguments[me+2];Q.children=ae}if(o&&o.defaultProps)for(F in K=o.defaultProps,K)Q[F]===void 0&&(Q[F]=K[F]);return{$$typeof:f,type:o,key:G,ref:U,props:Q,_owner:ie.current}}function He(o,x){return{$$typeof:f,type:o.type,key:x,ref:o.ref,props:o.props,_owner:o._owner}}function Be(o){return typeof o=="object"&&o!==null&&o.$$typeof===f}function ht(o){var x={"=":"=0",":":"=2"};return"$"+o.replace(/[=:]/g,function(I){return x[I]})}var $e=/\/+/g;function Re(o,x){return typeof o=="object"&&o!==null&&o.key!=null?ht(""+o.key):x.toString(36)}function X(o,x,I,F,Q){var G=typeof o;(G==="undefined"||G==="boolean")&&(o=null);var U=!1;if(o===null)U=!0;else switch(G){case"string":case"number":U=!0;break;case"object":switch(o.$$typeof){case f:case h:U=!0}}if(U)return U=o,Q=Q(U),o=F===""?"."+Re(U,0):F,ge(Q)?(I="",o!=null&&(I=o.replace($e,"$&/")+"/"),X(Q,x,I,"",function(me){return me})):Q!=null&&(Be(Q)&&(Q=He(Q,I+(!Q.key||U&&U.key===Q.key?"":(""+Q.key).replace($e,"$&/")+"/")+o)),x.push(Q)),1;if(U=0,F=F===""?".":F+":",ge(o))for(var K=0;K<o.length;K++){G=o[K];var ae=F+Re(G,K);U+=X(G,x,I,ae,Q)}else if(ae=L(o),typeof ae=="function")for(o=ae.call(o),K=0;!(G=o.next()).done;)G=G.value,ae=F+Re(G,K++),U+=X(G,x,I,ae,Q);else if(G==="object")throw x=String(o),Error("Objects are not valid as a React child (found: "+(x==="[object Object]"?"object with keys {"+Object.keys(o).join(", ")+"}":x)+"). If you meant to render a collection of children, use an array instead.");return U}function Se(o,x,I){if(o==null)return o;var F=[],Q=0;return X(o,F,"","",function(G){return x.call(I,G,Q++)}),F}function xe(o){if(o._status===-1){var x=o._result;x=x(),x.then(function(I){(o._status===0||o._status===-1)&&(o._status=1,o._result=I)},function(I){(o._status===0||o._status===-1)&&(o._status=2,o._result=I)}),o._status===-1&&(o._status=0,o._result=x)}if(o._status===1)return o._result.default;throw o._result}var fe={current:null},B={transition:null},le={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:B,ReactCurrentOwner:ie};function p(){throw Error("act(...) is not supported in production builds of React.")}return he.Children={map:Se,forEach:function(o,x,I){Se(o,function(){x.apply(this,arguments)},I)},count:function(o){var x=0;return Se(o,function(){x++}),x},toArray:function(o){return Se(o,function(x){return x})||[]},only:function(o){if(!Be(o))throw Error("React.Children.only expected to receive a single React element child.");return o}},he.Component=v,he.Fragment=u,he.Profiler=b,he.PureComponent=$,he.StrictMode=S,he.Suspense=C,he.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=le,he.act=p,he.cloneElement=function(o,x,I){if(o==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+o+".");var F=re({},o.props),Q=o.key,G=o.ref,U=o._owner;if(x!=null){if(x.ref!==void 0&&(G=x.ref,U=ie.current),x.key!==void 0&&(Q=""+x.key),o.type&&o.type.defaultProps)var K=o.type.defaultProps;for(ae in x)ke.call(x,ae)&&!H.hasOwnProperty(ae)&&(F[ae]=x[ae]===void 0&&K!==void 0?K[ae]:x[ae])}var ae=arguments.length-2;if(ae===1)F.children=I;else if(1<ae){K=Array(ae);for(var me=0;me<ae;me++)K[me]=arguments[me+2];F.children=K}return{$$typeof:f,type:o.type,key:Q,ref:G,props:F,_owner:U}},he.createContext=function(o){return o={$$typeof:k,_currentValue:o,_currentValue2:o,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},o.Provider={$$typeof:j,_context:o},o.Consumer=o},he.createElement=be,he.createFactory=function(o){var x=be.bind(null,o);return x.type=o,x},he.createRef=function(){return{current:null}},he.forwardRef=function(o){return{$$typeof:N,render:o}},he.isValidElement=Be,he.lazy=function(o){return{$$typeof:P,_payload:{_status:-1,_result:o},_init:xe}},he.memo=function(o,x){return{$$typeof:_,type:o,compare:x===void 0?null:x}},he.startTransition=function(o){var x=B.transition;B.transition={};try{o()}finally{B.transition=x}},he.unstable_act=p,he.useCallback=function(o,x){return fe.current.useCallback(o,x)},he.useContext=function(o){return fe.current.useContext(o)},he.useDebugValue=function(){},he.useDeferredValue=function(o){return fe.current.useDeferredValue(o)},he.useEffect=function(o,x){return fe.current.useEffect(o,x)},he.useId=function(){return fe.current.useId()},he.useImperativeHandle=function(o,x,I){return fe.current.useImperativeHandle(o,x,I)},he.useInsertionEffect=function(o,x){return fe.current.useInsertionEffect(o,x)},he.useLayoutEffect=function(o,x){return fe.current.useLayoutEffect(o,x)},he.useMemo=function(o,x){return fe.current.useMemo(o,x)},he.useReducer=function(o,x,I){return fe.current.useReducer(o,x,I)},he.useRef=function(o){return fe.current.useRef(o)},he.useState=function(o){return fe.current.useState(o)},he.useSyncExternalStore=function(o,x,I){return fe.current.useSyncExternalStore(o,x,I)},he.useTransition=function(){return fe.current.useTransition()},he.version="18.3.1",he}var Gc;function ts(){return Gc||(Gc=1,Ka.exports=Cp()),Ka.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qc;function Mp(){if(qc)return Ur;qc=1;var f=ts(),h=Symbol.for("react.element"),u=Symbol.for("react.fragment"),S=Object.prototype.hasOwnProperty,b=f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,j={key:!0,ref:!0,__self:!0,__source:!0};function k(N,C,_){var P,V={},L=null,W=null;_!==void 0&&(L=""+_),C.key!==void 0&&(L=""+C.key),C.ref!==void 0&&(W=C.ref);for(P in C)S.call(C,P)&&!j.hasOwnProperty(P)&&(V[P]=C[P]);if(N&&N.defaultProps)for(P in C=N.defaultProps,C)V[P]===void 0&&(V[P]=C[P]);return{$$typeof:h,type:N,key:L,ref:W,props:V,_owner:b.current}}return Ur.Fragment=u,Ur.jsx=k,Ur.jsxs=k,Ur}var Kc;function zp(){return Kc||(Kc=1,qa.exports=Mp()),qa.exports}var i=zp(),D=ts();const Tp=xu(D);var tl={},Ya={exports:{}},mt={},Ja={exports:{}},Xa={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yc;function Ep(){return Yc||(Yc=1,(function(f){function h(B,le){var p=B.length;B.push(le);e:for(;0<p;){var o=p-1>>>1,x=B[o];if(0<b(x,le))B[o]=le,B[p]=x,p=o;else break e}}function u(B){return B.length===0?null:B[0]}function S(B){if(B.length===0)return null;var le=B[0],p=B.pop();if(p!==le){B[0]=p;e:for(var o=0,x=B.length,I=x>>>1;o<I;){var F=2*(o+1)-1,Q=B[F],G=F+1,U=B[G];if(0>b(Q,p))G<x&&0>b(U,Q)?(B[o]=U,B[G]=p,o=G):(B[o]=Q,B[F]=p,o=F);else if(G<x&&0>b(U,p))B[o]=U,B[G]=p,o=G;else break e}}return le}function b(B,le){var p=B.sortIndex-le.sortIndex;return p!==0?p:B.id-le.id}if(typeof performance=="object"&&typeof performance.now=="function"){var j=performance;f.unstable_now=function(){return j.now()}}else{var k=Date,N=k.now();f.unstable_now=function(){return k.now()-N}}var C=[],_=[],P=1,V=null,L=3,W=!1,re=!1,O=!1,v=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,$=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function pe(B){for(var le=u(_);le!==null;){if(le.callback===null)S(_);else if(le.startTime<=B)S(_),le.sortIndex=le.expirationTime,h(C,le);else break;le=u(_)}}function ge(B){if(O=!1,pe(B),!re)if(u(C)!==null)re=!0,xe(ke);else{var le=u(_);le!==null&&fe(ge,le.startTime-B)}}function ke(B,le){re=!1,O&&(O=!1,A(be),be=-1),W=!0;var p=L;try{for(pe(le),V=u(C);V!==null&&(!(V.expirationTime>le)||B&&!ht());){var o=V.callback;if(typeof o=="function"){V.callback=null,L=V.priorityLevel;var x=o(V.expirationTime<=le);le=f.unstable_now(),typeof x=="function"?V.callback=x:V===u(C)&&S(C),pe(le)}else S(C);V=u(C)}if(V!==null)var I=!0;else{var F=u(_);F!==null&&fe(ge,F.startTime-le),I=!1}return I}finally{V=null,L=p,W=!1}}var ie=!1,H=null,be=-1,He=5,Be=-1;function ht(){return!(f.unstable_now()-Be<He)}function $e(){if(H!==null){var B=f.unstable_now();Be=B;var le=!0;try{le=H(!0,B)}finally{le?Re():(ie=!1,H=null)}}else ie=!1}var Re;if(typeof $=="function")Re=function(){$($e)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,Se=X.port2;X.port1.onmessage=$e,Re=function(){Se.postMessage(null)}}else Re=function(){v($e,0)};function xe(B){H=B,ie||(ie=!0,Re())}function fe(B,le){be=v(function(){B(f.unstable_now())},le)}f.unstable_IdlePriority=5,f.unstable_ImmediatePriority=1,f.unstable_LowPriority=4,f.unstable_NormalPriority=3,f.unstable_Profiling=null,f.unstable_UserBlockingPriority=2,f.unstable_cancelCallback=function(B){B.callback=null},f.unstable_continueExecution=function(){re||W||(re=!0,xe(ke))},f.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):He=0<B?Math.floor(1e3/B):5},f.unstable_getCurrentPriorityLevel=function(){return L},f.unstable_getFirstCallbackNode=function(){return u(C)},f.unstable_next=function(B){switch(L){case 1:case 2:case 3:var le=3;break;default:le=L}var p=L;L=le;try{return B()}finally{L=p}},f.unstable_pauseExecution=function(){},f.unstable_requestPaint=function(){},f.unstable_runWithPriority=function(B,le){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var p=L;L=B;try{return le()}finally{L=p}},f.unstable_scheduleCallback=function(B,le,p){var o=f.unstable_now();switch(typeof p=="object"&&p!==null?(p=p.delay,p=typeof p=="number"&&0<p?o+p:o):p=o,B){case 1:var x=-1;break;case 2:x=250;break;case 5:x=1073741823;break;case 4:x=1e4;break;default:x=5e3}return x=p+x,B={id:P++,callback:le,priorityLevel:B,startTime:p,expirationTime:x,sortIndex:-1},p>o?(B.sortIndex=p,h(_,B),u(C)===null&&B===u(_)&&(O?(A(be),be=-1):O=!0,fe(ge,p-o))):(B.sortIndex=x,h(C,B),re||W||(re=!0,xe(ke))),B},f.unstable_shouldYield=ht,f.unstable_wrapCallback=function(B){var le=L;return function(){var p=L;L=le;try{return B.apply(this,arguments)}finally{L=p}}}})(Xa)),Xa}var Jc;function Pp(){return Jc||(Jc=1,Ja.exports=Ep()),Ja.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xc;function Dp(){if(Xc)return mt;Xc=1;var f=ts(),h=Pp();function u(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var S=new Set,b={};function j(e,t){k(e,t),k(e+"Capture",t)}function k(e,t){for(b[e]=t,e=0;e<t.length;e++)S.add(t[e])}var N=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),C=Object.prototype.hasOwnProperty,_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,P={},V={};function L(e){return C.call(V,e)?!0:C.call(P,e)?!1:_.test(e)?V[e]=!0:(P[e]=!0,!1)}function W(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function re(e,t,n,r){if(t===null||typeof t>"u"||W(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function O(e,t,n,r,l,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){v[e]=new O(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];v[t]=new O(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){v[e]=new O(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){v[e]=new O(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){v[e]=new O(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){v[e]=new O(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){v[e]=new O(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){v[e]=new O(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){v[e]=new O(e,5,!1,e.toLowerCase(),null,!1,!1)});var A=/[\-:]([a-z])/g;function $(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(A,$);v[t]=new O(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(A,$);v[t]=new O(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(A,$);v[t]=new O(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){v[e]=new O(e,1,!1,e.toLowerCase(),null,!1,!1)}),v.xlinkHref=new O("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){v[e]=new O(e,1,!1,e.toLowerCase(),null,!0,!0)});function pe(e,t,n,r){var l=v.hasOwnProperty(t)?v[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(re(t,n,l,r)&&(n=null),r||l===null?L(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ge=f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ke=Symbol.for("react.element"),ie=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),be=Symbol.for("react.strict_mode"),He=Symbol.for("react.profiler"),Be=Symbol.for("react.provider"),ht=Symbol.for("react.context"),$e=Symbol.for("react.forward_ref"),Re=Symbol.for("react.suspense"),X=Symbol.for("react.suspense_list"),Se=Symbol.for("react.memo"),xe=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),B=Symbol.iterator;function le(e){return e===null||typeof e!="object"?null:(e=B&&e[B]||e["@@iterator"],typeof e=="function"?e:null)}var p=Object.assign,o;function x(e){if(o===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);o=t&&t[1]||""}return`
`+o+e}var I=!1;function F(e,t){if(!e||I)return"";I=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(w){var r=w}Reflect.construct(e,[],t)}else{try{t.call()}catch(w){r=w}e.call(t.prototype)}else{try{throw Error()}catch(w){r=w}e()}}catch(w){if(w&&r&&typeof w.stack=="string"){for(var l=w.stack.split(`
`),a=r.stack.split(`
`),s=l.length-1,c=a.length-1;1<=s&&0<=c&&l[s]!==a[c];)c--;for(;1<=s&&0<=c;s--,c--)if(l[s]!==a[c]){if(s!==1||c!==1)do if(s--,c--,0>c||l[s]!==a[c]){var d=`
`+l[s].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=s&&0<=c);break}}}finally{I=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?x(e):""}function Q(e){switch(e.tag){case 5:return x(e.type);case 16:return x("Lazy");case 13:return x("Suspense");case 19:return x("SuspenseList");case 0:case 2:case 15:return e=F(e.type,!1),e;case 11:return e=F(e.type.render,!1),e;case 1:return e=F(e.type,!0),e;default:return""}}function G(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case H:return"Fragment";case ie:return"Portal";case He:return"Profiler";case be:return"StrictMode";case Re:return"Suspense";case X:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ht:return(e.displayName||"Context")+".Consumer";case Be:return(e._context.displayName||"Context")+".Provider";case $e:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Se:return t=e.displayName||null,t!==null?t:G(e.type)||"Memo";case xe:t=e._payload,e=e._init;try{return G(e(t))}catch{}}return null}function U(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return G(t);case 8:return t===be?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function K(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ae(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function me(e){var t=ae(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){r=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function we(e){e._valueTracker||(e._valueTracker=me(e))}function Me(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ae(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Le(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function de(e,t){var n=t.checked;return p({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ve(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=K(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function tt(e,t){t=t.checked,t!=null&&pe(e,"checked",t,!1)}function Xe(e,t){tt(e,t);var n=K(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?gt(e,t.type,n):t.hasOwnProperty("defaultValue")&&gt(e,t.type,K(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ot(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function gt(e,t,n){(t!=="number"||Le(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var qe=Array.isArray;function At(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+K(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function wn(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(u(91));return p({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function J(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(u(92));if(qe(n)){if(1<n.length)throw Error(u(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:K(n)}}function M(e,t){var n=K(t.value),r=K(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Z(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ne(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ze(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ne(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Zt,$t=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Zt=Zt||document.createElement("div"),Zt.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Zt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function xt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var zt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ll=["Webkit","ms","Moz","O"];Object.keys(zt).forEach(function(e){ll.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),zt[t]=zt[e]})});function Qr(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||zt.hasOwnProperty(e)&&zt[e]?(""+t).trim():t+"px"}function ss(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Qr(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Tu=p({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function al(e,t){if(t){if(Tu[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(u(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(u(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(u(61))}if(t.style!=null&&typeof t.style!="object")throw Error(u(62))}}function sl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ol=null;function cl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ul=null,On=null,In=null;function os(e){if(e=zr(e)){if(typeof ul!="function")throw Error(u(280));var t=e.stateNode;t&&(t=hi(t),ul(e.stateNode,e.type,t))}}function cs(e){On?In?In.push(e):In=[e]:On=e}function us(){if(On){var e=On,t=In;if(In=On=null,os(e),t)for(e=0;e<t.length;e++)os(t[e])}}function ds(e,t){return e(t)}function ps(){}var dl=!1;function fs(e,t,n){if(dl)return e(t,n);dl=!0;try{return ds(e,t,n)}finally{dl=!1,(On!==null||In!==null)&&(ps(),us())}}function sr(e,t){var n=e.stateNode;if(n===null)return null;var r=hi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var pl=!1;if(N)try{var or={};Object.defineProperty(or,"passive",{get:function(){pl=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{pl=!1}function Eu(e,t,n,r,l,a,s,c,d){var w=Array.prototype.slice.call(arguments,3);try{t.apply(n,w)}catch(T){this.onError(T)}}var cr=!1,Gr=null,qr=!1,fl=null,Pu={onError:function(e){cr=!0,Gr=e}};function Du(e,t,n,r,l,a,s,c,d){cr=!1,Gr=null,Eu.apply(Pu,arguments)}function Lu(e,t,n,r,l,a,s,c,d){if(Du.apply(this,arguments),cr){if(cr){var w=Gr;cr=!1,Gr=null}else throw Error(u(198));qr||(qr=!0,fl=w)}}function jn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ms(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function hs(e){if(jn(e)!==e)throw Error(u(188))}function _u(e){var t=e.alternate;if(!t){if(t=jn(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var a=l.alternate;if(a===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===n)return hs(l),e;if(a===r)return hs(l),t;a=a.sibling}throw Error(u(188))}if(n.return!==r.return)n=l,r=a;else{for(var s=!1,c=l.child;c;){if(c===n){s=!0,n=l,r=a;break}if(c===r){s=!0,r=l,n=a;break}c=c.sibling}if(!s){for(c=a.child;c;){if(c===n){s=!0,n=a,r=l;break}if(c===r){s=!0,r=a,n=l;break}c=c.sibling}if(!s)throw Error(u(189))}}if(n.alternate!==r)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function gs(e){return e=_u(e),e!==null?xs(e):null}function xs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=xs(e);if(t!==null)return t;e=e.sibling}return null}var ys=h.unstable_scheduleCallback,vs=h.unstable_cancelCallback,Ru=h.unstable_shouldYield,Ou=h.unstable_requestPaint,Fe=h.unstable_now,Iu=h.unstable_getCurrentPriorityLevel,ml=h.unstable_ImmediatePriority,ks=h.unstable_UserBlockingPriority,Kr=h.unstable_NormalPriority,Au=h.unstable_LowPriority,ws=h.unstable_IdlePriority,Yr=null,Ft=null;function Fu(e){if(Ft&&typeof Ft.onCommitFiberRoot=="function")try{Ft.onCommitFiberRoot(Yr,e,void 0,(e.current.flags&128)===128)}catch{}}var Tt=Math.clz32?Math.clz32:Bu,Wu=Math.log,Hu=Math.LN2;function Bu(e){return e>>>=0,e===0?32:31-(Wu(e)/Hu|0)|0}var Jr=64,Xr=4194304;function ur(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Zr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,a=e.pingedLanes,s=n&268435455;if(s!==0){var c=s&~l;c!==0?r=ur(c):(a&=s,a!==0&&(r=ur(a)))}else s=n&~l,s!==0?r=ur(s):a!==0&&(r=ur(a));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,a=t&-t,l>=a||l===16&&(a&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Tt(t),l=1<<n,r|=e[n],t&=~l;return r}function Uu(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $u(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-Tt(a),c=1<<s,d=l[s];d===-1?((c&n)===0||(c&r)!==0)&&(l[s]=Uu(c,t)):d<=t&&(e.expiredLanes|=c),a&=~c}}function hl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function js(){var e=Jr;return Jr<<=1,(Jr&4194240)===0&&(Jr=64),e}function gl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function dr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Tt(t),e[t]=n}function Vu(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Tt(n),a=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~a}}function xl(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Tt(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var Ce=0;function bs(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Ss,yl,Ns,Cs,Ms,vl=!1,ei=[],en=null,tn=null,nn=null,pr=new Map,fr=new Map,rn=[],Qu="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zs(e,t){switch(e){case"focusin":case"focusout":en=null;break;case"dragenter":case"dragleave":tn=null;break;case"mouseover":case"mouseout":nn=null;break;case"pointerover":case"pointerout":pr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":fr.delete(t.pointerId)}}function mr(e,t,n,r,l,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[l]},t!==null&&(t=zr(t),t!==null&&yl(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Gu(e,t,n,r,l){switch(t){case"focusin":return en=mr(en,e,t,n,r,l),!0;case"dragenter":return tn=mr(tn,e,t,n,r,l),!0;case"mouseover":return nn=mr(nn,e,t,n,r,l),!0;case"pointerover":var a=l.pointerId;return pr.set(a,mr(pr.get(a)||null,e,t,n,r,l)),!0;case"gotpointercapture":return a=l.pointerId,fr.set(a,mr(fr.get(a)||null,e,t,n,r,l)),!0}return!1}function Ts(e){var t=bn(e.target);if(t!==null){var n=jn(t);if(n!==null){if(t=n.tag,t===13){if(t=ms(n),t!==null){e.blockedOn=t,Ms(e.priority,function(){Ns(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ti(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=wl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ol=r,n.target.dispatchEvent(r),ol=null}else return t=zr(n),t!==null&&yl(t),e.blockedOn=n,!1;t.shift()}return!0}function Es(e,t,n){ti(e)&&n.delete(t)}function qu(){vl=!1,en!==null&&ti(en)&&(en=null),tn!==null&&ti(tn)&&(tn=null),nn!==null&&ti(nn)&&(nn=null),pr.forEach(Es),fr.forEach(Es)}function hr(e,t){e.blockedOn===t&&(e.blockedOn=null,vl||(vl=!0,h.unstable_scheduleCallback(h.unstable_NormalPriority,qu)))}function gr(e){function t(l){return hr(l,e)}if(0<ei.length){hr(ei[0],e);for(var n=1;n<ei.length;n++){var r=ei[n];r.blockedOn===e&&(r.blockedOn=null)}}for(en!==null&&hr(en,e),tn!==null&&hr(tn,e),nn!==null&&hr(nn,e),pr.forEach(t),fr.forEach(t),n=0;n<rn.length;n++)r=rn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<rn.length&&(n=rn[0],n.blockedOn===null);)Ts(n),n.blockedOn===null&&rn.shift()}var An=ge.ReactCurrentBatchConfig,ni=!0;function Ku(e,t,n,r){var l=Ce,a=An.transition;An.transition=null;try{Ce=1,kl(e,t,n,r)}finally{Ce=l,An.transition=a}}function Yu(e,t,n,r){var l=Ce,a=An.transition;An.transition=null;try{Ce=4,kl(e,t,n,r)}finally{Ce=l,An.transition=a}}function kl(e,t,n,r){if(ni){var l=wl(e,t,n,r);if(l===null)Al(e,t,r,ri,n),zs(e,r);else if(Gu(l,e,t,n,r))r.stopPropagation();else if(zs(e,r),t&4&&-1<Qu.indexOf(e)){for(;l!==null;){var a=zr(l);if(a!==null&&Ss(a),a=wl(e,t,n,r),a===null&&Al(e,t,r,ri,n),a===l)break;l=a}l!==null&&r.stopPropagation()}else Al(e,t,r,null,n)}}var ri=null;function wl(e,t,n,r){if(ri=null,e=cl(r),e=bn(e),e!==null)if(t=jn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ms(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ri=e,null}function Ps(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Iu()){case ml:return 1;case ks:return 4;case Kr:case Au:return 16;case ws:return 536870912;default:return 16}default:return 16}}var ln=null,jl=null,ii=null;function Ds(){if(ii)return ii;var e,t=jl,n=t.length,r,l="value"in ln?ln.value:ln.textContent,a=l.length;for(e=0;e<n&&t[e]===l[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===l[a-r];r++);return ii=l.slice(e,1<r?1-r:void 0)}function li(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ai(){return!0}function Ls(){return!1}function yt(e){function t(n,r,l,a,s){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(a):a[c]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?ai:Ls,this.isPropagationStopped=Ls,this}return p(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ai)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ai)},persist:function(){},isPersistent:ai}),t}var Fn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bl=yt(Fn),xr=p({},Fn,{view:0,detail:0}),Ju=yt(xr),Sl,Nl,yr,si=p({},xr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ml,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==yr&&(yr&&e.type==="mousemove"?(Sl=e.screenX-yr.screenX,Nl=e.screenY-yr.screenY):Nl=Sl=0,yr=e),Sl)},movementY:function(e){return"movementY"in e?e.movementY:Nl}}),_s=yt(si),Xu=p({},si,{dataTransfer:0}),Zu=yt(Xu),ed=p({},xr,{relatedTarget:0}),Cl=yt(ed),td=p({},Fn,{animationName:0,elapsedTime:0,pseudoElement:0}),nd=yt(td),rd=p({},Fn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),id=yt(rd),ld=p({},Fn,{data:0}),Rs=yt(ld),ad={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},od={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=od[e])?!!t[e]:!1}function Ml(){return cd}var ud=p({},xr,{key:function(e){if(e.key){var t=ad[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=li(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ml,charCode:function(e){return e.type==="keypress"?li(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?li(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),dd=yt(ud),pd=p({},si,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Os=yt(pd),fd=p({},xr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ml}),md=yt(fd),hd=p({},Fn,{propertyName:0,elapsedTime:0,pseudoElement:0}),gd=yt(hd),xd=p({},si,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yd=yt(xd),vd=[9,13,27,32],zl=N&&"CompositionEvent"in window,vr=null;N&&"documentMode"in document&&(vr=document.documentMode);var kd=N&&"TextEvent"in window&&!vr,Is=N&&(!zl||vr&&8<vr&&11>=vr),As=" ",Fs=!1;function Ws(e,t){switch(e){case"keyup":return vd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Wn=!1;function wd(e,t){switch(e){case"compositionend":return Hs(t);case"keypress":return t.which!==32?null:(Fs=!0,As);case"textInput":return e=t.data,e===As&&Fs?null:e;default:return null}}function jd(e,t){if(Wn)return e==="compositionend"||!zl&&Ws(e,t)?(e=Ds(),ii=jl=ln=null,Wn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Is&&t.locale!=="ko"?null:t.data;default:return null}}var bd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bd[e.type]:t==="textarea"}function Us(e,t,n,r){cs(r),t=pi(t,"onChange"),0<t.length&&(n=new bl("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var kr=null,wr=null;function Sd(e){so(e,0)}function oi(e){var t=Vn(e);if(Me(t))return e}function Nd(e,t){if(e==="change")return t}var $s=!1;if(N){var Tl;if(N){var El="oninput"in document;if(!El){var Vs=document.createElement("div");Vs.setAttribute("oninput","return;"),El=typeof Vs.oninput=="function"}Tl=El}else Tl=!1;$s=Tl&&(!document.documentMode||9<document.documentMode)}function Qs(){kr&&(kr.detachEvent("onpropertychange",Gs),wr=kr=null)}function Gs(e){if(e.propertyName==="value"&&oi(wr)){var t=[];Us(t,wr,e,cl(e)),fs(Sd,t)}}function Cd(e,t,n){e==="focusin"?(Qs(),kr=t,wr=n,kr.attachEvent("onpropertychange",Gs)):e==="focusout"&&Qs()}function Md(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return oi(wr)}function zd(e,t){if(e==="click")return oi(t)}function Td(e,t){if(e==="input"||e==="change")return oi(t)}function Ed(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Et=typeof Object.is=="function"?Object.is:Ed;function jr(e,t){if(Et(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!C.call(t,l)||!Et(e[l],t[l]))return!1}return!0}function qs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ks(e,t){var n=qs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=qs(n)}}function Ys(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ys(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Js(){for(var e=window,t=Le();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Le(e.document)}return t}function Pl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Pd(e){var t=Js(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ys(n.ownerDocument.documentElement,n)){if(r!==null&&Pl(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,a=Math.min(r.start,l);r=r.end===void 0?a:Math.min(r.end,l),!e.extend&&a>r&&(l=r,r=a,a=l),l=Ks(n,a);var s=Ks(n,r);l&&s&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Dd=N&&"documentMode"in document&&11>=document.documentMode,Hn=null,Dl=null,br=null,Ll=!1;function Xs(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ll||Hn==null||Hn!==Le(r)||(r=Hn,"selectionStart"in r&&Pl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),br&&jr(br,r)||(br=r,r=pi(Dl,"onSelect"),0<r.length&&(t=new bl("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Hn)))}function ci(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Bn={animationend:ci("Animation","AnimationEnd"),animationiteration:ci("Animation","AnimationIteration"),animationstart:ci("Animation","AnimationStart"),transitionend:ci("Transition","TransitionEnd")},_l={},Zs={};N&&(Zs=document.createElement("div").style,"AnimationEvent"in window||(delete Bn.animationend.animation,delete Bn.animationiteration.animation,delete Bn.animationstart.animation),"TransitionEvent"in window||delete Bn.transitionend.transition);function ui(e){if(_l[e])return _l[e];if(!Bn[e])return e;var t=Bn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Zs)return _l[e]=t[n];return e}var eo=ui("animationend"),to=ui("animationiteration"),no=ui("animationstart"),ro=ui("transitionend"),io=new Map,lo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function an(e,t){io.set(e,t),j(t,[e])}for(var Rl=0;Rl<lo.length;Rl++){var Ol=lo[Rl],Ld=Ol.toLowerCase(),_d=Ol[0].toUpperCase()+Ol.slice(1);an(Ld,"on"+_d)}an(eo,"onAnimationEnd"),an(to,"onAnimationIteration"),an(no,"onAnimationStart"),an("dblclick","onDoubleClick"),an("focusin","onFocus"),an("focusout","onBlur"),an(ro,"onTransitionEnd"),k("onMouseEnter",["mouseout","mouseover"]),k("onMouseLeave",["mouseout","mouseover"]),k("onPointerEnter",["pointerout","pointerover"]),k("onPointerLeave",["pointerout","pointerover"]),j("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),j("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),j("onBeforeInput",["compositionend","keypress","textInput","paste"]),j("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),j("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),j("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rd=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sr));function ao(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Lu(r,t,void 0,e),e.currentTarget=null}function so(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var s=r.length-1;0<=s;s--){var c=r[s],d=c.instance,w=c.currentTarget;if(c=c.listener,d!==a&&l.isPropagationStopped())break e;ao(l,c,w),a=d}else for(s=0;s<r.length;s++){if(c=r[s],d=c.instance,w=c.currentTarget,c=c.listener,d!==a&&l.isPropagationStopped())break e;ao(l,c,w),a=d}}}if(qr)throw e=fl,qr=!1,fl=null,e}function Pe(e,t){var n=t[$l];n===void 0&&(n=t[$l]=new Set);var r=e+"__bubble";n.has(r)||(oo(t,e,2,!1),n.add(r))}function Il(e,t,n){var r=0;t&&(r|=4),oo(n,e,r,t)}var di="_reactListening"+Math.random().toString(36).slice(2);function Nr(e){if(!e[di]){e[di]=!0,S.forEach(function(n){n!=="selectionchange"&&(Rd.has(n)||Il(n,!1,e),Il(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[di]||(t[di]=!0,Il("selectionchange",!1,t))}}function oo(e,t,n,r){switch(Ps(t)){case 1:var l=Ku;break;case 4:l=Yu;break;default:l=kl}n=l.bind(null,t,n,e),l=void 0,!pl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Al(e,t,n,r,l){var a=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===l||c.nodeType===8&&c.parentNode===l)break;if(s===4)for(s=r.return;s!==null;){var d=s.tag;if((d===3||d===4)&&(d=s.stateNode.containerInfo,d===l||d.nodeType===8&&d.parentNode===l))return;s=s.return}for(;c!==null;){if(s=bn(c),s===null)return;if(d=s.tag,d===5||d===6){r=a=s;continue e}c=c.parentNode}}r=r.return}fs(function(){var w=a,T=cl(n),E=[];e:{var z=io.get(e);if(z!==void 0){var q=bl,ee=e;switch(e){case"keypress":if(li(n)===0)break e;case"keydown":case"keyup":q=dd;break;case"focusin":ee="focus",q=Cl;break;case"focusout":ee="blur",q=Cl;break;case"beforeblur":case"afterblur":q=Cl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=_s;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=Zu;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=md;break;case eo:case to:case no:q=nd;break;case ro:q=gd;break;case"scroll":q=Ju;break;case"wheel":q=yd;break;case"copy":case"cut":case"paste":q=id;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=Os}var te=(t&4)!==0,We=!te&&e==="scroll",g=te?z!==null?z+"Capture":null:z;te=[];for(var m=w,y;m!==null;){y=m;var R=y.stateNode;if(y.tag===5&&R!==null&&(y=R,g!==null&&(R=sr(m,g),R!=null&&te.push(Cr(m,R,y)))),We)break;m=m.return}0<te.length&&(z=new q(z,ee,null,n,T),E.push({event:z,listeners:te}))}}if((t&7)===0){e:{if(z=e==="mouseover"||e==="pointerover",q=e==="mouseout"||e==="pointerout",z&&n!==ol&&(ee=n.relatedTarget||n.fromElement)&&(bn(ee)||ee[Vt]))break e;if((q||z)&&(z=T.window===T?T:(z=T.ownerDocument)?z.defaultView||z.parentWindow:window,q?(ee=n.relatedTarget||n.toElement,q=w,ee=ee?bn(ee):null,ee!==null&&(We=jn(ee),ee!==We||ee.tag!==5&&ee.tag!==6)&&(ee=null)):(q=null,ee=w),q!==ee)){if(te=_s,R="onMouseLeave",g="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(te=Os,R="onPointerLeave",g="onPointerEnter",m="pointer"),We=q==null?z:Vn(q),y=ee==null?z:Vn(ee),z=new te(R,m+"leave",q,n,T),z.target=We,z.relatedTarget=y,R=null,bn(T)===w&&(te=new te(g,m+"enter",ee,n,T),te.target=y,te.relatedTarget=We,R=te),We=R,q&&ee)t:{for(te=q,g=ee,m=0,y=te;y;y=Un(y))m++;for(y=0,R=g;R;R=Un(R))y++;for(;0<m-y;)te=Un(te),m--;for(;0<y-m;)g=Un(g),y--;for(;m--;){if(te===g||g!==null&&te===g.alternate)break t;te=Un(te),g=Un(g)}te=null}else te=null;q!==null&&co(E,z,q,te,!1),ee!==null&&We!==null&&co(E,We,ee,te,!0)}}e:{if(z=w?Vn(w):window,q=z.nodeName&&z.nodeName.toLowerCase(),q==="select"||q==="input"&&z.type==="file")var ne=Nd;else if(Bs(z))if($s)ne=Td;else{ne=Md;var se=Cd}else(q=z.nodeName)&&q.toLowerCase()==="input"&&(z.type==="checkbox"||z.type==="radio")&&(ne=zd);if(ne&&(ne=ne(e,w))){Us(E,ne,n,T);break e}se&&se(e,z,w),e==="focusout"&&(se=z._wrapperState)&&se.controlled&&z.type==="number"&&gt(z,"number",z.value)}switch(se=w?Vn(w):window,e){case"focusin":(Bs(se)||se.contentEditable==="true")&&(Hn=se,Dl=w,br=null);break;case"focusout":br=Dl=Hn=null;break;case"mousedown":Ll=!0;break;case"contextmenu":case"mouseup":case"dragend":Ll=!1,Xs(E,n,T);break;case"selectionchange":if(Dd)break;case"keydown":case"keyup":Xs(E,n,T)}var oe;if(zl)e:{switch(e){case"compositionstart":var ce="onCompositionStart";break e;case"compositionend":ce="onCompositionEnd";break e;case"compositionupdate":ce="onCompositionUpdate";break e}ce=void 0}else Wn?Ws(e,n)&&(ce="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ce="onCompositionStart");ce&&(Is&&n.locale!=="ko"&&(Wn||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&Wn&&(oe=Ds()):(ln=T,jl="value"in ln?ln.value:ln.textContent,Wn=!0)),se=pi(w,ce),0<se.length&&(ce=new Rs(ce,e,null,n,T),E.push({event:ce,listeners:se}),oe?ce.data=oe:(oe=Hs(n),oe!==null&&(ce.data=oe)))),(oe=kd?wd(e,n):jd(e,n))&&(w=pi(w,"onBeforeInput"),0<w.length&&(T=new Rs("onBeforeInput","beforeinput",null,n,T),E.push({event:T,listeners:w}),T.data=oe))}so(E,t)})}function Cr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function pi(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,a=l.stateNode;l.tag===5&&a!==null&&(l=a,a=sr(e,n),a!=null&&r.unshift(Cr(e,a,l)),a=sr(e,t),a!=null&&r.push(Cr(e,a,l))),e=e.return}return r}function Un(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function co(e,t,n,r,l){for(var a=t._reactName,s=[];n!==null&&n!==r;){var c=n,d=c.alternate,w=c.stateNode;if(d!==null&&d===r)break;c.tag===5&&w!==null&&(c=w,l?(d=sr(n,a),d!=null&&s.unshift(Cr(n,d,c))):l||(d=sr(n,a),d!=null&&s.push(Cr(n,d,c)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var Od=/\r\n?/g,Id=/\u0000|\uFFFD/g;function uo(e){return(typeof e=="string"?e:""+e).replace(Od,`
`).replace(Id,"")}function fi(e,t,n){if(t=uo(t),uo(e)!==t&&n)throw Error(u(425))}function mi(){}var Fl=null,Wl=null;function Hl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Bl=typeof setTimeout=="function"?setTimeout:void 0,Ad=typeof clearTimeout=="function"?clearTimeout:void 0,po=typeof Promise=="function"?Promise:void 0,Fd=typeof queueMicrotask=="function"?queueMicrotask:typeof po<"u"?function(e){return po.resolve(null).then(e).catch(Wd)}:Bl;function Wd(e){setTimeout(function(){throw e})}function Ul(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),gr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);gr(t)}function sn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function fo(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var $n=Math.random().toString(36).slice(2),Wt="__reactFiber$"+$n,Mr="__reactProps$"+$n,Vt="__reactContainer$"+$n,$l="__reactEvents$"+$n,Hd="__reactListeners$"+$n,Bd="__reactHandles$"+$n;function bn(e){var t=e[Wt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Vt]||n[Wt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fo(e);e!==null;){if(n=e[Wt])return n;e=fo(e)}return t}e=n,n=e.parentNode}return null}function zr(e){return e=e[Wt]||e[Vt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Vn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(u(33))}function hi(e){return e[Mr]||null}var Vl=[],Qn=-1;function on(e){return{current:e}}function De(e){0>Qn||(e.current=Vl[Qn],Vl[Qn]=null,Qn--)}function Ee(e,t){Qn++,Vl[Qn]=e.current,e.current=t}var cn={},nt=on(cn),ct=on(!1),Sn=cn;function Gn(e,t){var n=e.type.contextTypes;if(!n)return cn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},a;for(a in n)l[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function ut(e){return e=e.childContextTypes,e!=null}function gi(){De(ct),De(nt)}function mo(e,t,n){if(nt.current!==cn)throw Error(u(168));Ee(nt,t),Ee(ct,n)}function ho(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(u(108,U(e)||"Unknown",l));return p({},n,r)}function xi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||cn,Sn=nt.current,Ee(nt,e),Ee(ct,ct.current),!0}function go(e,t,n){var r=e.stateNode;if(!r)throw Error(u(169));n?(e=ho(e,t,Sn),r.__reactInternalMemoizedMergedChildContext=e,De(ct),De(nt),Ee(nt,e)):De(ct),Ee(ct,n)}var Qt=null,yi=!1,Ql=!1;function xo(e){Qt===null?Qt=[e]:Qt.push(e)}function Ud(e){yi=!0,xo(e)}function un(){if(!Ql&&Qt!==null){Ql=!0;var e=0,t=Ce;try{var n=Qt;for(Ce=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Qt=null,yi=!1}catch(l){throw Qt!==null&&(Qt=Qt.slice(e+1)),ys(ml,un),l}finally{Ce=t,Ql=!1}}return null}var qn=[],Kn=0,vi=null,ki=0,jt=[],bt=0,Nn=null,Gt=1,qt="";function Cn(e,t){qn[Kn++]=ki,qn[Kn++]=vi,vi=e,ki=t}function yo(e,t,n){jt[bt++]=Gt,jt[bt++]=qt,jt[bt++]=Nn,Nn=e;var r=Gt;e=qt;var l=32-Tt(r)-1;r&=~(1<<l),n+=1;var a=32-Tt(t)+l;if(30<a){var s=l-l%5;a=(r&(1<<s)-1).toString(32),r>>=s,l-=s,Gt=1<<32-Tt(t)+l|n<<l|r,qt=a+e}else Gt=1<<a|n<<l|r,qt=e}function Gl(e){e.return!==null&&(Cn(e,1),yo(e,1,0))}function ql(e){for(;e===vi;)vi=qn[--Kn],qn[Kn]=null,ki=qn[--Kn],qn[Kn]=null;for(;e===Nn;)Nn=jt[--bt],jt[bt]=null,qt=jt[--bt],jt[bt]=null,Gt=jt[--bt],jt[bt]=null}var vt=null,kt=null,_e=!1,Pt=null;function vo(e,t){var n=Mt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ko(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,vt=e,kt=sn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,vt=e,kt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Nn!==null?{id:Gt,overflow:qt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Mt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,vt=e,kt=null,!0):!1;default:return!1}}function Kl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Yl(e){if(_e){var t=kt;if(t){var n=t;if(!ko(e,t)){if(Kl(e))throw Error(u(418));t=sn(n.nextSibling);var r=vt;t&&ko(e,t)?vo(r,n):(e.flags=e.flags&-4097|2,_e=!1,vt=e)}}else{if(Kl(e))throw Error(u(418));e.flags=e.flags&-4097|2,_e=!1,vt=e}}}function wo(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;vt=e}function wi(e){if(e!==vt)return!1;if(!_e)return wo(e),_e=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Hl(e.type,e.memoizedProps)),t&&(t=kt)){if(Kl(e))throw jo(),Error(u(418));for(;t;)vo(e,t),t=sn(t.nextSibling)}if(wo(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){kt=sn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}kt=null}}else kt=vt?sn(e.stateNode.nextSibling):null;return!0}function jo(){for(var e=kt;e;)e=sn(e.nextSibling)}function Yn(){kt=vt=null,_e=!1}function Jl(e){Pt===null?Pt=[e]:Pt.push(e)}var $d=ge.ReactCurrentBatchConfig;function Tr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(u(309));var r=n.stateNode}if(!r)throw Error(u(147,e));var l=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var c=l.refs;s===null?delete c[a]:c[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(u(284));if(!n._owner)throw Error(u(290,e))}return e}function ji(e,t){throw e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function bo(e){var t=e._init;return t(e._payload)}function So(e){function t(g,m){if(e){var y=g.deletions;y===null?(g.deletions=[m],g.flags|=16):y.push(m)}}function n(g,m){if(!e)return null;for(;m!==null;)t(g,m),m=m.sibling;return null}function r(g,m){for(g=new Map;m!==null;)m.key!==null?g.set(m.key,m):g.set(m.index,m),m=m.sibling;return g}function l(g,m){return g=yn(g,m),g.index=0,g.sibling=null,g}function a(g,m,y){return g.index=y,e?(y=g.alternate,y!==null?(y=y.index,y<m?(g.flags|=2,m):y):(g.flags|=2,m)):(g.flags|=1048576,m)}function s(g){return e&&g.alternate===null&&(g.flags|=2),g}function c(g,m,y,R){return m===null||m.tag!==6?(m=Ba(y,g.mode,R),m.return=g,m):(m=l(m,y),m.return=g,m)}function d(g,m,y,R){var ne=y.type;return ne===H?T(g,m,y.props.children,R,y.key):m!==null&&(m.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===xe&&bo(ne)===m.type)?(R=l(m,y.props),R.ref=Tr(g,m,y),R.return=g,R):(R=Qi(y.type,y.key,y.props,null,g.mode,R),R.ref=Tr(g,m,y),R.return=g,R)}function w(g,m,y,R){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Ua(y,g.mode,R),m.return=g,m):(m=l(m,y.children||[]),m.return=g,m)}function T(g,m,y,R,ne){return m===null||m.tag!==7?(m=_n(y,g.mode,R,ne),m.return=g,m):(m=l(m,y),m.return=g,m)}function E(g,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Ba(""+m,g.mode,y),m.return=g,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ke:return y=Qi(m.type,m.key,m.props,null,g.mode,y),y.ref=Tr(g,null,m),y.return=g,y;case ie:return m=Ua(m,g.mode,y),m.return=g,m;case xe:var R=m._init;return E(g,R(m._payload),y)}if(qe(m)||le(m))return m=_n(m,g.mode,y,null),m.return=g,m;ji(g,m)}return null}function z(g,m,y,R){var ne=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return ne!==null?null:c(g,m,""+y,R);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ke:return y.key===ne?d(g,m,y,R):null;case ie:return y.key===ne?w(g,m,y,R):null;case xe:return ne=y._init,z(g,m,ne(y._payload),R)}if(qe(y)||le(y))return ne!==null?null:T(g,m,y,R,null);ji(g,y)}return null}function q(g,m,y,R,ne){if(typeof R=="string"&&R!==""||typeof R=="number")return g=g.get(y)||null,c(m,g,""+R,ne);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case ke:return g=g.get(R.key===null?y:R.key)||null,d(m,g,R,ne);case ie:return g=g.get(R.key===null?y:R.key)||null,w(m,g,R,ne);case xe:var se=R._init;return q(g,m,y,se(R._payload),ne)}if(qe(R)||le(R))return g=g.get(y)||null,T(m,g,R,ne,null);ji(m,R)}return null}function ee(g,m,y,R){for(var ne=null,se=null,oe=m,ce=m=0,Je=null;oe!==null&&ce<y.length;ce++){oe.index>ce?(Je=oe,oe=null):Je=oe.sibling;var je=z(g,oe,y[ce],R);if(je===null){oe===null&&(oe=Je);break}e&&oe&&je.alternate===null&&t(g,oe),m=a(je,m,ce),se===null?ne=je:se.sibling=je,se=je,oe=Je}if(ce===y.length)return n(g,oe),_e&&Cn(g,ce),ne;if(oe===null){for(;ce<y.length;ce++)oe=E(g,y[ce],R),oe!==null&&(m=a(oe,m,ce),se===null?ne=oe:se.sibling=oe,se=oe);return _e&&Cn(g,ce),ne}for(oe=r(g,oe);ce<y.length;ce++)Je=q(oe,g,ce,y[ce],R),Je!==null&&(e&&Je.alternate!==null&&oe.delete(Je.key===null?ce:Je.key),m=a(Je,m,ce),se===null?ne=Je:se.sibling=Je,se=Je);return e&&oe.forEach(function(vn){return t(g,vn)}),_e&&Cn(g,ce),ne}function te(g,m,y,R){var ne=le(y);if(typeof ne!="function")throw Error(u(150));if(y=ne.call(y),y==null)throw Error(u(151));for(var se=ne=null,oe=m,ce=m=0,Je=null,je=y.next();oe!==null&&!je.done;ce++,je=y.next()){oe.index>ce?(Je=oe,oe=null):Je=oe.sibling;var vn=z(g,oe,je.value,R);if(vn===null){oe===null&&(oe=Je);break}e&&oe&&vn.alternate===null&&t(g,oe),m=a(vn,m,ce),se===null?ne=vn:se.sibling=vn,se=vn,oe=Je}if(je.done)return n(g,oe),_e&&Cn(g,ce),ne;if(oe===null){for(;!je.done;ce++,je=y.next())je=E(g,je.value,R),je!==null&&(m=a(je,m,ce),se===null?ne=je:se.sibling=je,se=je);return _e&&Cn(g,ce),ne}for(oe=r(g,oe);!je.done;ce++,je=y.next())je=q(oe,g,ce,je.value,R),je!==null&&(e&&je.alternate!==null&&oe.delete(je.key===null?ce:je.key),m=a(je,m,ce),se===null?ne=je:se.sibling=je,se=je);return e&&oe.forEach(function(bp){return t(g,bp)}),_e&&Cn(g,ce),ne}function We(g,m,y,R){if(typeof y=="object"&&y!==null&&y.type===H&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case ke:e:{for(var ne=y.key,se=m;se!==null;){if(se.key===ne){if(ne=y.type,ne===H){if(se.tag===7){n(g,se.sibling),m=l(se,y.props.children),m.return=g,g=m;break e}}else if(se.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===xe&&bo(ne)===se.type){n(g,se.sibling),m=l(se,y.props),m.ref=Tr(g,se,y),m.return=g,g=m;break e}n(g,se);break}else t(g,se);se=se.sibling}y.type===H?(m=_n(y.props.children,g.mode,R,y.key),m.return=g,g=m):(R=Qi(y.type,y.key,y.props,null,g.mode,R),R.ref=Tr(g,m,y),R.return=g,g=R)}return s(g);case ie:e:{for(se=y.key;m!==null;){if(m.key===se)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(g,m.sibling),m=l(m,y.children||[]),m.return=g,g=m;break e}else{n(g,m);break}else t(g,m);m=m.sibling}m=Ua(y,g.mode,R),m.return=g,g=m}return s(g);case xe:return se=y._init,We(g,m,se(y._payload),R)}if(qe(y))return ee(g,m,y,R);if(le(y))return te(g,m,y,R);ji(g,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(n(g,m.sibling),m=l(m,y),m.return=g,g=m):(n(g,m),m=Ba(y,g.mode,R),m.return=g,g=m),s(g)):n(g,m)}return We}var Jn=So(!0),No=So(!1),bi=on(null),Si=null,Xn=null,Xl=null;function Zl(){Xl=Xn=Si=null}function ea(e){var t=bi.current;De(bi),e._currentValue=t}function ta(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Zn(e,t){Si=e,Xl=Xn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(dt=!0),e.firstContext=null)}function St(e){var t=e._currentValue;if(Xl!==e)if(e={context:e,memoizedValue:t,next:null},Xn===null){if(Si===null)throw Error(u(308));Xn=e,Si.dependencies={lanes:0,firstContext:e}}else Xn=Xn.next=e;return t}var Mn=null;function na(e){Mn===null?Mn=[e]:Mn.push(e)}function Co(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,na(t)):(n.next=l.next,l.next=n),t.interleaved=n,Kt(e,r)}function Kt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var dn=!1;function ra(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Mo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Yt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function pn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(ve&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Kt(e,n)}return l=r.interleaved,l===null?(t.next=t,na(r)):(t.next=l.next,l.next=t),r.interleaved=t,Kt(e,n)}function Ni(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xl(e,n)}}function zo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?l=a=s:a=a.next=s,n=n.next}while(n!==null);a===null?l=a=t:a=a.next=t}else l=a=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ci(e,t,n,r){var l=e.updateQueue;dn=!1;var a=l.firstBaseUpdate,s=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var d=c,w=d.next;d.next=null,s===null?a=w:s.next=w,s=d;var T=e.alternate;T!==null&&(T=T.updateQueue,c=T.lastBaseUpdate,c!==s&&(c===null?T.firstBaseUpdate=w:c.next=w,T.lastBaseUpdate=d))}if(a!==null){var E=l.baseState;s=0,T=w=d=null,c=a;do{var z=c.lane,q=c.eventTime;if((r&z)===z){T!==null&&(T=T.next={eventTime:q,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});e:{var ee=e,te=c;switch(z=t,q=n,te.tag){case 1:if(ee=te.payload,typeof ee=="function"){E=ee.call(q,E,z);break e}E=ee;break e;case 3:ee.flags=ee.flags&-65537|128;case 0:if(ee=te.payload,z=typeof ee=="function"?ee.call(q,E,z):ee,z==null)break e;E=p({},E,z);break e;case 2:dn=!0}}c.callback!==null&&c.lane!==0&&(e.flags|=64,z=l.effects,z===null?l.effects=[c]:z.push(c))}else q={eventTime:q,lane:z,tag:c.tag,payload:c.payload,callback:c.callback,next:null},T===null?(w=T=q,d=E):T=T.next=q,s|=z;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;z=c,c=z.next,z.next=null,l.lastBaseUpdate=z,l.shared.pending=null}}while(!0);if(T===null&&(d=E),l.baseState=d,l.firstBaseUpdate=w,l.lastBaseUpdate=T,t=l.shared.interleaved,t!==null){l=t;do s|=l.lane,l=l.next;while(l!==t)}else a===null&&(l.shared.lanes=0);En|=s,e.lanes=s,e.memoizedState=E}}function To(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(u(191,l));l.call(r)}}}var Er={},Ht=on(Er),Pr=on(Er),Dr=on(Er);function zn(e){if(e===Er)throw Error(u(174));return e}function ia(e,t){switch(Ee(Dr,t),Ee(Pr,e),Ee(Ht,Er),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ze(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ze(t,e)}De(Ht),Ee(Ht,t)}function er(){De(Ht),De(Pr),De(Dr)}function Eo(e){zn(Dr.current);var t=zn(Ht.current),n=ze(t,e.type);t!==n&&(Ee(Pr,e),Ee(Ht,n))}function la(e){Pr.current===e&&(De(Ht),De(Pr))}var Oe=on(0);function Mi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var aa=[];function sa(){for(var e=0;e<aa.length;e++)aa[e]._workInProgressVersionPrimary=null;aa.length=0}var zi=ge.ReactCurrentDispatcher,oa=ge.ReactCurrentBatchConfig,Tn=0,Ie=null,Qe=null,Ke=null,Ti=!1,Lr=!1,_r=0,Vd=0;function rt(){throw Error(u(321))}function ca(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Et(e[n],t[n]))return!1;return!0}function ua(e,t,n,r,l,a){if(Tn=a,Ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,zi.current=e===null||e.memoizedState===null?Kd:Yd,e=n(r,l),Lr){a=0;do{if(Lr=!1,_r=0,25<=a)throw Error(u(301));a+=1,Ke=Qe=null,t.updateQueue=null,zi.current=Jd,e=n(r,l)}while(Lr)}if(zi.current=Di,t=Qe!==null&&Qe.next!==null,Tn=0,Ke=Qe=Ie=null,Ti=!1,t)throw Error(u(300));return e}function da(){var e=_r!==0;return _r=0,e}function Bt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ke===null?Ie.memoizedState=Ke=e:Ke=Ke.next=e,Ke}function Nt(){if(Qe===null){var e=Ie.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var t=Ke===null?Ie.memoizedState:Ke.next;if(t!==null)Ke=t,Qe=e;else{if(e===null)throw Error(u(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},Ke===null?Ie.memoizedState=Ke=e:Ke=Ke.next=e}return Ke}function Rr(e,t){return typeof t=="function"?t(e):t}function pa(e){var t=Nt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=Qe,l=r.baseQueue,a=n.pending;if(a!==null){if(l!==null){var s=l.next;l.next=a.next,a.next=s}r.baseQueue=l=a,n.pending=null}if(l!==null){a=l.next,r=r.baseState;var c=s=null,d=null,w=a;do{var T=w.lane;if((Tn&T)===T)d!==null&&(d=d.next={lane:0,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),r=w.hasEagerState?w.eagerState:e(r,w.action);else{var E={lane:T,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null};d===null?(c=d=E,s=r):d=d.next=E,Ie.lanes|=T,En|=T}w=w.next}while(w!==null&&w!==a);d===null?s=r:d.next=c,Et(r,t.memoizedState)||(dt=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=d,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do a=l.lane,Ie.lanes|=a,En|=a,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function fa(e){var t=Nt(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,a=t.memoizedState;if(l!==null){n.pending=null;var s=l=l.next;do a=e(a,s.action),s=s.next;while(s!==l);Et(a,t.memoizedState)||(dt=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function Po(){}function Do(e,t){var n=Ie,r=Nt(),l=t(),a=!Et(r.memoizedState,l);if(a&&(r.memoizedState=l,dt=!0),r=r.queue,ma(Ro.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||Ke!==null&&Ke.memoizedState.tag&1){if(n.flags|=2048,Or(9,_o.bind(null,n,r,l,t),void 0,null),Ye===null)throw Error(u(349));(Tn&30)!==0||Lo(n,t,l)}return l}function Lo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ie.updateQueue,t===null?(t={lastEffect:null,stores:null},Ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function _o(e,t,n,r){t.value=n,t.getSnapshot=r,Oo(t)&&Io(e)}function Ro(e,t,n){return n(function(){Oo(t)&&Io(e)})}function Oo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Et(e,n)}catch{return!0}}function Io(e){var t=Kt(e,1);t!==null&&Rt(t,e,1,-1)}function Ao(e){var t=Bt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Rr,lastRenderedState:e},t.queue=e,e=e.dispatch=qd.bind(null,Ie,e),[t.memoizedState,e]}function Or(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Ie.updateQueue,t===null?(t={lastEffect:null,stores:null},Ie.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Fo(){return Nt().memoizedState}function Ei(e,t,n,r){var l=Bt();Ie.flags|=e,l.memoizedState=Or(1|t,n,void 0,r===void 0?null:r)}function Pi(e,t,n,r){var l=Nt();r=r===void 0?null:r;var a=void 0;if(Qe!==null){var s=Qe.memoizedState;if(a=s.destroy,r!==null&&ca(r,s.deps)){l.memoizedState=Or(t,n,a,r);return}}Ie.flags|=e,l.memoizedState=Or(1|t,n,a,r)}function Wo(e,t){return Ei(8390656,8,e,t)}function ma(e,t){return Pi(2048,8,e,t)}function Ho(e,t){return Pi(4,2,e,t)}function Bo(e,t){return Pi(4,4,e,t)}function Uo(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function $o(e,t,n){return n=n!=null?n.concat([e]):null,Pi(4,4,Uo.bind(null,t,e),n)}function ha(){}function Vo(e,t){var n=Nt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ca(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qo(e,t){var n=Nt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ca(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Go(e,t,n){return(Tn&21)===0?(e.baseState&&(e.baseState=!1,dt=!0),e.memoizedState=n):(Et(n,t)||(n=js(),Ie.lanes|=n,En|=n,e.baseState=!0),t)}function Qd(e,t){var n=Ce;Ce=n!==0&&4>n?n:4,e(!0);var r=oa.transition;oa.transition={};try{e(!1),t()}finally{Ce=n,oa.transition=r}}function qo(){return Nt().memoizedState}function Gd(e,t,n){var r=gn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ko(e))Yo(t,n);else if(n=Co(e,t,n,r),n!==null){var l=st();Rt(n,e,r,l),Jo(n,t,r)}}function qd(e,t,n){var r=gn(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ko(e))Yo(t,l);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,c=a(s,n);if(l.hasEagerState=!0,l.eagerState=c,Et(c,s)){var d=t.interleaved;d===null?(l.next=l,na(t)):(l.next=d.next,d.next=l),t.interleaved=l;return}}catch{}finally{}n=Co(e,t,l,r),n!==null&&(l=st(),Rt(n,e,r,l),Jo(n,t,r))}}function Ko(e){var t=e.alternate;return e===Ie||t!==null&&t===Ie}function Yo(e,t){Lr=Ti=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Jo(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xl(e,n)}}var Di={readContext:St,useCallback:rt,useContext:rt,useEffect:rt,useImperativeHandle:rt,useInsertionEffect:rt,useLayoutEffect:rt,useMemo:rt,useReducer:rt,useRef:rt,useState:rt,useDebugValue:rt,useDeferredValue:rt,useTransition:rt,useMutableSource:rt,useSyncExternalStore:rt,useId:rt,unstable_isNewReconciler:!1},Kd={readContext:St,useCallback:function(e,t){return Bt().memoizedState=[e,t===void 0?null:t],e},useContext:St,useEffect:Wo,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ei(4194308,4,Uo.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ei(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ei(4,2,e,t)},useMemo:function(e,t){var n=Bt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Bt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Gd.bind(null,Ie,e),[r.memoizedState,e]},useRef:function(e){var t=Bt();return e={current:e},t.memoizedState=e},useState:Ao,useDebugValue:ha,useDeferredValue:function(e){return Bt().memoizedState=e},useTransition:function(){var e=Ao(!1),t=e[0];return e=Qd.bind(null,e[1]),Bt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Ie,l=Bt();if(_e){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),Ye===null)throw Error(u(349));(Tn&30)!==0||Lo(r,t,n)}l.memoizedState=n;var a={value:n,getSnapshot:t};return l.queue=a,Wo(Ro.bind(null,r,a,e),[e]),r.flags|=2048,Or(9,_o.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Bt(),t=Ye.identifierPrefix;if(_e){var n=qt,r=Gt;n=(r&~(1<<32-Tt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=_r++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Vd++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Yd={readContext:St,useCallback:Vo,useContext:St,useEffect:ma,useImperativeHandle:$o,useInsertionEffect:Ho,useLayoutEffect:Bo,useMemo:Qo,useReducer:pa,useRef:Fo,useState:function(){return pa(Rr)},useDebugValue:ha,useDeferredValue:function(e){var t=Nt();return Go(t,Qe.memoizedState,e)},useTransition:function(){var e=pa(Rr)[0],t=Nt().memoizedState;return[e,t]},useMutableSource:Po,useSyncExternalStore:Do,useId:qo,unstable_isNewReconciler:!1},Jd={readContext:St,useCallback:Vo,useContext:St,useEffect:ma,useImperativeHandle:$o,useInsertionEffect:Ho,useLayoutEffect:Bo,useMemo:Qo,useReducer:fa,useRef:Fo,useState:function(){return fa(Rr)},useDebugValue:ha,useDeferredValue:function(e){var t=Nt();return Qe===null?t.memoizedState=e:Go(t,Qe.memoizedState,e)},useTransition:function(){var e=fa(Rr)[0],t=Nt().memoizedState;return[e,t]},useMutableSource:Po,useSyncExternalStore:Do,useId:qo,unstable_isNewReconciler:!1};function Dt(e,t){if(e&&e.defaultProps){t=p({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ga(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:p({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Li={isMounted:function(e){return(e=e._reactInternals)?jn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=st(),l=gn(e),a=Yt(r,l);a.payload=t,n!=null&&(a.callback=n),t=pn(e,a,l),t!==null&&(Rt(t,e,l,r),Ni(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=st(),l=gn(e),a=Yt(r,l);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=pn(e,a,l),t!==null&&(Rt(t,e,l,r),Ni(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=st(),r=gn(e),l=Yt(n,r);l.tag=2,t!=null&&(l.callback=t),t=pn(e,l,r),t!==null&&(Rt(t,e,r,n),Ni(t,e,r))}};function Xo(e,t,n,r,l,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,s):t.prototype&&t.prototype.isPureReactComponent?!jr(n,r)||!jr(l,a):!0}function Zo(e,t,n){var r=!1,l=cn,a=t.contextType;return typeof a=="object"&&a!==null?a=St(a):(l=ut(t)?Sn:nt.current,r=t.contextTypes,a=(r=r!=null)?Gn(e,l):cn),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Li,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=a),t}function ec(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Li.enqueueReplaceState(t,t.state,null)}function xa(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},ra(e);var a=t.contextType;typeof a=="object"&&a!==null?l.context=St(a):(a=ut(t)?Sn:nt.current,l.context=Gn(e,a)),l.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(ga(e,t,a,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Li.enqueueReplaceState(l,l.state,null),Ci(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function tr(e,t){try{var n="",r=t;do n+=Q(r),r=r.return;while(r);var l=n}catch(a){l=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:l,digest:null}}function ya(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function va(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Xd=typeof WeakMap=="function"?WeakMap:Map;function tc(e,t,n){n=Yt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Wi||(Wi=!0,_a=r),va(e,t)},n}function nc(e,t,n){n=Yt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){va(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){va(e,t),typeof r!="function"&&(mn===null?mn=new Set([this]):mn.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function rc(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Xd;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=pp.bind(null,e,t,n),t.then(e,e))}function ic(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function lc(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Yt(-1,1),t.tag=2,pn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Zd=ge.ReactCurrentOwner,dt=!1;function at(e,t,n,r){t.child=e===null?No(t,null,n,r):Jn(t,e.child,n,r)}function ac(e,t,n,r,l){n=n.render;var a=t.ref;return Zn(t,l),r=ua(e,t,n,r,a,l),n=da(),e!==null&&!dt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Jt(e,t,l)):(_e&&n&&Gl(t),t.flags|=1,at(e,t,r,l),t.child)}function sc(e,t,n,r,l){if(e===null){var a=n.type;return typeof a=="function"&&!Ha(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,oc(e,t,a,r,l)):(e=Qi(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&l)===0){var s=a.memoizedProps;if(n=n.compare,n=n!==null?n:jr,n(s,r)&&e.ref===t.ref)return Jt(e,t,l)}return t.flags|=1,e=yn(a,r),e.ref=t.ref,e.return=t,t.child=e}function oc(e,t,n,r,l){if(e!==null){var a=e.memoizedProps;if(jr(a,r)&&e.ref===t.ref)if(dt=!1,t.pendingProps=r=a,(e.lanes&l)!==0)(e.flags&131072)!==0&&(dt=!0);else return t.lanes=e.lanes,Jt(e,t,l)}return ka(e,t,n,r,l)}function cc(e,t,n){var r=t.pendingProps,l=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ee(rr,wt),wt|=n;else{if((n&1073741824)===0)return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Ee(rr,wt),wt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,Ee(rr,wt),wt|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,Ee(rr,wt),wt|=r;return at(e,t,l,n),t.child}function uc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ka(e,t,n,r,l){var a=ut(n)?Sn:nt.current;return a=Gn(t,a),Zn(t,l),n=ua(e,t,n,r,a,l),r=da(),e!==null&&!dt?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Jt(e,t,l)):(_e&&r&&Gl(t),t.flags|=1,at(e,t,n,l),t.child)}function dc(e,t,n,r,l){if(ut(n)){var a=!0;xi(t)}else a=!1;if(Zn(t,l),t.stateNode===null)Ri(e,t),Zo(t,n,r),xa(t,n,r,l),r=!0;else if(e===null){var s=t.stateNode,c=t.memoizedProps;s.props=c;var d=s.context,w=n.contextType;typeof w=="object"&&w!==null?w=St(w):(w=ut(n)?Sn:nt.current,w=Gn(t,w));var T=n.getDerivedStateFromProps,E=typeof T=="function"||typeof s.getSnapshotBeforeUpdate=="function";E||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==r||d!==w)&&ec(t,s,r,w),dn=!1;var z=t.memoizedState;s.state=z,Ci(t,r,s,l),d=t.memoizedState,c!==r||z!==d||ct.current||dn?(typeof T=="function"&&(ga(t,n,T,r),d=t.memoizedState),(c=dn||Xo(t,n,c,r,z,d,w))?(E||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=d),s.props=r,s.state=d,s.context=w,r=c):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,Mo(e,t),c=t.memoizedProps,w=t.type===t.elementType?c:Dt(t.type,c),s.props=w,E=t.pendingProps,z=s.context,d=n.contextType,typeof d=="object"&&d!==null?d=St(d):(d=ut(n)?Sn:nt.current,d=Gn(t,d));var q=n.getDerivedStateFromProps;(T=typeof q=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==E||z!==d)&&ec(t,s,r,d),dn=!1,z=t.memoizedState,s.state=z,Ci(t,r,s,l);var ee=t.memoizedState;c!==E||z!==ee||ct.current||dn?(typeof q=="function"&&(ga(t,n,q,r),ee=t.memoizedState),(w=dn||Xo(t,n,w,r,z,ee,d)||!1)?(T||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,ee,d),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,ee,d)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=ee),s.props=r,s.state=ee,s.context=d,r=w):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),r=!1)}return wa(e,t,n,r,a,l)}function wa(e,t,n,r,l,a){uc(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return l&&go(t,n,!1),Jt(e,t,a);r=t.stateNode,Zd.current=t;var c=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=Jn(t,e.child,null,a),t.child=Jn(t,null,c,a)):at(e,t,c,a),t.memoizedState=r.state,l&&go(t,n,!0),t.child}function pc(e){var t=e.stateNode;t.pendingContext?mo(e,t.pendingContext,t.pendingContext!==t.context):t.context&&mo(e,t.context,!1),ia(e,t.containerInfo)}function fc(e,t,n,r,l){return Yn(),Jl(l),t.flags|=256,at(e,t,n,r),t.child}var ja={dehydrated:null,treeContext:null,retryLane:0};function ba(e){return{baseLanes:e,cachePool:null,transitions:null}}function mc(e,t,n){var r=t.pendingProps,l=Oe.current,a=!1,s=(t.flags&128)!==0,c;if((c=s)||(c=e!==null&&e.memoizedState===null?!1:(l&2)!==0),c?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),Ee(Oe,l&1),e===null)return Yl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(s=r.children,e=r.fallback,a?(r=t.mode,a=t.child,s={mode:"hidden",children:s},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=s):a=Gi(s,r,0,null),e=_n(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=ba(n),t.memoizedState=ja,e):Sa(t,s));if(l=e.memoizedState,l!==null&&(c=l.dehydrated,c!==null))return ep(e,t,s,r,c,l,n);if(a){a=r.fallback,s=t.mode,l=e.child,c=l.sibling;var d={mode:"hidden",children:r.children};return(s&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=d,t.deletions=null):(r=yn(l,d),r.subtreeFlags=l.subtreeFlags&14680064),c!==null?a=yn(c,a):(a=_n(a,s,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,s=e.child.memoizedState,s=s===null?ba(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~n,t.memoizedState=ja,r}return a=e.child,e=a.sibling,r=yn(a,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Sa(e,t){return t=Gi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function _i(e,t,n,r){return r!==null&&Jl(r),Jn(t,e.child,null,n),e=Sa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ep(e,t,n,r,l,a,s){if(n)return t.flags&256?(t.flags&=-257,r=ya(Error(u(422))),_i(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,l=t.mode,r=Gi({mode:"visible",children:r.children},l,0,null),a=_n(a,l,s,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,(t.mode&1)!==0&&Jn(t,e.child,null,s),t.child.memoizedState=ba(s),t.memoizedState=ja,a);if((t.mode&1)===0)return _i(e,t,s,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var c=r.dgst;return r=c,a=Error(u(419)),r=ya(a,r,void 0),_i(e,t,s,r)}if(c=(s&e.childLanes)!==0,dt||c){if(r=Ye,r!==null){switch(s&-s){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|s))!==0?0:l,l!==0&&l!==a.retryLane&&(a.retryLane=l,Kt(e,l),Rt(r,e,l,-1))}return Wa(),r=ya(Error(u(421))),_i(e,t,s,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=fp.bind(null,e),l._reactRetry=t,null):(e=a.treeContext,kt=sn(l.nextSibling),vt=t,_e=!0,Pt=null,e!==null&&(jt[bt++]=Gt,jt[bt++]=qt,jt[bt++]=Nn,Gt=e.id,qt=e.overflow,Nn=t),t=Sa(t,r.children),t.flags|=4096,t)}function hc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ta(e.return,t,n)}function Na(e,t,n,r,l){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=l)}function gc(e,t,n){var r=t.pendingProps,l=r.revealOrder,a=r.tail;if(at(e,t,r.children,n),r=Oe.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&hc(e,n,t);else if(e.tag===19)hc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Ee(Oe,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Mi(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Na(t,!1,l,n,a);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Mi(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Na(t,!0,n,null,a);break;case"together":Na(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ri(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Jt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),En|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=yn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=yn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function tp(e,t,n){switch(t.tag){case 3:pc(t),Yn();break;case 5:Eo(t);break;case 1:ut(t.type)&&xi(t);break;case 4:ia(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;Ee(bi,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Ee(Oe,Oe.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?mc(e,t,n):(Ee(Oe,Oe.current&1),e=Jt(e,t,n),e!==null?e.sibling:null);Ee(Oe,Oe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return gc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Ee(Oe,Oe.current),r)break;return null;case 22:case 23:return t.lanes=0,cc(e,t,n)}return Jt(e,t,n)}var xc,Ca,yc,vc;xc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Ca=function(){},yc=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,zn(Ht.current);var a=null;switch(n){case"input":l=de(e,l),r=de(e,r),a=[];break;case"select":l=p({},l,{value:void 0}),r=p({},r,{value:void 0}),a=[];break;case"textarea":l=wn(e,l),r=wn(e,r),a=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=mi)}al(n,r);var s;n=null;for(w in l)if(!r.hasOwnProperty(w)&&l.hasOwnProperty(w)&&l[w]!=null)if(w==="style"){var c=l[w];for(s in c)c.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else w!=="dangerouslySetInnerHTML"&&w!=="children"&&w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&w!=="autoFocus"&&(b.hasOwnProperty(w)?a||(a=[]):(a=a||[]).push(w,null));for(w in r){var d=r[w];if(c=l!=null?l[w]:void 0,r.hasOwnProperty(w)&&d!==c&&(d!=null||c!=null))if(w==="style")if(c){for(s in c)!c.hasOwnProperty(s)||d&&d.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in d)d.hasOwnProperty(s)&&c[s]!==d[s]&&(n||(n={}),n[s]=d[s])}else n||(a||(a=[]),a.push(w,n)),n=d;else w==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,c=c?c.__html:void 0,d!=null&&c!==d&&(a=a||[]).push(w,d)):w==="children"?typeof d!="string"&&typeof d!="number"||(a=a||[]).push(w,""+d):w!=="suppressContentEditableWarning"&&w!=="suppressHydrationWarning"&&(b.hasOwnProperty(w)?(d!=null&&w==="onScroll"&&Pe("scroll",e),a||c===d||(a=[])):(a=a||[]).push(w,d))}n&&(a=a||[]).push("style",n);var w=a;(t.updateQueue=w)&&(t.flags|=4)}},vc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Ir(e,t){if(!_e)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function it(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function np(e,t,n){var r=t.pendingProps;switch(ql(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return it(t),null;case 1:return ut(t.type)&&gi(),it(t),null;case 3:return r=t.stateNode,er(),De(ct),De(nt),sa(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(wi(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Pt!==null&&(Ia(Pt),Pt=null))),Ca(e,t),it(t),null;case 5:la(t);var l=zn(Dr.current);if(n=t.type,e!==null&&t.stateNode!=null)yc(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(u(166));return it(t),null}if(e=zn(Ht.current),wi(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Wt]=t,r[Mr]=a,e=(t.mode&1)!==0,n){case"dialog":Pe("cancel",r),Pe("close",r);break;case"iframe":case"object":case"embed":Pe("load",r);break;case"video":case"audio":for(l=0;l<Sr.length;l++)Pe(Sr[l],r);break;case"source":Pe("error",r);break;case"img":case"image":case"link":Pe("error",r),Pe("load",r);break;case"details":Pe("toggle",r);break;case"input":Ve(r,a),Pe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},Pe("invalid",r);break;case"textarea":J(r,a),Pe("invalid",r)}al(n,a),l=null;for(var s in a)if(a.hasOwnProperty(s)){var c=a[s];s==="children"?typeof c=="string"?r.textContent!==c&&(a.suppressHydrationWarning!==!0&&fi(r.textContent,c,e),l=["children",c]):typeof c=="number"&&r.textContent!==""+c&&(a.suppressHydrationWarning!==!0&&fi(r.textContent,c,e),l=["children",""+c]):b.hasOwnProperty(s)&&c!=null&&s==="onScroll"&&Pe("scroll",r)}switch(n){case"input":we(r),ot(r,a,!0);break;case"textarea":we(r),Z(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=mi)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ne(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[Wt]=t,e[Mr]=r,xc(e,t,!1,!1),t.stateNode=e;e:{switch(s=sl(n,r),n){case"dialog":Pe("cancel",e),Pe("close",e),l=r;break;case"iframe":case"object":case"embed":Pe("load",e),l=r;break;case"video":case"audio":for(l=0;l<Sr.length;l++)Pe(Sr[l],e);l=r;break;case"source":Pe("error",e),l=r;break;case"img":case"image":case"link":Pe("error",e),Pe("load",e),l=r;break;case"details":Pe("toggle",e),l=r;break;case"input":Ve(e,r),l=de(e,r),Pe("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=p({},r,{value:void 0}),Pe("invalid",e);break;case"textarea":J(e,r),l=wn(e,r),Pe("invalid",e);break;default:l=r}al(n,l),c=l;for(a in c)if(c.hasOwnProperty(a)){var d=c[a];a==="style"?ss(e,d):a==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,d!=null&&$t(e,d)):a==="children"?typeof d=="string"?(n!=="textarea"||d!=="")&&xt(e,d):typeof d=="number"&&xt(e,""+d):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(b.hasOwnProperty(a)?d!=null&&a==="onScroll"&&Pe("scroll",e):d!=null&&pe(e,a,d,s))}switch(n){case"input":we(e),ot(e,r,!1);break;case"textarea":we(e),Z(e);break;case"option":r.value!=null&&e.setAttribute("value",""+K(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?At(e,!!r.multiple,a,!1):r.defaultValue!=null&&At(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=mi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return it(t),null;case 6:if(e&&t.stateNode!=null)vc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(u(166));if(n=zn(Dr.current),zn(Ht.current),wi(t)){if(r=t.stateNode,n=t.memoizedProps,r[Wt]=t,(a=r.nodeValue!==n)&&(e=vt,e!==null))switch(e.tag){case 3:fi(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&fi(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Wt]=t,t.stateNode=r}return it(t),null;case 13:if(De(Oe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(_e&&kt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)jo(),Yn(),t.flags|=98560,a=!1;else if(a=wi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(u(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(317));a[Wt]=t}else Yn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;it(t),a=!1}else Pt!==null&&(Ia(Pt),Pt=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Oe.current&1)!==0?Ge===0&&(Ge=3):Wa())),t.updateQueue!==null&&(t.flags|=4),it(t),null);case 4:return er(),Ca(e,t),e===null&&Nr(t.stateNode.containerInfo),it(t),null;case 10:return ea(t.type._context),it(t),null;case 17:return ut(t.type)&&gi(),it(t),null;case 19:if(De(Oe),a=t.memoizedState,a===null)return it(t),null;if(r=(t.flags&128)!==0,s=a.rendering,s===null)if(r)Ir(a,!1);else{if(Ge!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Mi(e),s!==null){for(t.flags|=128,Ir(a,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Ee(Oe,Oe.current&1|2),t.child}e=e.sibling}a.tail!==null&&Fe()>ir&&(t.flags|=128,r=!0,Ir(a,!1),t.lanes=4194304)}else{if(!r)if(e=Mi(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ir(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!_e)return it(t),null}else 2*Fe()-a.renderingStartTime>ir&&n!==1073741824&&(t.flags|=128,r=!0,Ir(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(n=a.last,n!==null?n.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Fe(),t.sibling=null,n=Oe.current,Ee(Oe,r?n&1|2:n&1),t):(it(t),null);case 22:case 23:return Fa(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(wt&1073741824)!==0&&(it(t),t.subtreeFlags&6&&(t.flags|=8192)):it(t),null;case 24:return null;case 25:return null}throw Error(u(156,t.tag))}function rp(e,t){switch(ql(t),t.tag){case 1:return ut(t.type)&&gi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return er(),De(ct),De(nt),sa(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return la(t),null;case 13:if(De(Oe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Yn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return De(Oe),null;case 4:return er(),null;case 10:return ea(t.type._context),null;case 22:case 23:return Fa(),null;case 24:return null;default:return null}}var Oi=!1,lt=!1,ip=typeof WeakSet=="function"?WeakSet:Set,Y=null;function nr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ae(e,t,r)}else n.current=null}function Ma(e,t,n){try{n()}catch(r){Ae(e,t,r)}}var kc=!1;function lp(e,t){if(Fl=ni,e=Js(),Pl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var s=0,c=-1,d=-1,w=0,T=0,E=e,z=null;t:for(;;){for(var q;E!==n||l!==0&&E.nodeType!==3||(c=s+l),E!==a||r!==0&&E.nodeType!==3||(d=s+r),E.nodeType===3&&(s+=E.nodeValue.length),(q=E.firstChild)!==null;)z=E,E=q;for(;;){if(E===e)break t;if(z===n&&++w===l&&(c=s),z===a&&++T===r&&(d=s),(q=E.nextSibling)!==null)break;E=z,z=E.parentNode}E=q}n=c===-1||d===-1?null:{start:c,end:d}}else n=null}n=n||{start:0,end:0}}else n=null;for(Wl={focusedElem:e,selectionRange:n},ni=!1,Y=t;Y!==null;)if(t=Y,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Y=e;else for(;Y!==null;){t=Y;try{var ee=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(ee!==null){var te=ee.memoizedProps,We=ee.memoizedState,g=t.stateNode,m=g.getSnapshotBeforeUpdate(t.elementType===t.type?te:Dt(t.type,te),We);g.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(u(163))}}catch(R){Ae(t,t.return,R)}if(e=t.sibling,e!==null){e.return=t.return,Y=e;break}Y=t.return}return ee=kc,kc=!1,ee}function Ar(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var a=l.destroy;l.destroy=void 0,a!==void 0&&Ma(t,n,a)}l=l.next}while(l!==r)}}function Ii(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function za(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function wc(e){var t=e.alternate;t!==null&&(e.alternate=null,wc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Wt],delete t[Mr],delete t[$l],delete t[Hd],delete t[Bd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function jc(e){return e.tag===5||e.tag===3||e.tag===4}function bc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||jc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ta(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=mi));else if(r!==4&&(e=e.child,e!==null))for(Ta(e,t,n),e=e.sibling;e!==null;)Ta(e,t,n),e=e.sibling}function Ea(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ea(e,t,n),e=e.sibling;e!==null;)Ea(e,t,n),e=e.sibling}var Ze=null,Lt=!1;function fn(e,t,n){for(n=n.child;n!==null;)Sc(e,t,n),n=n.sibling}function Sc(e,t,n){if(Ft&&typeof Ft.onCommitFiberUnmount=="function")try{Ft.onCommitFiberUnmount(Yr,n)}catch{}switch(n.tag){case 5:lt||nr(n,t);case 6:var r=Ze,l=Lt;Ze=null,fn(e,t,n),Ze=r,Lt=l,Ze!==null&&(Lt?(e=Ze,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ze.removeChild(n.stateNode));break;case 18:Ze!==null&&(Lt?(e=Ze,n=n.stateNode,e.nodeType===8?Ul(e.parentNode,n):e.nodeType===1&&Ul(e,n),gr(e)):Ul(Ze,n.stateNode));break;case 4:r=Ze,l=Lt,Ze=n.stateNode.containerInfo,Lt=!0,fn(e,t,n),Ze=r,Lt=l;break;case 0:case 11:case 14:case 15:if(!lt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var a=l,s=a.destroy;a=a.tag,s!==void 0&&((a&2)!==0||(a&4)!==0)&&Ma(n,t,s),l=l.next}while(l!==r)}fn(e,t,n);break;case 1:if(!lt&&(nr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(c){Ae(n,t,c)}fn(e,t,n);break;case 21:fn(e,t,n);break;case 22:n.mode&1?(lt=(r=lt)||n.memoizedState!==null,fn(e,t,n),lt=r):fn(e,t,n);break;default:fn(e,t,n)}}function Nc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new ip),t.forEach(function(r){var l=mp.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function _t(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var a=e,s=t,c=s;e:for(;c!==null;){switch(c.tag){case 5:Ze=c.stateNode,Lt=!1;break e;case 3:Ze=c.stateNode.containerInfo,Lt=!0;break e;case 4:Ze=c.stateNode.containerInfo,Lt=!0;break e}c=c.return}if(Ze===null)throw Error(u(160));Sc(a,s,l),Ze=null,Lt=!1;var d=l.alternate;d!==null&&(d.return=null),l.return=null}catch(w){Ae(l,t,w)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Cc(t,e),t=t.sibling}function Cc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(_t(t,e),Ut(e),r&4){try{Ar(3,e,e.return),Ii(3,e)}catch(te){Ae(e,e.return,te)}try{Ar(5,e,e.return)}catch(te){Ae(e,e.return,te)}}break;case 1:_t(t,e),Ut(e),r&512&&n!==null&&nr(n,n.return);break;case 5:if(_t(t,e),Ut(e),r&512&&n!==null&&nr(n,n.return),e.flags&32){var l=e.stateNode;try{xt(l,"")}catch(te){Ae(e,e.return,te)}}if(r&4&&(l=e.stateNode,l!=null)){var a=e.memoizedProps,s=n!==null?n.memoizedProps:a,c=e.type,d=e.updateQueue;if(e.updateQueue=null,d!==null)try{c==="input"&&a.type==="radio"&&a.name!=null&&tt(l,a),sl(c,s);var w=sl(c,a);for(s=0;s<d.length;s+=2){var T=d[s],E=d[s+1];T==="style"?ss(l,E):T==="dangerouslySetInnerHTML"?$t(l,E):T==="children"?xt(l,E):pe(l,T,E,w)}switch(c){case"input":Xe(l,a);break;case"textarea":M(l,a);break;case"select":var z=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!a.multiple;var q=a.value;q!=null?At(l,!!a.multiple,q,!1):z!==!!a.multiple&&(a.defaultValue!=null?At(l,!!a.multiple,a.defaultValue,!0):At(l,!!a.multiple,a.multiple?[]:"",!1))}l[Mr]=a}catch(te){Ae(e,e.return,te)}}break;case 6:if(_t(t,e),Ut(e),r&4){if(e.stateNode===null)throw Error(u(162));l=e.stateNode,a=e.memoizedProps;try{l.nodeValue=a}catch(te){Ae(e,e.return,te)}}break;case 3:if(_t(t,e),Ut(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{gr(t.containerInfo)}catch(te){Ae(e,e.return,te)}break;case 4:_t(t,e),Ut(e);break;case 13:_t(t,e),Ut(e),l=e.child,l.flags&8192&&(a=l.memoizedState!==null,l.stateNode.isHidden=a,!a||l.alternate!==null&&l.alternate.memoizedState!==null||(La=Fe())),r&4&&Nc(e);break;case 22:if(T=n!==null&&n.memoizedState!==null,e.mode&1?(lt=(w=lt)||T,_t(t,e),lt=w):_t(t,e),Ut(e),r&8192){if(w=e.memoizedState!==null,(e.stateNode.isHidden=w)&&!T&&(e.mode&1)!==0)for(Y=e,T=e.child;T!==null;){for(E=Y=T;Y!==null;){switch(z=Y,q=z.child,z.tag){case 0:case 11:case 14:case 15:Ar(4,z,z.return);break;case 1:nr(z,z.return);var ee=z.stateNode;if(typeof ee.componentWillUnmount=="function"){r=z,n=z.return;try{t=r,ee.props=t.memoizedProps,ee.state=t.memoizedState,ee.componentWillUnmount()}catch(te){Ae(r,n,te)}}break;case 5:nr(z,z.return);break;case 22:if(z.memoizedState!==null){Tc(E);continue}}q!==null?(q.return=z,Y=q):Tc(E)}T=T.sibling}e:for(T=null,E=e;;){if(E.tag===5){if(T===null){T=E;try{l=E.stateNode,w?(a=l.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(c=E.stateNode,d=E.memoizedProps.style,s=d!=null&&d.hasOwnProperty("display")?d.display:null,c.style.display=Qr("display",s))}catch(te){Ae(e,e.return,te)}}}else if(E.tag===6){if(T===null)try{E.stateNode.nodeValue=w?"":E.memoizedProps}catch(te){Ae(e,e.return,te)}}else if((E.tag!==22&&E.tag!==23||E.memoizedState===null||E===e)&&E.child!==null){E.child.return=E,E=E.child;continue}if(E===e)break e;for(;E.sibling===null;){if(E.return===null||E.return===e)break e;T===E&&(T=null),E=E.return}T===E&&(T=null),E.sibling.return=E.return,E=E.sibling}}break;case 19:_t(t,e),Ut(e),r&4&&Nc(e);break;case 21:break;default:_t(t,e),Ut(e)}}function Ut(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(jc(n)){var r=n;break e}n=n.return}throw Error(u(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(xt(l,""),r.flags&=-33);var a=bc(e);Ea(e,a,l);break;case 3:case 4:var s=r.stateNode.containerInfo,c=bc(e);Ta(e,c,s);break;default:throw Error(u(161))}}catch(d){Ae(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ap(e,t,n){Y=e,Mc(e)}function Mc(e,t,n){for(var r=(e.mode&1)!==0;Y!==null;){var l=Y,a=l.child;if(l.tag===22&&r){var s=l.memoizedState!==null||Oi;if(!s){var c=l.alternate,d=c!==null&&c.memoizedState!==null||lt;c=Oi;var w=lt;if(Oi=s,(lt=d)&&!w)for(Y=l;Y!==null;)s=Y,d=s.child,s.tag===22&&s.memoizedState!==null?Ec(l):d!==null?(d.return=s,Y=d):Ec(l);for(;a!==null;)Y=a,Mc(a),a=a.sibling;Y=l,Oi=c,lt=w}zc(e)}else(l.subtreeFlags&8772)!==0&&a!==null?(a.return=l,Y=a):zc(e)}}function zc(e){for(;Y!==null;){var t=Y;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:lt||Ii(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!lt)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Dt(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&To(t,a,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}To(t,s,n)}break;case 5:var c=t.stateNode;if(n===null&&t.flags&4){n=c;var d=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":d.autoFocus&&n.focus();break;case"img":d.src&&(n.src=d.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var w=t.alternate;if(w!==null){var T=w.memoizedState;if(T!==null){var E=T.dehydrated;E!==null&&gr(E)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(u(163))}lt||t.flags&512&&za(t)}catch(z){Ae(t,t.return,z)}}if(t===e){Y=null;break}if(n=t.sibling,n!==null){n.return=t.return,Y=n;break}Y=t.return}}function Tc(e){for(;Y!==null;){var t=Y;if(t===e){Y=null;break}var n=t.sibling;if(n!==null){n.return=t.return,Y=n;break}Y=t.return}}function Ec(e){for(;Y!==null;){var t=Y;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Ii(4,t)}catch(d){Ae(t,n,d)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(d){Ae(t,l,d)}}var a=t.return;try{za(t)}catch(d){Ae(t,a,d)}break;case 5:var s=t.return;try{za(t)}catch(d){Ae(t,s,d)}}}catch(d){Ae(t,t.return,d)}if(t===e){Y=null;break}var c=t.sibling;if(c!==null){c.return=t.return,Y=c;break}Y=t.return}}var sp=Math.ceil,Ai=ge.ReactCurrentDispatcher,Pa=ge.ReactCurrentOwner,Ct=ge.ReactCurrentBatchConfig,ve=0,Ye=null,Ue=null,et=0,wt=0,rr=on(0),Ge=0,Fr=null,En=0,Fi=0,Da=0,Wr=null,pt=null,La=0,ir=1/0,Xt=null,Wi=!1,_a=null,mn=null,Hi=!1,hn=null,Bi=0,Hr=0,Ra=null,Ui=-1,$i=0;function st(){return(ve&6)!==0?Fe():Ui!==-1?Ui:Ui=Fe()}function gn(e){return(e.mode&1)===0?1:(ve&2)!==0&&et!==0?et&-et:$d.transition!==null?($i===0&&($i=js()),$i):(e=Ce,e!==0||(e=window.event,e=e===void 0?16:Ps(e.type)),e)}function Rt(e,t,n,r){if(50<Hr)throw Hr=0,Ra=null,Error(u(185));dr(e,n,r),((ve&2)===0||e!==Ye)&&(e===Ye&&((ve&2)===0&&(Fi|=n),Ge===4&&xn(e,et)),ft(e,r),n===1&&ve===0&&(t.mode&1)===0&&(ir=Fe()+500,yi&&un()))}function ft(e,t){var n=e.callbackNode;$u(e,t);var r=Zr(e,e===Ye?et:0);if(r===0)n!==null&&vs(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&vs(n),t===1)e.tag===0?Ud(Dc.bind(null,e)):xo(Dc.bind(null,e)),Fd(function(){(ve&6)===0&&un()}),n=null;else{switch(bs(r)){case 1:n=ml;break;case 4:n=ks;break;case 16:n=Kr;break;case 536870912:n=ws;break;default:n=Kr}n=Wc(n,Pc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Pc(e,t){if(Ui=-1,$i=0,(ve&6)!==0)throw Error(u(327));var n=e.callbackNode;if(lr()&&e.callbackNode!==n)return null;var r=Zr(e,e===Ye?et:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Vi(e,r);else{t=r;var l=ve;ve|=2;var a=_c();(Ye!==e||et!==t)&&(Xt=null,ir=Fe()+500,Dn(e,t));do try{up();break}catch(c){Lc(e,c)}while(!0);Zl(),Ai.current=a,ve=l,Ue!==null?t=0:(Ye=null,et=0,t=Ge)}if(t!==0){if(t===2&&(l=hl(e),l!==0&&(r=l,t=Oa(e,l))),t===1)throw n=Fr,Dn(e,0),xn(e,r),ft(e,Fe()),n;if(t===6)xn(e,r);else{if(l=e.current.alternate,(r&30)===0&&!op(l)&&(t=Vi(e,r),t===2&&(a=hl(e),a!==0&&(r=a,t=Oa(e,a))),t===1))throw n=Fr,Dn(e,0),xn(e,r),ft(e,Fe()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(u(345));case 2:Ln(e,pt,Xt);break;case 3:if(xn(e,r),(r&130023424)===r&&(t=La+500-Fe(),10<t)){if(Zr(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){st(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Bl(Ln.bind(null,e,pt,Xt),t);break}Ln(e,pt,Xt);break;case 4:if(xn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var s=31-Tt(r);a=1<<s,s=t[s],s>l&&(l=s),r&=~a}if(r=l,r=Fe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*sp(r/1960))-r,10<r){e.timeoutHandle=Bl(Ln.bind(null,e,pt,Xt),r);break}Ln(e,pt,Xt);break;case 5:Ln(e,pt,Xt);break;default:throw Error(u(329))}}}return ft(e,Fe()),e.callbackNode===n?Pc.bind(null,e):null}function Oa(e,t){var n=Wr;return e.current.memoizedState.isDehydrated&&(Dn(e,t).flags|=256),e=Vi(e,t),e!==2&&(t=pt,pt=n,t!==null&&Ia(t)),e}function Ia(e){pt===null?pt=e:pt.push.apply(pt,e)}function op(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],a=l.getSnapshot;l=l.value;try{if(!Et(a(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function xn(e,t){for(t&=~Da,t&=~Fi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Tt(t),r=1<<n;e[n]=-1,t&=~r}}function Dc(e){if((ve&6)!==0)throw Error(u(327));lr();var t=Zr(e,0);if((t&1)===0)return ft(e,Fe()),null;var n=Vi(e,t);if(e.tag!==0&&n===2){var r=hl(e);r!==0&&(t=r,n=Oa(e,r))}if(n===1)throw n=Fr,Dn(e,0),xn(e,t),ft(e,Fe()),n;if(n===6)throw Error(u(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Ln(e,pt,Xt),ft(e,Fe()),null}function Aa(e,t){var n=ve;ve|=1;try{return e(t)}finally{ve=n,ve===0&&(ir=Fe()+500,yi&&un())}}function Pn(e){hn!==null&&hn.tag===0&&(ve&6)===0&&lr();var t=ve;ve|=1;var n=Ct.transition,r=Ce;try{if(Ct.transition=null,Ce=1,e)return e()}finally{Ce=r,Ct.transition=n,ve=t,(ve&6)===0&&un()}}function Fa(){wt=rr.current,De(rr)}function Dn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Ad(n)),Ue!==null)for(n=Ue.return;n!==null;){var r=n;switch(ql(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&gi();break;case 3:er(),De(ct),De(nt),sa();break;case 5:la(r);break;case 4:er();break;case 13:De(Oe);break;case 19:De(Oe);break;case 10:ea(r.type._context);break;case 22:case 23:Fa()}n=n.return}if(Ye=e,Ue=e=yn(e.current,null),et=wt=t,Ge=0,Fr=null,Da=Fi=En=0,pt=Wr=null,Mn!==null){for(t=0;t<Mn.length;t++)if(n=Mn[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,a=n.pending;if(a!==null){var s=a.next;a.next=l,r.next=s}n.pending=r}Mn=null}return e}function Lc(e,t){do{var n=Ue;try{if(Zl(),zi.current=Di,Ti){for(var r=Ie.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Ti=!1}if(Tn=0,Ke=Qe=Ie=null,Lr=!1,_r=0,Pa.current=null,n===null||n.return===null){Ge=1,Fr=t,Ue=null;break}e:{var a=e,s=n.return,c=n,d=t;if(t=et,c.flags|=32768,d!==null&&typeof d=="object"&&typeof d.then=="function"){var w=d,T=c,E=T.tag;if((T.mode&1)===0&&(E===0||E===11||E===15)){var z=T.alternate;z?(T.updateQueue=z.updateQueue,T.memoizedState=z.memoizedState,T.lanes=z.lanes):(T.updateQueue=null,T.memoizedState=null)}var q=ic(s);if(q!==null){q.flags&=-257,lc(q,s,c,a,t),q.mode&1&&rc(a,w,t),t=q,d=w;var ee=t.updateQueue;if(ee===null){var te=new Set;te.add(d),t.updateQueue=te}else ee.add(d);break e}else{if((t&1)===0){rc(a,w,t),Wa();break e}d=Error(u(426))}}else if(_e&&c.mode&1){var We=ic(s);if(We!==null){(We.flags&65536)===0&&(We.flags|=256),lc(We,s,c,a,t),Jl(tr(d,c));break e}}a=d=tr(d,c),Ge!==4&&(Ge=2),Wr===null?Wr=[a]:Wr.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var g=tc(a,d,t);zo(a,g);break e;case 1:c=d;var m=a.type,y=a.stateNode;if((a.flags&128)===0&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(mn===null||!mn.has(y)))){a.flags|=65536,t&=-t,a.lanes|=t;var R=nc(a,c,t);zo(a,R);break e}}a=a.return}while(a!==null)}Oc(n)}catch(ne){t=ne,Ue===n&&n!==null&&(Ue=n=n.return);continue}break}while(!0)}function _c(){var e=Ai.current;return Ai.current=Di,e===null?Di:e}function Wa(){(Ge===0||Ge===3||Ge===2)&&(Ge=4),Ye===null||(En&268435455)===0&&(Fi&268435455)===0||xn(Ye,et)}function Vi(e,t){var n=ve;ve|=2;var r=_c();(Ye!==e||et!==t)&&(Xt=null,Dn(e,t));do try{cp();break}catch(l){Lc(e,l)}while(!0);if(Zl(),ve=n,Ai.current=r,Ue!==null)throw Error(u(261));return Ye=null,et=0,Ge}function cp(){for(;Ue!==null;)Rc(Ue)}function up(){for(;Ue!==null&&!Ru();)Rc(Ue)}function Rc(e){var t=Fc(e.alternate,e,wt);e.memoizedProps=e.pendingProps,t===null?Oc(e):Ue=t,Pa.current=null}function Oc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=np(n,t,wt),n!==null){Ue=n;return}}else{if(n=rp(n,t),n!==null){n.flags&=32767,Ue=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ge=6,Ue=null;return}}if(t=t.sibling,t!==null){Ue=t;return}Ue=t=e}while(t!==null);Ge===0&&(Ge=5)}function Ln(e,t,n){var r=Ce,l=Ct.transition;try{Ct.transition=null,Ce=1,dp(e,t,n,r)}finally{Ct.transition=l,Ce=r}return null}function dp(e,t,n,r){do lr();while(hn!==null);if((ve&6)!==0)throw Error(u(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(u(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(Vu(e,a),e===Ye&&(Ue=Ye=null,et=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Hi||(Hi=!0,Wc(Kr,function(){return lr(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=Ct.transition,Ct.transition=null;var s=Ce;Ce=1;var c=ve;ve|=4,Pa.current=null,lp(e,n),Cc(n,e),Pd(Wl),ni=!!Fl,Wl=Fl=null,e.current=n,ap(n),Ou(),ve=c,Ce=s,Ct.transition=a}else e.current=n;if(Hi&&(Hi=!1,hn=e,Bi=l),a=e.pendingLanes,a===0&&(mn=null),Fu(n.stateNode),ft(e,Fe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Wi)throw Wi=!1,e=_a,_a=null,e;return(Bi&1)!==0&&e.tag!==0&&lr(),a=e.pendingLanes,(a&1)!==0?e===Ra?Hr++:(Hr=0,Ra=e):Hr=0,un(),null}function lr(){if(hn!==null){var e=bs(Bi),t=Ct.transition,n=Ce;try{if(Ct.transition=null,Ce=16>e?16:e,hn===null)var r=!1;else{if(e=hn,hn=null,Bi=0,(ve&6)!==0)throw Error(u(331));var l=ve;for(ve|=4,Y=e.current;Y!==null;){var a=Y,s=a.child;if((Y.flags&16)!==0){var c=a.deletions;if(c!==null){for(var d=0;d<c.length;d++){var w=c[d];for(Y=w;Y!==null;){var T=Y;switch(T.tag){case 0:case 11:case 15:Ar(8,T,a)}var E=T.child;if(E!==null)E.return=T,Y=E;else for(;Y!==null;){T=Y;var z=T.sibling,q=T.return;if(wc(T),T===w){Y=null;break}if(z!==null){z.return=q,Y=z;break}Y=q}}}var ee=a.alternate;if(ee!==null){var te=ee.child;if(te!==null){ee.child=null;do{var We=te.sibling;te.sibling=null,te=We}while(te!==null)}}Y=a}}if((a.subtreeFlags&2064)!==0&&s!==null)s.return=a,Y=s;else e:for(;Y!==null;){if(a=Y,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:Ar(9,a,a.return)}var g=a.sibling;if(g!==null){g.return=a.return,Y=g;break e}Y=a.return}}var m=e.current;for(Y=m;Y!==null;){s=Y;var y=s.child;if((s.subtreeFlags&2064)!==0&&y!==null)y.return=s,Y=y;else e:for(s=m;Y!==null;){if(c=Y,(c.flags&2048)!==0)try{switch(c.tag){case 0:case 11:case 15:Ii(9,c)}}catch(ne){Ae(c,c.return,ne)}if(c===s){Y=null;break e}var R=c.sibling;if(R!==null){R.return=c.return,Y=R;break e}Y=c.return}}if(ve=l,un(),Ft&&typeof Ft.onPostCommitFiberRoot=="function")try{Ft.onPostCommitFiberRoot(Yr,e)}catch{}r=!0}return r}finally{Ce=n,Ct.transition=t}}return!1}function Ic(e,t,n){t=tr(n,t),t=tc(e,t,1),e=pn(e,t,1),t=st(),e!==null&&(dr(e,1,t),ft(e,t))}function Ae(e,t,n){if(e.tag===3)Ic(e,e,n);else for(;t!==null;){if(t.tag===3){Ic(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(mn===null||!mn.has(r))){e=tr(n,e),e=nc(t,e,1),t=pn(t,e,1),e=st(),t!==null&&(dr(t,1,e),ft(t,e));break}}t=t.return}}function pp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=st(),e.pingedLanes|=e.suspendedLanes&n,Ye===e&&(et&n)===n&&(Ge===4||Ge===3&&(et&130023424)===et&&500>Fe()-La?Dn(e,0):Da|=n),ft(e,t)}function Ac(e,t){t===0&&((e.mode&1)===0?t=1:(t=Xr,Xr<<=1,(Xr&130023424)===0&&(Xr=4194304)));var n=st();e=Kt(e,t),e!==null&&(dr(e,t,n),ft(e,n))}function fp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ac(e,n)}function mp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(u(314))}r!==null&&r.delete(t),Ac(e,n)}var Fc;Fc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||ct.current)dt=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return dt=!1,tp(e,t,n);dt=(e.flags&131072)!==0}else dt=!1,_e&&(t.flags&1048576)!==0&&yo(t,ki,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ri(e,t),e=t.pendingProps;var l=Gn(t,nt.current);Zn(t,n),l=ua(null,t,r,e,l,n);var a=da();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ut(r)?(a=!0,xi(t)):a=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,ra(t),l.updater=Li,t.stateNode=l,l._reactInternals=t,xa(t,r,e,n),t=wa(null,t,r,!0,a,n)):(t.tag=0,_e&&a&&Gl(t),at(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ri(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=gp(r),e=Dt(r,e),l){case 0:t=ka(null,t,r,e,n);break e;case 1:t=dc(null,t,r,e,n);break e;case 11:t=ac(null,t,r,e,n);break e;case 14:t=sc(null,t,r,Dt(r.type,e),n);break e}throw Error(u(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Dt(r,l),ka(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Dt(r,l),dc(e,t,r,l,n);case 3:e:{if(pc(t),e===null)throw Error(u(387));r=t.pendingProps,a=t.memoizedState,l=a.element,Mo(e,t),Ci(t,r,null,n);var s=t.memoizedState;if(r=s.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){l=tr(Error(u(423)),t),t=fc(e,t,r,n,l);break e}else if(r!==l){l=tr(Error(u(424)),t),t=fc(e,t,r,n,l);break e}else for(kt=sn(t.stateNode.containerInfo.firstChild),vt=t,_e=!0,Pt=null,n=No(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Yn(),r===l){t=Jt(e,t,n);break e}at(e,t,r,n)}t=t.child}return t;case 5:return Eo(t),e===null&&Yl(t),r=t.type,l=t.pendingProps,a=e!==null?e.memoizedProps:null,s=l.children,Hl(r,l)?s=null:a!==null&&Hl(r,a)&&(t.flags|=32),uc(e,t),at(e,t,s,n),t.child;case 6:return e===null&&Yl(t),null;case 13:return mc(e,t,n);case 4:return ia(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Jn(t,null,r,n):at(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Dt(r,l),ac(e,t,r,l,n);case 7:return at(e,t,t.pendingProps,n),t.child;case 8:return at(e,t,t.pendingProps.children,n),t.child;case 12:return at(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,a=t.memoizedProps,s=l.value,Ee(bi,r._currentValue),r._currentValue=s,a!==null)if(Et(a.value,s)){if(a.children===l.children&&!ct.current){t=Jt(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var c=a.dependencies;if(c!==null){s=a.child;for(var d=c.firstContext;d!==null;){if(d.context===r){if(a.tag===1){d=Yt(-1,n&-n),d.tag=2;var w=a.updateQueue;if(w!==null){w=w.shared;var T=w.pending;T===null?d.next=d:(d.next=T.next,T.next=d),w.pending=d}}a.lanes|=n,d=a.alternate,d!==null&&(d.lanes|=n),ta(a.return,n,t),c.lanes|=n;break}d=d.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(u(341));s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),ta(s,n,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}at(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Zn(t,n),l=St(l),r=r(l),t.flags|=1,at(e,t,r,n),t.child;case 14:return r=t.type,l=Dt(r,t.pendingProps),l=Dt(r.type,l),sc(e,t,r,l,n);case 15:return oc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Dt(r,l),Ri(e,t),t.tag=1,ut(r)?(e=!0,xi(t)):e=!1,Zn(t,n),Zo(t,r,l),xa(t,r,l,n),wa(null,t,r,!0,e,n);case 19:return gc(e,t,n);case 22:return cc(e,t,n)}throw Error(u(156,t.tag))};function Wc(e,t){return ys(e,t)}function hp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mt(e,t,n,r){return new hp(e,t,n,r)}function Ha(e){return e=e.prototype,!(!e||!e.isReactComponent)}function gp(e){if(typeof e=="function")return Ha(e)?1:0;if(e!=null){if(e=e.$$typeof,e===$e)return 11;if(e===Se)return 14}return 2}function yn(e,t){var n=e.alternate;return n===null?(n=Mt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Qi(e,t,n,r,l,a){var s=2;if(r=e,typeof e=="function")Ha(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case H:return _n(n.children,l,a,t);case be:s=8,l|=8;break;case He:return e=Mt(12,n,t,l|2),e.elementType=He,e.lanes=a,e;case Re:return e=Mt(13,n,t,l),e.elementType=Re,e.lanes=a,e;case X:return e=Mt(19,n,t,l),e.elementType=X,e.lanes=a,e;case fe:return Gi(n,l,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Be:s=10;break e;case ht:s=9;break e;case $e:s=11;break e;case Se:s=14;break e;case xe:s=16,r=null;break e}throw Error(u(130,e==null?e:typeof e,""))}return t=Mt(s,n,t,l),t.elementType=e,t.type=r,t.lanes=a,t}function _n(e,t,n,r){return e=Mt(7,e,r,t),e.lanes=n,e}function Gi(e,t,n,r){return e=Mt(22,e,r,t),e.elementType=fe,e.lanes=n,e.stateNode={isHidden:!1},e}function Ba(e,t,n){return e=Mt(6,e,null,t),e.lanes=n,e}function Ua(e,t,n){return t=Mt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function xp(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gl(0),this.expirationTimes=gl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gl(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function $a(e,t,n,r,l,a,s,c,d){return e=new xp(e,t,n,c,d),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Mt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ra(a),e}function yp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ie,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Hc(e){if(!e)return cn;e=e._reactInternals;e:{if(jn(e)!==e||e.tag!==1)throw Error(u(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ut(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(u(171))}if(e.tag===1){var n=e.type;if(ut(n))return ho(e,n,t)}return t}function Bc(e,t,n,r,l,a,s,c,d){return e=$a(n,r,!0,e,l,a,s,c,d),e.context=Hc(null),n=e.current,r=st(),l=gn(n),a=Yt(r,l),a.callback=t??null,pn(n,a,l),e.current.lanes=l,dr(e,l,r),ft(e,r),e}function qi(e,t,n,r){var l=t.current,a=st(),s=gn(l);return n=Hc(n),t.context===null?t.context=n:t.pendingContext=n,t=Yt(a,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=pn(l,t,s),e!==null&&(Rt(e,l,s,a),Ni(e,l,s)),s}function Ki(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Uc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Va(e,t){Uc(e,t),(e=e.alternate)&&Uc(e,t)}function vp(){return null}var $c=typeof reportError=="function"?reportError:function(e){console.error(e)};function Qa(e){this._internalRoot=e}Yi.prototype.render=Qa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));qi(e,t,null,null)},Yi.prototype.unmount=Qa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Pn(function(){qi(null,e,null,null)}),t[Vt]=null}};function Yi(e){this._internalRoot=e}Yi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Cs();e={blockedOn:null,target:e,priority:t};for(var n=0;n<rn.length&&t!==0&&t<rn[n].priority;n++);rn.splice(n,0,e),n===0&&Ts(e)}};function Ga(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ji(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Vc(){}function kp(e,t,n,r,l){if(l){if(typeof r=="function"){var a=r;r=function(){var w=Ki(s);a.call(w)}}var s=Bc(t,r,e,0,null,!1,!1,"",Vc);return e._reactRootContainer=s,e[Vt]=s.current,Nr(e.nodeType===8?e.parentNode:e),Pn(),s}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var c=r;r=function(){var w=Ki(d);c.call(w)}}var d=$a(e,0,!1,null,null,!1,!1,"",Vc);return e._reactRootContainer=d,e[Vt]=d.current,Nr(e.nodeType===8?e.parentNode:e),Pn(function(){qi(t,d,n,r)}),d}function Xi(e,t,n,r,l){var a=n._reactRootContainer;if(a){var s=a;if(typeof l=="function"){var c=l;l=function(){var d=Ki(s);c.call(d)}}qi(t,s,e,l)}else s=kp(n,t,e,l,r);return Ki(s)}Ss=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ur(t.pendingLanes);n!==0&&(xl(t,n|1),ft(t,Fe()),(ve&6)===0&&(ir=Fe()+500,un()))}break;case 13:Pn(function(){var r=Kt(e,1);if(r!==null){var l=st();Rt(r,e,1,l)}}),Va(e,1)}},yl=function(e){if(e.tag===13){var t=Kt(e,134217728);if(t!==null){var n=st();Rt(t,e,134217728,n)}Va(e,134217728)}},Ns=function(e){if(e.tag===13){var t=gn(e),n=Kt(e,t);if(n!==null){var r=st();Rt(n,e,t,r)}Va(e,t)}},Cs=function(){return Ce},Ms=function(e,t){var n=Ce;try{return Ce=e,t()}finally{Ce=n}},ul=function(e,t,n){switch(t){case"input":if(Xe(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=hi(r);if(!l)throw Error(u(90));Me(r),Xe(r,l)}}}break;case"textarea":M(e,n);break;case"select":t=n.value,t!=null&&At(e,!!n.multiple,t,!1)}},ds=Aa,ps=Pn;var wp={usingClientEntryPoint:!1,Events:[zr,Vn,hi,cs,us,Aa]},Br={findFiberByHostInstance:bn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},jp={bundleType:Br.bundleType,version:Br.version,rendererPackageName:Br.rendererPackageName,rendererConfig:Br.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ge.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=gs(e),e===null?null:e.stateNode},findFiberByHostInstance:Br.findFiberByHostInstance||vp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zi.isDisabled&&Zi.supportsFiber)try{Yr=Zi.inject(jp),Ft=Zi}catch{}}return mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wp,mt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ga(t))throw Error(u(200));return yp(e,t,null,n)},mt.createRoot=function(e,t){if(!Ga(e))throw Error(u(299));var n=!1,r="",l=$c;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=$a(e,1,!1,null,null,n,!1,r,l),e[Vt]=t.current,Nr(e.nodeType===8?e.parentNode:e),new Qa(t)},mt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=gs(t),e=e===null?null:e.stateNode,e},mt.flushSync=function(e){return Pn(e)},mt.hydrate=function(e,t,n){if(!Ji(t))throw Error(u(200));return Xi(null,e,t,!0,n)},mt.hydrateRoot=function(e,t,n){if(!Ga(e))throw Error(u(405));var r=n!=null&&n.hydratedSources||null,l=!1,a="",s=$c;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=Bc(t,null,e,1,n??null,l,!1,a,s),e[Vt]=t.current,Nr(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Yi(t)},mt.render=function(e,t,n){if(!Ji(t))throw Error(u(200));return Xi(null,e,t,!1,n)},mt.unmountComponentAtNode=function(e){if(!Ji(e))throw Error(u(40));return e._reactRootContainer?(Pn(function(){Xi(null,null,e,!1,function(){e._reactRootContainer=null,e[Vt]=null})}),!0):!1},mt.unstable_batchedUpdates=Aa,mt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Ji(n))throw Error(u(200));if(e==null||e._reactInternals===void 0)throw Error(u(38));return Xi(e,t,n,!1,r)},mt.version="18.3.1-next-f1338f8080-20240426",mt}var Zc;function Lp(){if(Zc)return Ya.exports;Zc=1;function f(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f)}catch(h){console.error(h)}}return f(),Ya.exports=Dp(),Ya.exports}var eu;function _p(){if(eu)return tl;eu=1;var f=Lp();return tl.createRoot=f.createRoot,tl.hydrateRoot=f.hydrateRoot,tl}var Rp=_p();const Op=xu(Rp),yu=D.createContext(void 0),Ip=({children:f})=>{const[h,u]=D.useState(()=>localStorage.getItem("lifeos_theme_mode")||"dark"),[S,b]=D.useState(()=>localStorage.getItem("lifeos_accent_color")||"indigo"),j=h==="dark"||h==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches;D.useEffect(()=>{localStorage.setItem("lifeos_theme_mode",h),document.documentElement.setAttribute("data-theme",j?"dark":"light")},[h,j]),D.useEffect(()=>{localStorage.setItem("lifeos_accent_color",S),document.documentElement.setAttribute("data-accent",S)},[S]);const k=C=>u(C),N=C=>b(C);return i.jsx(yu.Provider,{value:{themeMode:h,accentColor:S,setThemeMode:k,setAccentColor:N,isDark:j},children:f})},vu=()=>{const f=D.useContext(yu);if(!f)throw new Error("useTheme must be used within ThemeProvider");return f};var ns={};(function f(h,u,S,b){var j=!!(h.Worker&&h.Blob&&h.Promise&&h.OffscreenCanvas&&h.OffscreenCanvasRenderingContext2D&&h.HTMLCanvasElement&&h.HTMLCanvasElement.prototype.transferControlToOffscreen&&h.URL&&h.URL.createObjectURL),k=typeof Path2D=="function"&&typeof DOMMatrix=="function",N=(function(){if(!h.OffscreenCanvas)return!1;try{var p=new OffscreenCanvas(1,1),o=p.getContext("2d");o.fillRect(0,0,1,1);var x=p.transferToImageBitmap();o.createPattern(x,"no-repeat")}catch{return!1}return!0})();function C(){}function _(p){var o=u.exports.Promise,x=o!==void 0?o:h.Promise;return typeof x=="function"?new x(p):(p(C,C),null)}var P=(function(p,o){return{transform:function(x){if(p)return x;if(o.has(x))return o.get(x);var I=new OffscreenCanvas(x.width,x.height),F=I.getContext("2d");return F.drawImage(x,0,0),o.set(x,I),I},clear:function(){o.clear()}}})(N,new Map),V=(function(){var p=Math.floor(16.666666666666668),o,x,I={},F=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(o=function(Q){var G=Math.random();return I[G]=requestAnimationFrame(function U(K){F===K||F+p-1<K?(F=K,delete I[G],Q()):I[G]=requestAnimationFrame(U)}),G},x=function(Q){I[Q]&&cancelAnimationFrame(I[Q])}):(o=function(Q){return setTimeout(Q,p)},x=function(Q){return clearTimeout(Q)}),{frame:o,cancel:x}})(),L=(function(){var p,o,x={};function I(F){function Q(G,U){F.postMessage({options:G||{},callback:U})}F.init=function(U){var K=U.transferControlToOffscreen();F.postMessage({canvas:K},[K])},F.fire=function(U,K,ae){if(o)return Q(U,null),o;var me=Math.random().toString(36).slice(2);return o=_(function(we){function Me(Le){Le.data.callback===me&&(delete x[me],F.removeEventListener("message",Me),o=null,P.clear(),ae(),we())}F.addEventListener("message",Me),Q(U,me),x[me]=Me.bind(null,{data:{callback:me}})}),o},F.reset=function(){F.postMessage({reset:!0});for(var U in x)x[U](),delete x[U]}}return function(){if(p)return p;if(!S&&j){var F=["var CONFETTI, SIZE = {}, module = {};","("+f.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{p=new Worker(URL.createObjectURL(new Blob([F])))}catch(Q){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",Q),null}I(p)}return p}})(),W={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function re(p,o){return o?o(p):p}function O(p){return p!=null}function v(p,o,x){return re(p&&O(p[o])?p[o]:W[o],x)}function A(p){return p<0?0:Math.floor(p)}function $(p,o){return Math.floor(Math.random()*(o-p))+p}function pe(p){return parseInt(p,16)}function ge(p){return p.map(ke)}function ke(p){var o=String(p).replace(/[^0-9a-f]/gi,"");return o.length<6&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]),{r:pe(o.substring(0,2)),g:pe(o.substring(2,4)),b:pe(o.substring(4,6))}}function ie(p){var o=v(p,"origin",Object);return o.x=v(o,"x",Number),o.y=v(o,"y",Number),o}function H(p){p.width=document.documentElement.clientWidth,p.height=document.documentElement.clientHeight}function be(p){var o=p.getBoundingClientRect();p.width=o.width,p.height=o.height}function He(p){var o=document.createElement("canvas");return o.style.position="fixed",o.style.top="0px",o.style.left="0px",o.style.pointerEvents="none",o.style.zIndex=p,o}function Be(p,o,x,I,F,Q,G,U,K){p.save(),p.translate(o,x),p.rotate(Q),p.scale(I,F),p.arc(0,0,1,G,U,K),p.restore()}function ht(p){var o=p.angle*(Math.PI/180),x=p.spread*(Math.PI/180);return{x:p.x,y:p.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:p.startVelocity*.5+Math.random()*p.startVelocity,angle2D:-o+(.5*x-Math.random()*x),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:p.color,shape:p.shape,tick:0,totalTicks:p.ticks,decay:p.decay,drift:p.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:p.gravity*3,ovalScalar:.6,scalar:p.scalar,flat:p.flat}}function $e(p,o){o.x+=Math.cos(o.angle2D)*o.velocity+o.drift,o.y+=Math.sin(o.angle2D)*o.velocity+o.gravity,o.velocity*=o.decay,o.flat?(o.wobble=0,o.wobbleX=o.x+10*o.scalar,o.wobbleY=o.y+10*o.scalar,o.tiltSin=0,o.tiltCos=0,o.random=1):(o.wobble+=o.wobbleSpeed,o.wobbleX=o.x+10*o.scalar*Math.cos(o.wobble),o.wobbleY=o.y+10*o.scalar*Math.sin(o.wobble),o.tiltAngle+=.1,o.tiltSin=Math.sin(o.tiltAngle),o.tiltCos=Math.cos(o.tiltAngle),o.random=Math.random()+2);var x=o.tick++/o.totalTicks,I=o.x+o.random*o.tiltCos,F=o.y+o.random*o.tiltSin,Q=o.wobbleX+o.random*o.tiltCos,G=o.wobbleY+o.random*o.tiltSin;if(p.fillStyle="rgba("+o.color.r+", "+o.color.g+", "+o.color.b+", "+(1-x)+")",p.beginPath(),k&&o.shape.type==="path"&&typeof o.shape.path=="string"&&Array.isArray(o.shape.matrix))p.fill(fe(o.shape.path,o.shape.matrix,o.x,o.y,Math.abs(Q-I)*.1,Math.abs(G-F)*.1,Math.PI/10*o.wobble));else if(o.shape.type==="bitmap"){var U=Math.PI/10*o.wobble,K=Math.abs(Q-I)*.1,ae=Math.abs(G-F)*.1,me=o.shape.bitmap.width*o.scalar,we=o.shape.bitmap.height*o.scalar,Me=new DOMMatrix([Math.cos(U)*K,Math.sin(U)*K,-Math.sin(U)*ae,Math.cos(U)*ae,o.x,o.y]);Me.multiplySelf(new DOMMatrix(o.shape.matrix));var Le=p.createPattern(P.transform(o.shape.bitmap),"no-repeat");Le.setTransform(Me),p.globalAlpha=1-x,p.fillStyle=Le,p.fillRect(o.x-me/2,o.y-we/2,me,we),p.globalAlpha=1}else if(o.shape==="circle")p.ellipse?p.ellipse(o.x,o.y,Math.abs(Q-I)*o.ovalScalar,Math.abs(G-F)*o.ovalScalar,Math.PI/10*o.wobble,0,2*Math.PI):Be(p,o.x,o.y,Math.abs(Q-I)*o.ovalScalar,Math.abs(G-F)*o.ovalScalar,Math.PI/10*o.wobble,0,2*Math.PI);else if(o.shape==="star")for(var de=Math.PI/2*3,Ve=4*o.scalar,tt=8*o.scalar,Xe=o.x,ot=o.y,gt=5,qe=Math.PI/gt;gt--;)Xe=o.x+Math.cos(de)*tt,ot=o.y+Math.sin(de)*tt,p.lineTo(Xe,ot),de+=qe,Xe=o.x+Math.cos(de)*Ve,ot=o.y+Math.sin(de)*Ve,p.lineTo(Xe,ot),de+=qe;else p.moveTo(Math.floor(o.x),Math.floor(o.y)),p.lineTo(Math.floor(o.wobbleX),Math.floor(F)),p.lineTo(Math.floor(Q),Math.floor(G)),p.lineTo(Math.floor(I),Math.floor(o.wobbleY));return p.closePath(),p.fill(),o.tick<o.totalTicks}function Re(p,o,x,I,F){var Q=o.slice(),G=p.getContext("2d"),U,K,ae=_(function(me){function we(){U=K=null,G.clearRect(0,0,I.width,I.height),P.clear(),F(),me()}function Me(){S&&!(I.width===b.width&&I.height===b.height)&&(I.width=p.width=b.width,I.height=p.height=b.height),!I.width&&!I.height&&(x(p),I.width=p.width,I.height=p.height),G.clearRect(0,0,I.width,I.height),Q=Q.filter(function(Le){return $e(G,Le)}),Q.length?U=V.frame(Me):we()}U=V.frame(Me),K=we});return{addFettis:function(me){return Q=Q.concat(me),ae},canvas:p,promise:ae,reset:function(){U&&V.cancel(U),K&&K()}}}function X(p,o){var x=!p,I=!!v(o||{},"resize"),F=!1,Q=v(o,"disableForReducedMotion",Boolean),G=j&&!!v(o||{},"useWorker"),U=G?L():null,K=x?H:be,ae=p&&U?!!p.__confetti_initialized:!1,me=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,we;function Me(de,Ve,tt){for(var Xe=v(de,"particleCount",A),ot=v(de,"angle",Number),gt=v(de,"spread",Number),qe=v(de,"startVelocity",Number),At=v(de,"decay",Number),wn=v(de,"gravity",Number),J=v(de,"drift",Number),M=v(de,"colors",ge),Z=v(de,"ticks",Number),Ne=v(de,"shapes"),ze=v(de,"scalar"),Zt=!!v(de,"flat"),$t=ie(de),xt=Xe,zt=[],ll=p.width*$t.x,Qr=p.height*$t.y;xt--;)zt.push(ht({x:ll,y:Qr,angle:ot,spread:gt,startVelocity:qe,color:M[xt%M.length],shape:Ne[$(0,Ne.length)],ticks:Z,decay:At,gravity:wn,drift:J,scalar:ze,flat:Zt}));return we?we.addFettis(zt):(we=Re(p,zt,K,Ve,tt),we.promise)}function Le(de){var Ve=Q||v(de,"disableForReducedMotion",Boolean),tt=v(de,"zIndex",Number);if(Ve&&me)return _(function(qe){qe()});x&&we?p=we.canvas:x&&!p&&(p=He(tt),document.body.appendChild(p)),I&&!ae&&K(p);var Xe={width:p.width,height:p.height};U&&!ae&&U.init(p),ae=!0,U&&(p.__confetti_initialized=!0);function ot(){if(U){var qe={getBoundingClientRect:function(){if(!x)return p.getBoundingClientRect()}};K(qe),U.postMessage({resize:{width:qe.width,height:qe.height}});return}Xe.width=Xe.height=null}function gt(){we=null,I&&(F=!1,h.removeEventListener("resize",ot)),x&&p&&(document.body.contains(p)&&document.body.removeChild(p),p=null,ae=!1)}return I&&!F&&(F=!0,h.addEventListener("resize",ot,!1)),U?U.fire(de,Xe,gt):Me(de,Xe,gt)}return Le.reset=function(){U&&U.reset(),we&&we.reset()},Le}var Se;function xe(){return Se||(Se=X(null,{useWorker:!0,resize:!0})),Se}function fe(p,o,x,I,F,Q,G){var U=new Path2D(p),K=new Path2D;K.addPath(U,new DOMMatrix(o));var ae=new Path2D;return ae.addPath(K,new DOMMatrix([Math.cos(G)*F,Math.sin(G)*F,-Math.sin(G)*Q,Math.cos(G)*Q,x,I])),ae}function B(p){if(!k)throw new Error("path confetti are not supported in this browser");var o,x;typeof p=="string"?o=p:(o=p.path,x=p.matrix);var I=new Path2D(o),F=document.createElement("canvas"),Q=F.getContext("2d");if(!x){for(var G=1e3,U=G,K=G,ae=0,me=0,we,Me,Le=0;Le<G;Le+=2)for(var de=0;de<G;de+=2)Q.isPointInPath(I,Le,de,"nonzero")&&(U=Math.min(U,Le),K=Math.min(K,de),ae=Math.max(ae,Le),me=Math.max(me,de));we=ae-U,Me=me-K;var Ve=10,tt=Math.min(Ve/we,Ve/Me);x=[tt,0,0,tt,-Math.round(we/2+U)*tt,-Math.round(Me/2+K)*tt]}return{type:"path",path:o,matrix:x}}function le(p){var o,x=1,I="#000000",F='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof p=="string"?o=p:(o=p.text,x="scalar"in p?p.scalar:x,F="fontFamily"in p?p.fontFamily:F,I="color"in p?p.color:I);var Q=10*x,G=""+Q+"px "+F,U=new OffscreenCanvas(Q,Q),K=U.getContext("2d");K.font=G;var ae=K.measureText(o),me=Math.ceil(ae.actualBoundingBoxRight+ae.actualBoundingBoxLeft),we=Math.ceil(ae.actualBoundingBoxAscent+ae.actualBoundingBoxDescent),Me=2,Le=ae.actualBoundingBoxLeft+Me,de=ae.actualBoundingBoxAscent+Me;me+=Me+Me,we+=Me+Me,U=new OffscreenCanvas(me,we),K=U.getContext("2d"),K.font=G,K.fillStyle=I,K.fillText(o,Le,de);var Ve=1/x;return{type:"bitmap",bitmap:U.transferToImageBitmap(),matrix:[Ve,0,0,Ve,-me*Ve/2,-we*Ve/2]}}u.exports=function(){return xe().apply(this,arguments)},u.exports.reset=function(){xe().reset()},u.exports.create=X,u.exports.shapeFromPath=B,u.exports.shapeFromText=le})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),ns,!1);const Ap=ns.exports;ns.exports.create;const tu={name:"Alex",wakeTime:"06:30",sleepTime:"22:30",dailyWaterGoalMl:2500,dailyStudyGoalMins:120,weeklyExerciseDaysGoal:4,onboardingCompleted:!0,xp:340,level:3,unlockedBadges:["water_hero","first_step","focus_apprentice"],themeMode:"dark",accentColor:"indigo",notificationsEnabled:!0},ye=(f=0)=>{const h=new Date;return h.setDate(h.getDate()+f),h.toISOString().split("T")[0]},nu=[{id:"h-1",timestamp:new Date(Date.now()-5*3600*1e3).toISOString(),amountMl:500},{id:"h-2",timestamp:new Date(Date.now()-3*3600*1e3).toISOString(),amountMl:250},{id:"h-3",timestamp:new Date(Date.now()-1*3600*1e3).toISOString(),amountMl:500}],ru=[{id:"hab-1",title:"Wake up by 6:30 AM",category:"Health",iconName:"Sun",targetDaysPerWeek:7,color:"#f59e0b",currentStreak:5,bestStreak:12,completedDates:[ye(-1),ye(-2),ye(-3),ye(-4),ye(-5)]},{id:"hab-2",title:"Drink 2.5L Water",category:"Health",iconName:"Droplet",targetDaysPerWeek:7,color:"#3b82f6",currentStreak:3,bestStreak:8,completedDates:[ye(0),ye(-1),ye(-2)]},{id:"hab-3",title:"30-min Exercise",category:"Fitness",iconName:"Activity",targetDaysPerWeek:5,color:"#ef4444",currentStreak:2,bestStreak:6,completedDates:[ye(0),ye(-1)]},{id:"hab-4",title:"Study / Deep Work",category:"Productivity",iconName:"BookOpen",targetDaysPerWeek:6,color:"#8b5cf6",currentStreak:4,bestStreak:9,completedDates:[ye(0),ye(-1),ye(-2),ye(-3)]},{id:"hab-5",title:"Read 15 Pages",category:"Learning",iconName:"BookMarked",targetDaysPerWeek:7,color:"#10b981",currentStreak:6,bestStreak:14,completedDates:[ye(-1),ye(-2),ye(-3),ye(-4),ye(-5),ye(-6)]},{id:"hab-6",title:"10-min Meditation",category:"Mindfulness",iconName:"Smile",targetDaysPerWeek:7,color:"#ec4899",currentStreak:1,bestStreak:5,completedDates:[ye(0)]},{id:"hab-7",title:"Posture & Stretching",category:"Health",iconName:"Zap",targetDaysPerWeek:7,color:"#06b6d4",currentStreak:0,bestStreak:4,completedDates:[ye(-2)]},{id:"hab-8",title:"Sleep by 10:30 PM",category:"Health",iconName:"Moon",targetDaysPerWeek:7,color:"#6366f1",currentStreak:2,bestStreak:7,completedDates:[ye(-1),ye(-2)]}],iu=[{id:"t-1",title:"Finish Mathematics Problem Set",description:"Complete questions 1 to 15 in Chapter 4",priority:"high",category:"study",dueDate:ye(),dueTime:"16:00",completed:!1,estimatedMins:60},{id:"t-2",title:"Review Neuroscience Daily Card",description:"Take quick notes on neuroplasticity concepts",priority:"medium",category:"personal",dueDate:ye(),dueTime:"18:30",completed:!0,completedAt:ye(),estimatedMins:15},{id:"t-3",title:"Evening 5km Jog or Walk",description:"Keep steady pace in the park",priority:"medium",category:"health",dueDate:ye(),dueTime:"17:30",completed:!1,estimatedMins:45},{id:"t-4",title:"Organize Weekly Study Schedule",description:"Block out exam prep hours for next week",priority:"urgent",category:"study",dueDate:ye(1),dueTime:"10:00",completed:!1,estimatedMins:30},{id:"t-5",title:"Hydration Target Check-in",description:"Log afternoon water goal",priority:"low",category:"health",dueDate:ye(),dueTime:"14:00",completed:!0,completedAt:ye(),estimatedMins:5}],lu=[{id:"sub-1",name:"Mathematics & Calculus",color:"#6366f1",targetMinsPerWeek:300},{id:"sub-2",name:"Computer Science & AI",color:"#06b6d4",targetMinsPerWeek:420},{id:"sub-3",name:"Physics & General Science",color:"#f59e0b",targetMinsPerWeek:240},{id:"sub-4",name:"Language & Communication",color:"#10b981",targetMinsPerWeek:180}],au=[{id:"ss-1",subjectId:"sub-2",subjectName:"Computer Science & AI",durationMins:45,notes:"Mastered React state optimization & custom hooks.",timestamp:new Date(Date.now()-4*3600*1e3).toISOString()},{id:"ss-2",subjectId:"sub-1",subjectName:"Mathematics & Calculus",durationMins:35,notes:"Solved 8 derivative integration problems.",timestamp:new Date(Date.now()-2*3600*1e3).toISOString()}],su=[{id:"w-1",title:"Morning Cardio & Jog",category:"running",durationMins:25,caloriesBurned:220,distanceKm:3.2,steps:4100,completedAt:new Date(Date.now()-8*3600*1e3).toISOString()}],ou=[{id:"sl-1",date:ye(0),bedtime:"22:45",wakeTime:"06:30",durationHours:7.75,qualityRating:4,notes:"Felt refreshed after 10-min meditation before bed."},{id:"sl-2",date:ye(-1),bedtime:"23:00",wakeTime:"06:35",durationHours:7.58,qualityRating:4,notes:"Slept continuously."},{id:"sl-3",date:ye(-2),bedtime:"22:30",wakeTime:"06:30",durationHours:8,qualityRating:5,notes:"Deep restful sleep."}],cu=[{id:"j-1",date:ye(0),mood:"great",energyLevel:8,stressLevel:3,gratitude:"Grateful for good coffee, clear morning focus, and staying consistent with exercise.",whatWentWell:"Completed my study goals ahead of time and hit 1,250ml water before noon.",couldImprove:"Avoid checking phone notifications during deep work sessions.",whatILearned:"Neuroplasticity speeds up when learning is followed by brief relaxation breaks.",tomorrowPriority:"Conquer the advanced calculus practice set early in the morning."}],uu=[{id:"tl-1",time:"06:30",title:"Wake Up & Sunlight Exposure",category:"routine",durationMins:15,completed:!0,isRecurring:!0},{id:"tl-2",time:"06:45",title:"Hydrate (500ml) & Morning Stretch",category:"health",durationMins:15,completed:!0,isRecurring:!0},{id:"tl-3",time:"07:00",title:"Morning Workout / Jog",category:"fitness",durationMins:30,completed:!0,isRecurring:!0},{id:"tl-4",time:"08:00",title:"Nutritious Breakfast",category:"meal",durationMins:45,completed:!0,isRecurring:!0},{id:"tl-5",time:"09:00",title:"Deep Work: Computer Science Session 1",category:"study",durationMins:90,completed:!0,isRecurring:!0},{id:"tl-6",time:"11:00",title:"Hydration & Walk Break",category:"health",durationMins:15,completed:!0,isRecurring:!0},{id:"tl-7",time:"13:00",title:"Healthy Lunch & Relaxation",category:"meal",durationMins:60,completed:!1,isRecurring:!0},{id:"tl-8",time:"15:00",title:"Study Session: Mathematics Problem Solving",category:"study",durationMins:60,completed:!1,isRecurring:!0},{id:"tl-9",time:"17:30",title:"Evening Walk / Outdoor Sport",category:"fitness",durationMins:45,completed:!1,isRecurring:!0},{id:"tl-10",time:"19:00",title:"Personal Reading & Growth Lesson",category:"leisure",durationMins:30,completed:!1,isRecurring:!0},{id:"tl-11",time:"21:30",title:"Daily Reflection & Journaling",category:"routine",durationMins:15,completed:!1,isRecurring:!0},{id:"tl-12",time:"22:30",title:"Wind Down & Sleep",category:"routine",durationMins:30,completed:!1,isRecurring:!0}],du=[{id:"rem-1",title:"Drink a fresh glass of water",time:"10:00",type:"water",recurringDays:[0,1,2,3,4,5,6],enabled:!0},{id:"rem-2",title:"Time for 10-minute focus break & stretch",time:"11:30",type:"stretch",recurringDays:[1,2,3,4,5],enabled:!0},{id:"rem-3",title:"Start afternoon Focus Study session",time:"15:00",type:"study",recurringDays:[1,2,3,4,5],enabled:!0},{id:"rem-4",title:"Prepare for wind-down & screen-free sleep",time:"22:00",type:"sleep",recurringDays:[0,1,2,3,4,5,6],enabled:!0}],Fp=[{id:"ins-1",category:"Neuroscience",title:"The 20-Minute Focus Curve & NSDR",content:"Your brain operates in 90-minute ultradian cycles. Taking a 5-10 minute Non-Sleep Deep Rest (NSDR) break doubles retention and restores dopamine reserves.",coolFact:"Just 10 minutes of NSDR or eyes-closed quiet resting accelerates motor and cognitive skill acquisition by 300%.",whyItMatters:"Working continuously without short breaks degrades decision-making quality by over 40% after 2 hours.",source:"Stanford Neuroscience / Dr. Andrew Huberman"},{id:"ins-2",category:"Human Body",title:"Morning Sunlight & Circadian Rhythm",content:"Viewing natural morning light within 30-60 minutes of waking triggers a healthy cortisol spike that boosts mood, alertness, and sets your night-time sleep timer.",coolFact:"Sunlight contains millions of lux units compared to indoor lights, activating melanopsin retinal cells directly linked to your brain’s master clock.",whyItMatters:"Better daytime energy directly improves night-time sleep quality without sleep aids.",source:"Journal of Biological Rhythms"},{id:"ins-3",category:"Psychology",title:"The 2-Minute Action Rule",content:"If a self-improvement micro-task takes less than two minutes (drinking a glass of water, placing your shoes by the door), do it instantly.",coolFact:"Action precedes motivation, not the other way around. Executing micro-actions releases immediate dopamine.",whyItMatters:"Overcoming friction in tiny steps eliminates procrastination loops.",source:"Atomic Habits / James Clear"},{id:"ins-4",category:"Nutrition",title:"Hydration and Brain Performance",content:"Even a subtle 1-2% drop in body hydration reduces cognitive focus, short-term memory, and processing speed.",coolFact:"The human brain is roughly 73% water. Hydrating first thing in the morning replaces overnight fluid loss.",whyItMatters:"Drinking 500ml water immediately upon waking increases metabolic rate by up to 30%.",source:"Journal of Nutrition & Physiological Reviews"}],pu=[{id:"ch-1",category:"Communication",title:"Active Listening Warmup",description:"In your next conversation today, listen completely without interrupting or planning your reply until they finish.",completedToday:!0,streak:3},{id:"ch-2",category:"Confidence",title:"Eye Contact Challenge",description:"Maintain warm, natural eye contact during greetings today.",completedToday:!1,streak:1},{id:"ch-3",category:"Discipline",title:"No Phone First 30 Mins",description:"Avoid social media or email for the first 30 minutes after waking up.",completedToday:!0,streak:4},{id:"ch-4",category:"Productivity",title:"Single-Tasking Power Block",description:"Work on one priority task for 25 continuous minutes with zero browser tab switching.",completedToday:!1,streak:2},{id:"ch-5",category:"Emotional Intelligence",title:"Gratitude Reflection",description:"Write down 3 specific things you are genuinely thankful for today.",completedToday:!0,streak:5}],fu=[{id:"water_hero",title:"Hydration Hero",description:"Log 2,500ml water in a single day",icon:"Droplet",unlocked:!0},{id:"first_step",title:"Day 1 Champion",description:"Complete your first habit on Life OS",icon:"Award",unlocked:!0},{id:"focus_apprentice",title:"Focus Apprentice",description:"Complete a 45+ minute study session",icon:"Clock",unlocked:!0},{id:"workout_warrior",title:"7-Day Workout Streak",description:"Log workouts on 7 consecutive days",icon:"Flame",unlocked:!1},{id:"scholar_master",title:"10-Hour Study Week",description:"Log 10 total hours of deep study in a single week",icon:"BookOpen",unlocked:!1},{id:"zen_mind",title:"Inner Calm",description:"Log 5 days of mood reflections & meditation",icon:"Smile",unlocked:!1}];async function Wp(){return"Notification"in window?Notification.permission==="granted"?!0:Notification.permission!=="denied"?await Notification.requestPermission()==="granted":!1:(console.log("Notifications not supported in this browser environment."),!1)}function Hp(f,h){if("Notification"in window&&Notification.permission==="granted")try{new Notification(f,{icon:"/favicon.svg",badge:"/favicon.svg",...h})}catch(u){console.warn("Could not trigger notification:",u)}}const ku=D.createContext(void 0),Za="lifeos_app_state_v1",Bp=({children:f})=>{const[h,u]=D.useState("home"),[S,b]=D.useState(!1),[j,k]=D.useState(tu),[N,C]=D.useState(nu),[_,P]=D.useState(ru),[V,L]=D.useState(iu),[W,re]=D.useState(lu),[O,v]=D.useState(au),[A,$]=D.useState(su),[pe,ge]=D.useState(ou),[ke,ie]=D.useState(cu),[H,be]=D.useState(uu),[He,Be]=D.useState(du),[ht]=D.useState(Fp),[$e,Re]=D.useState(pu),[X,Se]=D.useState(fu);D.useEffect(()=>{try{const J=localStorage.getItem(Za);if(J){const M=JSON.parse(J);M.profile&&k(M.profile),M.hydrationLogs&&C(M.hydrationLogs),M.habits&&P(M.habits),M.tasks&&L(M.tasks),M.subjects&&re(M.subjects),M.studySessions&&v(M.studySessions),M.workouts&&$(M.workouts),M.sleepLogs&&ge(M.sleepLogs),M.journalEntries&&ie(M.journalEntries),M.timeline&&be(M.timeline),M.reminders&&Be(M.reminders),M.challenges&&Re(M.challenges),M.badges&&Se(M.badges)}}catch(J){console.warn("Failed to load local state:",J)}},[]),D.useEffect(()=>{try{const J={profile:j,hydrationLogs:N,habits:_,tasks:V,subjects:W,studySessions:O,workouts:A,sleepLogs:pe,journalEntries:ke,timeline:H,reminders:He,challenges:$e,badges:X};localStorage.setItem(Za,JSON.stringify(J))}catch(J){console.warn("Failed to save state:",J)}},[j,N,_,V,W,O,A,pe,ke,H,He,$e,X]);const xe=()=>{try{Ap({particleCount:45,spread:60,origin:{y:.8}})}catch{}},fe=J=>{k(M=>{const Z=M.xp+J,Ne=Math.floor(Z/100)+1;return Ne>M.level&&(Hp("🎉 Level Up!",{body:`Congratulations ${M.name}! You reached Level ${Ne} on Life OS!`}),xe()),{...M,xp:Z,level:Ne}})},B=J=>{k(M=>({...M,...J}))},le=J=>{const M={id:"h-"+Date.now(),timestamp:new Date().toISOString(),amountMl:J};C(Ne=>[M,...Ne]),fe(10);const Z=new Date().toISOString().split("T")[0];P(Ne=>Ne.map(ze=>ze.iconName==="Droplet"&&!ze.completedDates.includes(Z)?{...ze,currentStreak:ze.currentStreak+1,bestStreak:Math.max(ze.bestStreak,ze.currentStreak+1),completedDates:[...ze.completedDates,Z]}:ze))},p=(J,M)=>{const Z=M||new Date().toISOString().split("T")[0];P(Ne=>Ne.map(ze=>{if(ze.id===J){const Zt=ze.completedDates.includes(Z);let $t,xt=ze.currentStreak;return Zt?($t=ze.completedDates.filter(zt=>zt!==Z),xt=Math.max(0,ze.currentStreak-1)):($t=[...ze.completedDates,Z],xt=ze.currentStreak+1,fe(20),xe()),{...ze,completedDates:$t,currentStreak:xt,bestStreak:Math.max(ze.bestStreak,xt)}}return ze}))},o=J=>{const M={...J,id:"hab-"+Date.now(),currentStreak:0,bestStreak:0,completedDates:[]};P(Z=>[...Z,M])},x=J=>{P(M=>M.filter(Z=>Z.id!==J))},I=J=>{const M={...J,id:"t-"+Date.now(),completed:!1};L(Z=>[M,...Z])},F=J=>{L(M=>M.map(Z=>{if(Z.id===J){const Ne=!Z.completed;return Ne&&(fe(15),xe()),{...Z,completed:Ne,completedAt:Ne?new Date().toISOString().split("T")[0]:void 0}}return Z}))},Q=J=>{L(M=>M.filter(Z=>Z.id!==J))},G=J=>{const M={...J,id:"w-"+Date.now(),completedAt:new Date().toISOString()};$(Z=>[M,...Z]),fe(30),xe()},U=J=>{$(M=>M.filter(Z=>Z.id!==J))},K=J=>{const M={...J,id:"ss-"+Date.now(),timestamp:new Date().toISOString()};v(Z=>[M,...Z]),fe(Math.round(J.durationMins*.8)),xe()},ae=J=>{const M={...J,id:"sub-"+Date.now()};re(Z=>[...Z,M])},me=J=>{const M={...J,id:"sl-"+Date.now()};ge(Z=>[M,...Z.filter(Ne=>Ne.date!==J.date)]),fe(25)},we=J=>{const M={...J,id:"j-"+Date.now()};ie(Z=>[M,...Z.filter(Ne=>Ne.date!==J.date)]),fe(25),xe()},Me=J=>{const M={...J,id:"tl-"+Date.now(),completed:!1};be(Z=>[...Z,M].sort((Ne,ze)=>Ne.time.localeCompare(ze.time)))},Le=J=>{be(M=>M.map(Z=>Z.id===J?{...Z,completed:!Z.completed}:Z))},de=J=>{be(M=>M.filter(Z=>Z.id!==J))},Ve=()=>{const J=[{id:"smart-1",time:j.wakeTime||"06:30",title:"Wake Up & Sunlight Hydration",category:"routine",durationMins:20,completed:!1,isRecurring:!0},{id:"smart-2",time:"07:00",title:"Morning Exercise / Stretching",category:"fitness",durationMins:30,completed:!1,isRecurring:!0},{id:"smart-3",time:"08:00",title:"Healthy Breakfast",category:"meal",durationMins:40,completed:!1,isRecurring:!0},{id:"smart-4",time:"09:00",title:"Deep Work Focus Block 1",category:"study",durationMins:90,completed:!1,isRecurring:!0},{id:"smart-5",time:"11:00",title:"Hydration & Movement Break",category:"health",durationMins:15,completed:!1,isRecurring:!0},{id:"smart-6",time:"13:00",title:"Lunch & Relax",category:"meal",durationMins:60,completed:!1,isRecurring:!0},{id:"smart-7",time:"15:00",title:"Afternoon Study & Priority Tasks",category:"study",durationMins:90,completed:!1,isRecurring:!0},{id:"smart-8",time:"17:30",title:"Outdoor Walk / Social Challenge",category:"fitness",durationMins:45,completed:!1,isRecurring:!0},{id:"smart-9",time:"19:30",title:"Dinner & Leisure",category:"meal",durationMins:60,completed:!1,isRecurring:!0},{id:"smart-10",time:"21:00",title:"Reading & Daily Reflection",category:"leisure",durationMins:30,completed:!1,isRecurring:!0},{id:"smart-11",time:j.sleepTime||"22:30",title:"Wind Down & Sleep",category:"routine",durationMins:30,completed:!1,isRecurring:!0}];be(J),xe()},tt=J=>{const M={...J,id:"rem-"+Date.now()};Be(Z=>[...Z,M])},Xe=J=>{Be(M=>M.map(Z=>Z.id===J?{...Z,enabled:!Z.enabled}:Z))},ot=J=>{Be(M=>M.filter(Z=>Z.id!==J))},gt=J=>{Re(M=>M.map(Z=>{if(Z.id===J){const Ne=!Z.completedToday;return Ne&&(fe(25),xe()),{...Z,completedToday:Ne,streak:Ne?Z.streak+1:Math.max(0,Z.streak-1)}}return Z}))},qe=()=>{localStorage.removeItem(Za),k(tu),C(nu),P(ru),L(iu),re(lu),v(au),$(su),ge(ou),ie(cu),be(uu),Be(du),Re(pu),Se(fu)},At=()=>JSON.stringify({profile:j,hydrationLogs:N,habits:_,tasks:V,subjects:W,studySessions:O,workouts:A,sleepLogs:pe,journalEntries:ke,timeline:H,reminders:He,challenges:$e,badges:X},null,2),wn=J=>{try{const M=JSON.parse(J);return M.profile&&k(M.profile),M.hydrationLogs&&C(M.hydrationLogs),M.habits&&P(M.habits),M.tasks&&L(M.tasks),M.subjects&&re(M.subjects),M.studySessions&&v(M.studySessions),M.workouts&&$(M.workouts),M.sleepLogs&&ge(M.sleepLogs),M.journalEntries&&ie(M.journalEntries),M.timeline&&be(M.timeline),M.reminders&&Be(M.reminders),M.challenges&&Re(M.challenges),M.badges&&Se(M.badges),!0}catch{return!1}};return i.jsx(ku.Provider,{value:{profile:j,activeTab:h,setActiveTab:u,hydrationLogs:N,habits:_,tasks:V,subjects:W,studySessions:O,workouts:A,sleepLogs:pe,journalEntries:ke,timeline:H,reminders:He,insights:ht,challenges:$e,badges:X,updateProfile:B,addHydration:le,toggleHabit:p,createHabit:o,deleteHabit:x,addTask:I,toggleTask:F,deleteTask:Q,logWorkout:G,deleteWorkout:U,logStudySession:K,addSubject:ae,logSleep:me,saveJournalEntry:we,addTimelineActivity:Me,toggleTimelineActivity:Le,deleteTimelineActivity:de,generateSmartSchedule:Ve,addReminder:tt,toggleReminder:Xe,deleteReminder:ot,toggleChallenge:gt,addXP:fe,resetAllData:qe,exportDataJSON:At,importDataJSON:wn,quickAddOpen:S,setQuickAddOpen:b},children:f})},Te=()=>{const f=D.useContext(ku);if(!f)throw new Error("useApp must be used within AppProvider");return f};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=f=>f.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),wu=(...f)=>f.filter((h,u,S)=>!!h&&h.trim()!==""&&S.indexOf(h)===u).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $p={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=D.forwardRef(({color:f="currentColor",size:h=24,strokeWidth:u=2,absoluteStrokeWidth:S,className:b="",children:j,iconNode:k,...N},C)=>D.createElement("svg",{ref:C,...$p,width:h,height:h,stroke:f,strokeWidth:S?Number(u)*24/Number(h):u,className:wu("lucide",b),...N},[...k.map(([_,P])=>D.createElement(_,P)),...Array.isArray(j)?j:[j]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=(f,h)=>{const u=D.forwardRef(({className:S,...b},j)=>D.createElement(Vp,{ref:j,iconNode:h,className:wu(`lucide-${Up(f)}`,S),...b}));return u.displayName=`${f}`,u};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rs=ue("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kn=ue("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ju=ue("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bu=ue("Bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const is=ue("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qp=ue("Book",[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=ue("Bookmark",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=ue("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=ue("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ar=ue("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Su=ue("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rn=ue("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nl=ue("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=ue("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jp=ue("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=ue("Droplet",[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",key:"c7niix"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=ue("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $r=ue("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=ue("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=ue("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rl=ue("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tf=ue("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=ue("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ls=ue("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=ue("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rf=ue("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lf=ue("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const af=ue("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=ue("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const of=ue("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const es=ue("Smile",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9",key:"yxxnd0"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9",key:"1p4y9e"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vr=ue("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const il=ue("SquareCheckBig",[["path",{d:"M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5",key:"1uzm8b"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mu=ue("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nu=ue("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cu=ue("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cf=ue("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uf=ue("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mu=ue("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=ue("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const as=ue("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const df=ue("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),pf=({onClose:f})=>{const{reminders:h,toggleReminder:u,profile:S,updateProfile:b}=Te(),j=async()=>{await Wp()&&b({notificationsEnabled:!0})};return i.jsx("div",{className:"notification-overlay",onClick:f,children:i.jsxs("div",{className:"notification-drawer glass-card animate-fade-in",onClick:k=>k.stopPropagation(),children:[i.jsxs("div",{className:"drawer-header",children:[i.jsxs("div",{className:"title-area",children:[i.jsx(bu,{size:20,className:"text-accent"}),i.jsx("h3",{children:"Notification Center"})]}),i.jsx("button",{className:"btn-icon",onClick:f,children:i.jsx(as,{size:18})})]}),!S.notificationsEnabled&&i.jsxs("div",{className:"permission-banner",children:[i.jsx(zu,{size:24}),i.jsxs("div",{className:"banner-text",children:[i.jsx("h4",{children:"Enable Push Alerts"}),i.jsx("p",{children:"Get subtle sound and pop-up reminders for water, study, and stretch breaks."})]}),i.jsx("button",{className:"btn btn-primary btn-sm",onClick:j,children:"Enable"})]}),i.jsxs("div",{className:"drawer-body",children:[i.jsx("h4",{className:"section-subtitle",children:"Active Schedule Reminders"}),h.length===0?i.jsxs("div",{className:"empty-state",children:[i.jsx(nl,{size:32}),i.jsx("p",{children:"No active reminders set."})]}):i.jsx("div",{className:"reminder-list",children:h.map(k=>i.jsxs("div",{className:`reminder-item ${k.enabled?"active":"disabled"}`,children:[i.jsxs("div",{className:"reminder-info",children:[i.jsx("span",{className:"reminder-time",children:k.time}),i.jsx("span",{className:"reminder-title",children:k.title})]}),i.jsx("button",{className:`toggle-switch ${k.enabled?"on":"off"}`,onClick:()=>u(k.id),children:i.jsx(Rn,{size:16})})]},k.id))})]}),i.jsx("style",{children:`
          .notification-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(4px);
            z-index: 100;
            display: flex;
            justify-content: flex-end;
          }

          .notification-drawer {
            width: 100%;
            max-width: 380px;
            height: 100%;
            background: var(--bg-surface);
            border-left: 1px solid var(--border-color);
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 16px;
            overflow-y: auto;
          }

          .drawer-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .title-area {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .title-area h3 {
            font-size: 1.1rem;
            font-weight: 700;
          }

          .permission-banner {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            border-radius: var(--radius-md);
            background: var(--accent-glow);
            border: 1px solid var(--accent-primary);
          }

          .banner-text h4 {
            font-size: 0.85rem;
            font-weight: 700;
          }

          .banner-text p {
            font-size: 0.75rem;
            color: var(--text-secondary);
          }

          .section-subtitle {
            font-size: 0.8rem;
            font-weight: 700;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 10px;
          }

          .reminder-list {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .reminder-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
          }

          .reminder-item.disabled {
            opacity: 0.5;
          }

          .reminder-info {
            display: flex;
            flex-direction: column;
          }

          .reminder-time {
            font-size: 0.75rem;
            font-weight: 700;
            color: var(--accent-primary);
          }

          .reminder-title {
            font-size: 0.88rem;
            font-weight: 600;
          }

          .toggle-switch {
            background: transparent;
            border: none;
            cursor: pointer;
            color: var(--text-muted);
          }

          .toggle-switch.on {
            color: var(--accent-primary);
          }

          .empty-state {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            padding: 40px 0;
            color: var(--text-muted);
          }
        `})]})})},ff=()=>{const{profile:f,setQuickAddOpen:h,habits:u}=Te(),{isDark:S,setThemeMode:b}=vu(),[j,k]=D.useState(!1),N=()=>{const P=new Date().getHours();return P<12?"Good morning":P<17?"Good afternoon":"Good evening"},C=new Date().toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}),_=Math.max(...u.map(P=>P.currentStreak),0);return i.jsxs("header",{className:"app-header",children:[i.jsx("div",{className:"header-left",children:i.jsxs("div",{className:"greeting-text",children:[i.jsxs("h1",{children:[N(),", ",f.name," 👋"]}),i.jsx("span",{className:"date-subtext",children:C})]})}),i.jsxs("div",{className:"header-right",children:[i.jsxs("div",{className:"level-pill",title:`${f.xp} XP total. ${100-f.xp%100} XP to next level`,children:[i.jsx(ju,{size:16,className:"level-icon"}),i.jsxs("span",{children:["Lvl ",f.level]})]}),i.jsxs("div",{className:"streak-pill",title:`${_} day top habit streak!`,children:[i.jsx($r,{size:16,className:"flame-icon"}),i.jsxs("span",{children:[_,"d"]})]}),i.jsxs("button",{className:"btn btn-primary quick-add-btn",onClick:()=>h(!0),title:"Quick Log",children:[i.jsx(It,{size:18}),i.jsx("span",{className:"btn-label",children:"Quick Log"})]}),i.jsx("button",{className:"btn-icon",onClick:()=>k(!0),title:"Notifications",children:i.jsx(bu,{size:18})}),i.jsx("button",{className:"btn-icon",onClick:()=>b(S?"light":"dark"),title:"Toggle Theme",children:S?i.jsx(Nu,{size:18}):i.jsx(rl,{size:18})})]}),j&&i.jsx(pf,{onClose:()=>k(!1)}),i.jsx("style",{children:`
        .app-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--glass-border);
          position: sticky;
          top: 0;
          z-index: 30;
        }

        .header-left .greeting-text h1 {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .header-left .date-subtext {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .level-pill, .streak-pill {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 700;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
        }

        .level-pill {
          color: var(--accent-primary);
        }
        .level-icon {
          color: var(--accent-primary);
        }

        .streak-pill {
          color: #f97316;
        }
        .flame-icon {
          color: #f97316;
        }

        .quick-add-btn .btn-label {
          display: none;
        }

        @media (min-width: 640px) {
          .quick-add-btn .btn-label {
            display: inline;
          }
          .header-left .greeting-text h1 {
            font-size: 1.4rem;
          }
        }
      `})]})},hu=[{id:"home",label:"Home",icon:Zp},{id:"timeline",label:"Plan",icon:qp},{id:"study",label:"Study",icon:is},{id:"grow",label:"Grow",icon:Yp},{id:"analytics",label:"Progress",icon:Kp}],mf=[{id:"hydration",label:"Water",icon:Ot},{id:"fitness",label:"Exercise",icon:rs},{id:"tasks",label:"Tasks",icon:il},{id:"habits",label:"Habits",icon:es},{id:"sleep",label:"Sleep",icon:rl},{id:"journal",label:"Journal",icon:es},{id:"learn",label:"Learn",icon:Qp},{id:"profile",label:"Profile",icon:Mu}],hf=()=>{const{activeTab:f,setActiveTab:h}=Te();return i.jsxs(i.Fragment,{children:[i.jsxs("aside",{className:"desktop-sidebar",children:[i.jsxs("div",{className:"sidebar-logo",children:[i.jsx("div",{className:"logo-icon",children:"✨"}),i.jsxs("div",{className:"logo-text",children:[i.jsx("h2",{children:"Life OS"}),i.jsx("span",{children:"Daily Companion"})]})]}),i.jsxs("nav",{className:"sidebar-nav",children:[i.jsx("div",{className:"nav-section-title",children:"MAIN"}),hu.map(u=>{const S=u.icon,b=f===u.id;return i.jsxs("button",{className:`sidebar-link ${b?"active":""}`,onClick:()=>h(u.id),children:[i.jsx(S,{size:20}),i.jsx("span",{children:u.label})]},u.id)}),i.jsx("div",{className:"nav-section-title",style:{marginTop:"16px"},children:"TRACK & IMPROVE"}),mf.map(u=>{const S=u.icon,b=f===u.id;return i.jsxs("button",{className:`sidebar-link ${b?"active":""}`,onClick:()=>h(u.id),children:[i.jsx(S,{size:18}),i.jsx("span",{children:u.label})]},u.id)})]})]}),i.jsx("nav",{className:"mobile-bottom-nav",children:hu.map(u=>{const S=u.icon,b=f===u.id;return i.jsxs("button",{className:`mobile-nav-btn ${b?"active":""}`,onClick:()=>h(u.id),children:[i.jsx(S,{size:22}),i.jsx("span",{children:u.label})]},u.id)})}),i.jsx("style",{children:`
        /* Desktop Sidebar Styles */
        .desktop-sidebar {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 240px;
          background: var(--bg-surface);
          border-right: 1px solid var(--border-color);
          padding: 24px 16px;
          flex-direction: column;
          z-index: 40;
          overflow-y: auto;
        }

        @media (min-width: 768px) {
          .desktop-sidebar {
            display: flex;
          }
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 8px 24px 8px;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 16px;
        }

        .logo-icon {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-md);
          background: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          color: #fff;
          box-shadow: 0 4px 12px var(--accent-glow);
        }

        .logo-text h2 {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.1;
        }

        .logo-text span {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .nav-section-title {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          padding: 0 12px 6px 12px;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: var(--radius-md);
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .sidebar-link:hover {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .sidebar-link.active {
          background: var(--accent-primary);
          color: #ffffff;
          box-shadow: 0 4px 12px var(--accent-glow);
        }

        /* Mobile Bottom Nav Styles */
        .mobile-bottom-nav {
          display: flex;
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          height: 65px;
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-top: 1px solid var(--glass-border);
          justify-content: space-around;
          align-items: center;
          z-index: 50;
          padding-bottom: env(safe-area-inset-bottom);
        }

        @media (min-width: 768px) {
          .mobile-bottom-nav {
            display: none;
          }
        }

        .mobile-nav-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          padding: 6px 12px;
          border-radius: var(--radius-md);
          transition: color var(--transition-fast), transform var(--transition-fast);
        }

        .mobile-nav-btn.active {
          color: var(--accent-primary);
          font-weight: 700;
        }

        .mobile-nav-btn:active {
          transform: scale(0.92);
        }
      `})]})},gf=()=>{const{quickAddOpen:f,setQuickAddOpen:h,addHydration:u,addTask:S,habits:b,toggleHabit:j,setActiveTab:k}=Te(),[N,C]=D.useState("water"),[_,P]=D.useState(""),[V,L]=D.useState("medium");if(!f)return null;const W=O=>{u(O),h(!1)},re=O=>{O.preventDefault(),_.trim()&&(S({title:_.trim(),priority:V,category:"general",dueDate:new Date().toISOString().split("T")[0]}),P(""),h(!1))};return i.jsx("div",{className:"modal-overlay",onClick:()=>h(!1),children:i.jsxs("div",{className:"modal-content glass-card animate-fade-in",onClick:O=>O.stopPropagation(),children:[i.jsxs("div",{className:"modal-header",children:[i.jsx("h3",{children:"Quick Log"}),i.jsx("button",{className:"btn-icon",onClick:()=>h(!1),children:i.jsx(as,{size:18})})]}),i.jsxs("div",{className:"quick-tabs",children:[i.jsxs("button",{className:`quick-tab ${N==="water"?"active":""}`,onClick:()=>C("water"),children:[i.jsx(Ot,{size:16}),i.jsx("span",{children:"Water"})]}),i.jsxs("button",{className:`quick-tab ${N==="task"?"active":""}`,onClick:()=>C("task"),children:[i.jsx(il,{size:16}),i.jsx("span",{children:"New Task"})]}),i.jsxs("button",{className:`quick-tab ${N==="habit"?"active":""}`,onClick:()=>C("habit"),children:[i.jsx(It,{size:16}),i.jsx("span",{children:"Habits"})]})]}),N==="water"&&i.jsxs("div",{className:"quick-body",children:[i.jsx("p",{className:"quick-desc",children:"Log your water intake in one tap:"}),i.jsxs("div",{className:"water-grid",children:[i.jsxs("button",{className:"btn btn-secondary water-opt",onClick:()=>W(250),children:[i.jsx(Ot,{size:20,className:"text-blue"}),i.jsx("span",{children:"+250 ml"}),i.jsx("small",{children:"Glass"})]}),i.jsxs("button",{className:"btn btn-secondary water-opt",onClick:()=>W(500),children:[i.jsx(Ot,{size:24,className:"text-blue"}),i.jsx("span",{children:"+500 ml"}),i.jsx("small",{children:"Bottle"})]}),i.jsxs("button",{className:"btn btn-secondary water-opt",onClick:()=>W(750),children:[i.jsx(Ot,{size:28,className:"text-blue"}),i.jsx("span",{children:"+750 ml"}),i.jsx("small",{children:"Tumbler"})]})]})]}),N==="task"&&i.jsxs("form",{className:"quick-body",onSubmit:re,children:[i.jsx("input",{type:"text",className:"quick-input",placeholder:"What do you need to accomplish today?",value:_,onChange:O=>P(O.target.value),autoFocus:!0}),i.jsxs("div",{className:"priority-selector",children:[i.jsx("label",{children:"Priority Level:"}),i.jsx("div",{className:"priority-options",children:["low","medium","high","urgent"].map(O=>i.jsx("button",{type:"button",className:`priority-btn ${O} ${V===O?"selected":""}`,onClick:()=>L(O),children:O.toUpperCase()},O))})]}),i.jsx("button",{type:"submit",className:"btn btn-primary",style:{width:"100%",marginTop:"8px"},children:"Add Task"})]}),N==="habit"&&i.jsxs("div",{className:"quick-body",children:[i.jsx("p",{className:"quick-desc",children:"Check off today's habits:"}),i.jsx("div",{className:"habit-list-quick",children:b.slice(0,6).map(O=>{const v=O.completedDates.includes(new Date().toISOString().split("T")[0]);return i.jsxs("div",{className:`habit-item-quick ${v?"done":""}`,onClick:()=>j(O.id),children:[i.jsx("span",{className:"h-title",children:O.title}),i.jsxs("span",{className:"h-streak",children:["🔥 ",O.currentStreak,"d"]})]},O.id)})})]}),i.jsxs("div",{className:"modal-footer-nav",children:[i.jsxs("button",{className:"link-btn",onClick:()=>{h(!1),k("study")},children:[i.jsx(is,{size:14})," Start Study Session"]}),i.jsxs("button",{className:"link-btn",onClick:()=>{h(!1),k("fitness")},children:[i.jsx(rs,{size:14})," Log Workout"]})]}),i.jsx("style",{children:`
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.6);
            backdrop-filter: blur(4px);
            z-index: 90;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
          }

          .modal-content {
            width: 100%;
            max-width: 440px;
            background: var(--bg-surface);
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .modal-header h3 {
            font-size: 1.2rem;
            font-weight: 800;
          }

          .quick-tabs {
            display: flex;
            gap: 8px;
            background: var(--bg-secondary);
            padding: 4px;
            border-radius: var(--radius-md);
          }

          .quick-tab {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 8px;
            border: none;
            border-radius: var(--radius-sm);
            background: transparent;
            color: var(--text-secondary);
            font-weight: 600;
            font-size: 0.82rem;
            cursor: pointer;
          }

          .quick-tab.active {
            background: var(--bg-surface);
            color: var(--text-primary);
            box-shadow: var(--shadow-sm);
          }

          .quick-desc {
            font-size: 0.85rem;
            color: var(--text-secondary);
            margin-bottom: 12px;
          }

          .water-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
          }

          .water-opt {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
            padding: 16px 8px;
          }

          .text-blue {
            color: #3b82f6;
          }

          .quick-input {
            width: 100%;
            padding: 12px 14px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            font-size: 0.95rem;
            outline: none;
            margin-bottom: 12px;
          }

          .quick-input:focus {
            border-color: var(--accent-primary);
          }

          .priority-selector label {
            font-size: 0.8rem;
            font-weight: 600;
            color: var(--text-secondary);
          }

          .priority-options {
            display: flex;
            gap: 6px;
            margin-top: 6px;
          }

          .priority-btn {
            flex: 1;
            padding: 6px 4px;
            border-radius: var(--radius-sm);
            border: 1px solid var(--border-color);
            background: var(--bg-secondary);
            color: var(--text-secondary);
            font-size: 0.7rem;
            font-weight: 700;
            cursor: pointer;
          }

          .priority-btn.selected {
            background: var(--accent-primary);
            color: #fff;
            border-color: var(--accent-primary);
          }

          .habit-list-quick {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .habit-item-quick {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 14px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            cursor: pointer;
          }

          .habit-item-quick.done {
            background: rgba(16, 185, 129, 0.15);
            border-color: #10b981;
          }

          .modal-footer-nav {
            display: flex;
            justify-content: space-between;
            border-top: 1px solid var(--border-color);
            padding-top: 12px;
            margin-top: 4px;
          }

          .link-btn {
            background: transparent;
            border: none;
            color: var(--accent-primary);
            font-weight: 600;
            font-size: 0.8rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 4px;
          }
        `})]})})},xf=()=>{const{profile:f,updateProfile:h}=Te(),[u,S]=D.useState(1),[b,j]=D.useState(f.name||"Alex"),[k,N]=D.useState(f.wakeTime||"06:30"),[C,_]=D.useState(f.sleepTime||"22:30"),[P,V]=D.useState(f.dailyWaterGoalMl||2500),[L,W]=D.useState(f.dailyStudyGoalMins||120);if(f.onboardingCompleted)return null;const re=()=>{h({name:b.trim()||"Friend",wakeTime:k,sleepTime:C,dailyWaterGoalMl:Number(P),dailyStudyGoalMins:Number(L),onboardingCompleted:!0})};return i.jsx("div",{className:"onboarding-overlay",children:i.jsxs("div",{className:"onboarding-card glass-card animate-fade-in",children:[i.jsxs("div",{className:"onboarding-header",children:[i.jsx("div",{className:"sparkle-badge",children:i.jsx(Vr,{size:20})}),i.jsx("h2",{children:"Welcome to Life OS"}),i.jsx("p",{children:"Let's customize your personal daily dashboard in 2 easy steps."})]}),u===1&&i.jsxs("div",{className:"step-body",children:[i.jsxs("div",{className:"input-group",children:[i.jsx("label",{children:"What should we call you?"}),i.jsx("input",{type:"text",className:"step-input",value:b,onChange:O=>j(O.target.value),placeholder:"Your name or nickname"})]}),i.jsxs("div",{className:"time-row",children:[i.jsxs("div",{className:"input-group",children:[i.jsx("label",{children:"Typical Wake Up Time:"}),i.jsx("input",{type:"time",className:"step-input",value:k,onChange:O=>N(O.target.value)})]}),i.jsxs("div",{className:"input-group",children:[i.jsx("label",{children:"Typical Bedtime:"}),i.jsx("input",{type:"time",className:"step-input",value:C,onChange:O=>_(O.target.value)})]})]}),i.jsxs("button",{className:"btn btn-primary step-btn",onClick:()=>S(2),children:["Next Step ",i.jsx(kn,{size:18})]})]}),u===2&&i.jsxs("div",{className:"step-body",children:[i.jsxs("div",{className:"input-group",children:[i.jsx("label",{children:"Daily Hydration Goal (ml):"}),i.jsxs("div",{className:"range-wrap",children:[i.jsx("input",{type:"range",min:"1500",max:"4000",step:"250",value:P,onChange:O=>V(Number(O.target.value))}),i.jsxs("span",{className:"range-val",children:[P," ml / day"]})]})]}),i.jsxs("div",{className:"input-group",children:[i.jsx("label",{children:"Daily Study / Productivity Goal (mins):"}),i.jsxs("div",{className:"range-wrap",children:[i.jsx("input",{type:"range",min:"30",max:"360",step:"15",value:L,onChange:O=>W(Number(O.target.value))}),i.jsxs("span",{className:"range-val",children:[L," mins (",Math.floor(L/60),"h ",L%60,"m)"]})]})]}),i.jsxs("button",{className:"btn btn-primary step-btn",onClick:re,children:["Complete & Build Dashboard ",i.jsx(ar,{size:18})]}),i.jsx("button",{className:"skip-btn",onClick:()=>h({onboardingCompleted:!0}),children:"Skip customization for now"})]}),i.jsx("style",{children:`
          .onboarding-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(9, 13, 22, 0.85);
            backdrop-filter: blur(16px);
            z-index: 200;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
          }

          .onboarding-card {
            width: 100%;
            max-width: 480px;
            background: var(--bg-surface);
            padding: 32px;
            display: flex;
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }

          .sparkle-badge {
            width: 52px;
            height: 52px;
            border-radius: var(--radius-full);
            background: var(--accent-glow);
            color: var(--accent-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 12px auto;
          }

          .onboarding-header h2 {
            font-size: 1.5rem;
            font-weight: 800;
            margin-bottom: 6px;
          }

          .onboarding-header p {
            font-size: 0.88rem;
            color: var(--text-secondary);
          }

          .step-body {
            display: flex;
            flex-direction: column;
            gap: 16px;
            text-align: left;
          }

          .input-group {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .input-group label {
            font-size: 0.85rem;
            font-weight: 700;
            color: var(--text-secondary);
          }

          .step-input {
            padding: 12px 16px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            font-size: 1rem;
            outline: none;
          }

          .time-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }

          .range-wrap {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }

          .range-val {
            font-size: 0.9rem;
            font-weight: 700;
            color: var(--accent-primary);
            text-align: right;
          }

          .step-btn {
            width: 100%;
            padding: 14px;
            margin-top: 8px;
          }

          .skip-btn {
            background: transparent;
            border: none;
            color: var(--text-muted);
            font-size: 0.8rem;
            cursor: pointer;
            text-align: center;
          }
        `})]})})},yf=()=>{const{habits:f,hydrationLogs:h,profile:u,studySessions:S,tasks:b}=Te(),j=new Date().toISOString().split("T")[0],k=f.length,N=f.filter(A=>A.completedDates.includes(j)).length,C=k>0?N/k*100:0,_=h.filter(A=>A.timestamp.startsWith(j)).reduce((A,$)=>A+$.amountMl,0),P=Math.min(100,_/u.dailyWaterGoalMl*100),V=S.filter(A=>A.timestamp.startsWith(j)).reduce((A,$)=>A+$.durationMins,0),L=Math.min(100,V/u.dailyStudyGoalMins*100),W=b.filter(A=>A.dueDate===j||!A.dueDate),re=W.filter(A=>A.completed).length,O=W.length>0?re/W.length*100:100,v=Math.round(C*.35+P*.2+L*.25+O*.2);return i.jsxs("div",{className:"glass-card today-score-card",children:[i.jsxs("div",{className:"score-left",children:[i.jsxs("div",{className:"score-badge",children:[i.jsx(df,{size:16})," Today's Balance"]}),i.jsxs("h2",{children:["Your day is ",v,"% complete"]}),i.jsx("p",{className:"score-subtext",children:v>=80?"🌟 Outstanding momentum! You are crushing your goals.":v>=50?"💪 Great balance! Keep taking simple steps forward.":"🌱 Fresh start! Pick one simple task to build momentum."}),i.jsxs("div",{className:"mini-metrics",children:[i.jsxs("div",{className:"metric-chip",children:[i.jsx("span",{className:"chip-label",children:"Habits"}),i.jsxs("span",{className:"chip-val",children:[N,"/",k]})]}),i.jsxs("div",{className:"metric-chip",children:[i.jsx("span",{className:"chip-label",children:"Water"}),i.jsxs("span",{className:"chip-val",children:[Math.round(P),"%"]})]}),i.jsxs("div",{className:"metric-chip",children:[i.jsx("span",{className:"chip-label",children:"Study"}),i.jsxs("span",{className:"chip-val",children:[V,"m"]})]}),i.jsxs("div",{className:"metric-chip",children:[i.jsx("span",{className:"chip-label",children:"Tasks"}),i.jsxs("span",{className:"chip-val",children:[re,"/",W.length]})]})]})]}),i.jsxs("div",{className:"score-ring-wrap",children:[i.jsxs("svg",{className:"score-ring",viewBox:"0 0 100 100",children:[i.jsx("circle",{className:"ring-bg",cx:"50",cy:"50",r:"40"}),i.jsx("circle",{className:"ring-fill",cx:"50",cy:"50",r:"40",style:{strokeDasharray:251.2,strokeDashoffset:251.2-251.2*v/100}})]}),i.jsxs("div",{className:"ring-label",children:[i.jsxs("span",{className:"ring-val",children:[v,"%"]}),i.jsx("span",{className:"ring-title",children:"DONE"})]})]}),i.jsx("style",{children:`
        .today-score-card {
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background: linear-gradient(135deg, var(--glass-bg), var(--accent-glow));
          border: 1px solid var(--accent-primary);
        }

        .score-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .score-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .score-left h2 {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .score-subtext {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .mini-metrics {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 8px;
        }

        .metric-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.78rem;
        }

        .chip-label {
          color: var(--text-muted);
          font-weight: 600;
        }

        .chip-val {
          color: var(--text-primary);
          font-weight: 700;
        }

        .score-ring-wrap {
          position: relative;
          width: 96px;
          height: 96px;
          flex-shrink: 0;
        }

        .score-ring {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }

        .ring-bg {
          fill: none;
          stroke: var(--bg-tertiary);
          stroke-width: 8;
        }

        .ring-fill {
          fill: none;
          stroke: var(--accent-primary);
          stroke-width: 8;
          stroke-linecap: round;
          transition: stroke-dashoffset 0.8s ease;
        }

        .ring-label {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .ring-val {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1;
        }

        .ring-title {
          font-size: 0.65rem;
          font-weight: 700;
          color: var(--text-muted);
        }
      `})]})};function vf(f,h,u,S,b,j,k){const N=[],C=new Date().toISOString().split("T")[0],_=u.filter(W=>W.timestamp.startsWith(C)).reduce((W,re)=>W+re.amountMl,0);_>=f.dailyWaterGoalMl?N.push({id:"coach-water-1",type:"praise",title:"Awesome Hydration! 💧",message:`You reached your target of ${f.dailyWaterGoalMl}ml water today! Hydration fuels your focus and energy.`}):_>0&&_<f.dailyWaterGoalMl/2&&N.push({id:"coach-water-2",type:"suggestion",title:"Afternoon Hydration Boost 🥛",message:`You've logged ${_}ml so far. Drink a glass of water now to hit your ${f.dailyWaterGoalMl}ml daily goal.`,actionText:"+250ml Water",actionTab:"hydration"});const P=b.filter(W=>W.timestamp.startsWith(C)).reduce((W,re)=>W+re.durationMins,0);if(P>=f.dailyStudyGoalMins)N.push({id:"coach-study-1",type:"praise",title:"Focus Goal Completed! 📚",message:`Great discipline! You studied for ${P} minutes today, hitting your daily focus target.`});else{const W=f.dailyStudyGoalMins-P;N.push({id:"coach-study-2",type:"pattern",title:"Focus Opportunity ⏱️",message:`You have studied ${P}m today with ${W}m remaining for your goal. A single 25-minute Pomodoro session will close the gap!`,actionText:"Start Focus Session",actionTab:"study"})}if(S.length>0){const W=S[0];N.push({id:"coach-workout-1",type:"encouragement",title:"Fitness Streak Active 🏃",message:`Your last workout "${W.title}" logged ${W.durationMins} minutes! Movement improves mood and physical endurance.`})}else N.push({id:"coach-workout-2",type:"suggestion",title:"Quick 10-Minute Stretch 🧘",message:"No workouts logged yet today. Even a light 10-minute neck and back stretch counteracts long study hours.",actionText:"Log Workout",actionTab:"fitness"});if(j.length>0){const W=j.slice(0,3).reduce((re,O)=>re+O.durationHours,0)/Math.min(3,j.length);W>=7.5&&N.push({id:"coach-sleep-1",type:"praise",title:"Optimal Sleep Recovery 🌙",message:`Your 3-day average sleep duration is ${W.toFixed(1)} hours. Great sleep consistency boosts memory consolidation.`})}const L=k.filter(W=>!W.completed).filter(W=>W.priority==="urgent"||W.priority==="high");return L.length>0?N.push({id:"coach-task-1",type:"pattern",title:"Priority Task Focus 🎯",message:`You have ${L.length} high-priority tasks remaining today. Tackle "${L[0].title}" first!`,actionText:"View Tasks",actionTab:"tasks"}):N.push({id:"coach-task-2",type:"praise",title:"Tasks Under Control ✨",message:"No urgent pending tasks. Excellent day management!"}),N}const kf=()=>{const{profile:f,habits:h,hydrationLogs:u,workouts:S,studySessions:b,sleepLogs:j,tasks:k,setActiveTab:N}=Te(),C=vf(f,h,u,S,b,j,k),_=C.length>0?C[0]:null;return _?i.jsxs("div",{className:"glass-card coach-card",children:[i.jsxs("div",{className:"coach-badge",children:[i.jsx(Vr,{size:16})," AI Personal Coach"]}),i.jsxs("div",{className:"coach-content",children:[i.jsx("h4",{children:_.title}),i.jsx("p",{children:_.message})]}),_.actionText&&_.actionTab&&i.jsxs("button",{className:"btn btn-primary btn-sm coach-action-btn",onClick:()=>N(_.actionTab),children:[_.actionText," ",i.jsx(kn,{size:14})]}),i.jsx("style",{children:`
        .coach-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: linear-gradient(135deg, var(--glass-bg), rgba(99, 102, 241, 0.15));
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .coach-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .coach-content h4 {
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .coach-content p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        .coach-action-btn {
          align-self: flex-start;
        }
      `})]}):null},wf=()=>{const{hydrationLogs:f,profile:h,addHydration:u,setActiveTab:S}=Te(),b=new Date().toISOString().split("T")[0],j=f.filter(N=>N.timestamp.startsWith(b)).reduce((N,C)=>N+C.amountMl,0),k=Math.min(100,Math.round(j/h.dailyWaterGoalMl*100));return i.jsxs("div",{className:"glass-card hydration-card",children:[i.jsxs("div",{className:"card-header-row",children:[i.jsxs("div",{className:"header-title",children:[i.jsx("div",{className:"icon-badge blue",children:i.jsx(Ot,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Hydration"}),i.jsxs("span",{className:"card-sub",children:[j," / ",h.dailyWaterGoalMl," ml"]})]})]}),i.jsxs("button",{className:"link-btn",onClick:()=>S("hydration"),children:["Stats ",i.jsx(kn,{size:14})]})]}),i.jsxs("div",{className:"hydration-body",children:[i.jsxs("div",{className:"fluid-bar-container",children:[i.jsx("div",{className:"fluid-fill",style:{width:`${k}%`}}),i.jsxs("span",{className:"fluid-text",children:[k,"% Goal"]})]}),i.jsxs("div",{className:"quick-water-buttons",children:[i.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:()=>u(250),children:[i.jsx(It,{size:14})," 250ml"]}),i.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:()=>u(500),children:[i.jsx(It,{size:14})," 500ml"]})]})]}),i.jsx("style",{children:`
        .hydration-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .card-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .header-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .icon-badge {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-badge.blue {
          background: rgba(59, 130, 246, 0.15);
          color: #3b82f6;
        }

        .header-title h3 {
          font-size: 1.05rem;
          font-weight: 700;
        }

        .card-sub {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .hydration-body {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .fluid-bar-container {
          position: relative;
          height: 24px;
          background: var(--bg-secondary);
          border-radius: var(--radius-full);
          overflow: hidden;
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .fluid-fill {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          background: linear-gradient(90deg, #3b82f6, #06b6d4);
          border-radius: var(--radius-full);
          transition: width 0.5s ease;
        }

        .fluid-text {
          position: relative;
          z-index: 2;
          font-size: 0.75rem;
          font-weight: 800;
          color: #ffffff;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
        }

        .quick-water-buttons {
          display: flex;
          gap: 8px;
        }

        .quick-water-buttons button {
          flex: 1;
          font-size: 0.8rem;
        }
      `})]})},jf=()=>{const{workouts:f,logWorkout:h,setActiveTab:u}=Te(),S=new Date().toISOString().split("T")[0],b=f.filter(k=>k.completedAt.startsWith(S));f.length>0&&f[0];const j=()=>{h({title:"30-Min Brisk Walk",category:"walking",durationMins:30,caloriesBurned:140,steps:3500})};return i.jsxs("div",{className:"glass-card exercise-card",children:[i.jsxs("div",{className:"card-header-row",children:[i.jsxs("div",{className:"header-title",children:[i.jsx("div",{className:"icon-badge red",children:i.jsx(rs,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Exercise & Movement"}),i.jsx("span",{className:"card-sub",children:b.length>0?`${b.length} workout(s) logged today`:"No workouts logged yet"})]})]}),i.jsxs("button",{className:"link-btn",onClick:()=>u("fitness"),children:["All Workouts ",i.jsx(kn,{size:14})]})]}),b.length>0?i.jsxs("div",{className:"completed-workout-banner",children:[i.jsx(Rn,{size:20,className:"text-emerald"}),i.jsxs("div",{className:"banner-info",children:[i.jsx("span",{className:"w-title",children:b[0].title}),i.jsxs("span",{className:"w-meta",children:[b[0].durationMins," mins • ",b[0].caloriesBurned||150," kcal"]})]})]}):i.jsxs("div",{className:"exercise-action-area",children:[i.jsxs("div",{className:"workout-preview font-semibold",children:[i.jsx("span",{children:"Suggested: Morning Cardio & Walk"}),i.jsx("small",{children:"30 mins • 150 kcal target"})]}),i.jsxs("div",{className:"workout-btns",children:[i.jsxs("button",{className:"btn btn-primary btn-sm",onClick:j,children:[i.jsx(Rn,{size:16})," Quick Complete Walk"]}),i.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:()=>u("fitness"),children:[i.jsx(ls,{size:14})," Start Custom"]})]})]}),i.jsx("style",{children:`
        .exercise-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.red {
          background: rgba(239, 68, 68, 0.15);
          color: #ef4444;
        }

        .completed-workout-banner {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border-radius: var(--radius-md);
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .banner-info {
          display: flex;
          flex-direction: column;
        }

        .banner-info .w-title {
          font-size: 0.9rem;
          font-weight: 700;
        }

        .banner-info .w-meta {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .exercise-action-area {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .workout-preview {
          display: flex;
          flex-direction: column;
          font-size: 0.85rem;
        }

        .workout-preview small {
          color: var(--text-secondary);
          font-size: 0.75rem;
        }

        .workout-btns {
          display: flex;
          gap: 8px;
        }

        .workout-btns button {
          flex: 1;
        }
      `})]})},bf=()=>{const{studySessions:f,profile:h,subjects:u,setActiveTab:S}=Te(),b=new Date().toISOString().split("T")[0],j=f.filter(C=>C.timestamp.startsWith(b)).reduce((C,_)=>C+_.durationMins,0),k=Math.max(0,h.dailyStudyGoalMins-j),N=Math.min(100,Math.round(j/h.dailyStudyGoalMins*100));return i.jsxs("div",{className:"glass-card study-card",children:[i.jsxs("div",{className:"card-header-row",children:[i.jsxs("div",{className:"header-title",children:[i.jsx("div",{className:"icon-badge purple",children:i.jsx(is,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Study & Deep Work"}),i.jsxs("span",{className:"card-sub",children:[j,"m studied today (",k,"m remaining)"]})]})]}),i.jsxs("button",{className:"link-btn",onClick:()=>S("study"),children:["Subjects ",i.jsx(kn,{size:14})]})]}),i.jsxs("div",{className:"study-body",children:[i.jsx("div",{className:"study-progress-bar",children:i.jsx("div",{className:"study-fill",style:{width:`${N}%`}})}),i.jsx("div",{className:"subjects-chips",children:u.slice(0,3).map(C=>i.jsx("span",{className:"subject-tag",style:{borderLeftColor:C.color},children:C.name},C.id))}),i.jsxs("button",{className:"btn btn-primary start-focus-btn",onClick:()=>S("study"),children:[i.jsx(ls,{size:16})," Start Focus Session (Pomodoro)"]})]}),i.jsx("style",{children:`
        .study-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.purple {
          background: rgba(139, 92, 246, 0.15);
          color: #8b5cf6;
        }

        .study-body {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .study-progress-bar {
          height: 10px;
          background: var(--bg-secondary);
          border-radius: var(--radius-full);
          overflow: hidden;
          border: 1px solid var(--border-color);
        }

        .study-fill {
          height: 100%;
          background: linear-gradient(90deg, #8b5cf6, #ec4899);
          border-radius: var(--radius-full);
          transition: width 0.5s ease;
        }

        .subjects-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .subject-tag {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: var(--radius-sm);
          background: var(--bg-secondary);
          border-left: 4px solid var(--accent-primary);
          color: var(--text-primary);
        }

        .start-focus-btn {
          width: 100%;
        }
      `})]})},Sf=()=>{const{tasks:f,toggleTask:h,setActiveTab:u}=Te(),S=new Date().toISOString().split("T")[0],b=f.filter(k=>k.dueDate===S||!k.dueDate),j=b.filter(k=>!k.completed);return i.jsxs("div",{className:"glass-card tasks-card",children:[i.jsxs("div",{className:"card-header-row",children:[i.jsxs("div",{className:"header-title",children:[i.jsx("div",{className:"icon-badge amber",children:i.jsx(il,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Today's Important Tasks"}),i.jsxs("span",{className:"card-sub",children:[j.length," pending task(s) remaining"]})]})]}),i.jsxs("button",{className:"link-btn",onClick:()=>u("tasks"),children:["Task Manager ",i.jsx(kn,{size:14})]})]}),i.jsx("div",{className:"tasks-body",children:b.length===0?i.jsx("div",{className:"empty-tasks-msg",children:i.jsx("p",{children:'No tasks scheduled for today. Tap "+ Task" to add one!'})}):i.jsx("div",{className:"tasks-mini-list",children:b.slice(0,4).map(k=>i.jsxs("div",{className:`task-row-mini ${k.completed?"completed":""}`,onClick:()=>h(k.id),children:[i.jsx("div",{className:`checkbox-custom ${k.completed?"checked":""}`,children:k.completed&&i.jsx(ar,{size:14})}),i.jsxs("div",{className:"task-content",children:[i.jsx("span",{className:"task-t",children:k.title}),k.dueTime&&i.jsxs("small",{className:"task-time",children:["⏰ ",k.dueTime]})]}),i.jsx("span",{className:`priority-tag ${k.priority}`,children:k.priority})]},k.id))})}),i.jsx("style",{children:`
        .tasks-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.amber {
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
        }

        .tasks-mini-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .task-row-mini {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          cursor: pointer;
          transition: background var(--transition-fast);
        }

        .task-row-mini:hover {
          background: var(--bg-tertiary);
        }

        .task-row-mini.completed {
          opacity: 0.6;
        }

        .task-row-mini.completed .task-t {
          text-decoration: line-through;
        }

        .checkbox-custom {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          border: 2px solid var(--border-color-hover);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          background: transparent;
          transition: all var(--transition-fast);
          flex-shrink: 0;
        }

        .checkbox-custom.checked {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
        }

        .task-content {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .task-t {
          font-size: 0.88rem;
          font-weight: 600;
        }

        .task-time {
          font-size: 0.72rem;
          color: var(--text-secondary);
        }

        .priority-tag {
          font-size: 0.68rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }

        .priority-tag.low { background: rgba(59, 130, 246, 0.15); color: #3b82f6; }
        .priority-tag.medium { background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        .priority-tag.high { background: rgba(249, 115, 22, 0.15); color: #f97316; }
        .priority-tag.urgent { background: rgba(239, 68, 68, 0.15); color: #ef4444; }

        .empty-tasks-msg {
          font-size: 0.82rem;
          color: var(--text-muted);
          text-align: center;
          padding: 12px 0;
        }
      `})]})},Nf=()=>{const{habits:f,toggleHabit:h,setActiveTab:u}=Te(),S=new Date().toISOString().split("T")[0],b=f.filter(N=>N.completedDates.includes(S)).length,j=f.length,k=j>0?Math.round(b/j*100):0;return i.jsxs("div",{className:"glass-card habits-card",children:[i.jsxs("div",{className:"card-header-row",children:[i.jsxs("div",{className:"header-title",children:[i.jsx("div",{className:"icon-badge green",children:i.jsx(es,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Habits Checklist"}),i.jsxs("span",{className:"card-sub",children:[b,"/",j," completed today (",k,"%)"]})]})]}),i.jsxs("button",{className:"link-btn",onClick:()=>u("habits"),children:["Habit Matrix ",i.jsx(kn,{size:14})]})]}),i.jsx("div",{className:"habits-body",children:i.jsx("div",{className:"habits-checklist",children:f.slice(0,6).map(N=>{const C=N.completedDates.includes(S);return i.jsxs("div",{className:`habit-check-item ${C?"done":""}`,onClick:()=>h(N.id),children:[i.jsx("div",{className:`habit-box ${C?"checked":""}`,children:C&&i.jsx(ar,{size:14})}),i.jsx("span",{className:"habit-title-text",children:N.title}),i.jsxs("div",{className:"habit-streak-badge",title:`${N.currentStreak} day streak`,children:[i.jsx($r,{size:13,className:"flame-ic"}),i.jsxs("span",{children:[N.currentStreak,"d"]})]})]},N.id)})})}),i.jsx("style",{children:`
        .habits-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.green {
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
        }

        .habits-checklist {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
        }

        @media (min-width: 640px) {
          .habits-checklist {
            grid-template-columns: 1fr 1fr;
          }
        }

        .habit-check-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .habit-check-item:hover {
          background: var(--bg-tertiary);
        }

        .habit-check-item.done {
          background: rgba(16, 185, 129, 0.1);
          border-color: rgba(16, 185, 129, 0.3);
        }

        .habit-box {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          border: 2px solid var(--border-color-hover);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          background: transparent;
          transition: all var(--transition-fast);
          flex-shrink: 0;
        }

        .habit-box.checked {
          background: #10b981;
          border-color: #10b981;
        }

        .habit-title-text {
          flex: 1;
          font-size: 0.86rem;
          font-weight: 600;
        }

        .habit-streak-badge {
          display: flex;
          align-items: center;
          gap: 2px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #f97316;
          padding: 2px 6px;
          border-radius: var(--radius-full);
          background: rgba(249, 115, 22, 0.1);
        }
      `})]})},Cf=()=>{const{insights:f,setActiveTab:h}=Te(),u=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0).getTime())/864e5),S=f[u%f.length]||f[0];return i.jsxs("div",{className:"glass-card insight-card",children:[i.jsxs("div",{className:"card-header-row",children:[i.jsxs("div",{className:"header-title",children:[i.jsx("div",{className:"icon-badge yellow",children:i.jsx(ef,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Daily Knowledge Nugget"}),i.jsx("span",{className:"card-sub",children:S.category})]})]}),i.jsxs("button",{className:"link-btn",onClick:()=>h("learn"),children:["Learn Library ",i.jsx(kn,{size:14})]})]}),i.jsxs("div",{className:"insight-content",children:[i.jsx("h4",{className:"ins-title",children:S.title}),i.jsx("p",{className:"ins-body",children:S.content}),i.jsxs("div",{className:"ins-fact-box",children:[i.jsx(Gp,{size:16,className:"text-accent"}),i.jsxs("div",{children:[i.jsx("strong",{children:"Cool Fact:"})," ",S.coolFact]})]})]}),i.jsx("style",{children:`
        .insight-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .icon-badge.yellow {
          background: rgba(234, 179, 8, 0.15);
          color: #eab308;
        }

        .insight-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ins-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .ins-body {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        .ins-fact-box {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.8rem;
          color: var(--text-primary);
          margin-top: 4px;
        }
      `})]})},Mf=()=>{const{timeline:f,toggleTimelineActivity:h,deleteTimelineActivity:u,addTimelineActivity:S,generateSmartSchedule:b}=Te(),[j,k]=D.useState(!1),[N,C]=D.useState("14:00"),[_,P]=D.useState(""),[V,L]=D.useState("study"),[W,re]=D.useState(45),O=v=>{v.preventDefault(),_.trim()&&(S({time:N,title:_.trim(),category:V,durationMins:Number(W)}),P(""),k(!1))};return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsxs("div",{className:"view-header-row",children:[i.jsxs("div",{children:[i.jsx("h2",{children:"Daily Timeline & Schedule"}),i.jsx("p",{className:"view-subtitle",children:"Organize your day chronologically without overwhelming your schedule."})]}),i.jsxs("div",{className:"header-actions",children:[i.jsxs("button",{className:"btn btn-secondary",onClick:b,children:[i.jsx(Vr,{size:16,className:"text-accent"})," AI Suggested Schedule"]}),i.jsxs("button",{className:"btn btn-primary",onClick:()=>k(!0),children:[i.jsx(It,{size:16})," Add Block"]})]})]}),i.jsx("div",{className:"timeline-container",children:f.map(v=>i.jsxs("div",{className:`timeline-card glass-card ${v.completed?"completed":""}`,children:[i.jsxs("div",{className:"timeline-time font-bold",children:[i.jsx(nl,{size:14}),i.jsx("span",{children:v.time})]}),i.jsxs("div",{className:"timeline-content",children:[i.jsxs("div",{className:"act-header",children:[i.jsx("h4",{children:v.title}),i.jsx("span",{className:`cat-pill ${v.category}`,children:v.category})]}),i.jsxs("small",{className:"act-duration",children:[v.durationMins," mins duration"]})]}),i.jsxs("div",{className:"timeline-actions",children:[i.jsx("button",{className:`check-btn ${v.completed?"done":""}`,onClick:()=>h(v.id),children:i.jsx(ar,{size:16})}),i.jsx("button",{className:"del-btn",onClick:()=>u(v.id),children:i.jsx(Cu,{size:15})})]})]},v.id))}),j&&i.jsx("div",{className:"modal-overlay",onClick:()=>k(!1),children:i.jsxs("form",{className:"modal-content glass-card animate-fade-in",onClick:v=>v.stopPropagation(),onSubmit:O,children:[i.jsxs("div",{className:"modal-header",children:[i.jsx("h3",{children:"Add Schedule Activity"}),i.jsx("button",{type:"button",className:"btn-icon",onClick:()=>k(!1),children:"✕"})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Time:"}),i.jsx("input",{type:"time",className:"step-input",value:N,onChange:v=>C(v.target.value),required:!0})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Activity Title:"}),i.jsx("input",{type:"text",className:"step-input",placeholder:"e.g. Deep Study, Workout, Reading",value:_,onChange:v=>P(v.target.value),required:!0})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Category:"}),i.jsxs("select",{className:"step-input",value:V,onChange:v=>L(v.target.value),children:[i.jsx("option",{value:"routine",children:"Routine"}),i.jsx("option",{value:"study",children:"Study"}),i.jsx("option",{value:"fitness",children:"Fitness"}),i.jsx("option",{value:"meal",children:"Meal"}),i.jsx("option",{value:"work",children:"Work"}),i.jsx("option",{value:"leisure",children:"Leisure"})]})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Duration (mins):"}),i.jsx("input",{type:"number",className:"step-input",value:W,onChange:v=>re(Number(v.target.value)),min:"5",max:"360"})]}),i.jsx("button",{type:"submit",className:"btn btn-primary",style:{marginTop:"8px"},children:"Save Activity"})]})}),i.jsx("style",{children:`
        .view-header-row {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }

        @media (min-width: 640px) {
          .view-header-row {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .view-header-row h2 {
          font-size: 1.5rem;
          font-weight: 800;
        }

        .view-subtitle {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .header-actions {
          display: flex;
          gap: 10px;
        }

        .timeline-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .timeline-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
        }

        .timeline-card.completed {
          opacity: 0.6;
        }

        .timeline-card.completed h4 {
          text-decoration: line-through;
        }

        .timeline-time {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.9rem;
          color: var(--accent-primary);
          width: 80px;
          flex-shrink: 0;
        }

        .timeline-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .act-header {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .act-header h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .cat-pill {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          background: var(--bg-secondary);
        }

        .act-duration {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .timeline-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .check-btn {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .check-btn.done {
          background: var(--accent-primary);
          color: #fff;
          border-color: var(--accent-primary);
        }

        .del-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 6px;
        }

        .del-btn:hover {
          color: #ef4444;
        }
      `})]})},zf=()=>{const{hydrationLogs:f,profile:h,addHydration:u,updateProfile:S}=Te(),[b,j]=D.useState(""),k=new Date().toISOString().split("T")[0],N=f.filter(P=>P.timestamp.startsWith(k)).reduce((P,V)=>P+V.amountMl,0),C=Math.min(100,Math.round(N/h.dailyWaterGoalMl*100)),_=P=>{P.preventDefault();const V=Number(b);V>0&&(u(V),j(""))};return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsx("div",{className:"view-header-row",children:i.jsxs("div",{children:[i.jsx("h2",{children:"Hydration Tracker 💧"}),i.jsx("p",{className:"view-subtitle",children:"Track your daily water intake to maintain cognitive energy & vitality."})]})}),i.jsxs("div",{className:"hydration-grid",children:[i.jsxs("div",{className:"glass-card bottle-card",children:[i.jsxs("div",{className:"bottle-graphic",children:[i.jsxs("div",{className:"bottle-liquid",style:{height:`${C}%`},children:[i.jsx("div",{className:"wave wave-1"}),i.jsx("div",{className:"wave wave-2"})]}),i.jsxs("div",{className:"bottle-label font-bold",children:[i.jsx(Ot,{size:28}),i.jsxs("span",{children:[N," ml"]}),i.jsxs("small",{children:["of ",h.dailyWaterGoalMl," ml"]})]})]}),i.jsxs("div",{className:"streak-row",children:[i.jsxs("div",{className:"s-chip",children:[i.jsx($r,{size:16,className:"text-orange"}),i.jsx("span",{children:"Hydration Streak: 3 Days"})]}),i.jsxs("div",{className:"s-chip",children:[i.jsx(ju,{size:16,className:"text-accent"}),i.jsxs("span",{children:["Target: ",C,"% Met"]})]})]})]}),i.jsxs("div",{className:"glass-card controls-card",children:[i.jsx("h3",{children:"Quick Log Intake"}),i.jsx("p",{className:"subtext",children:"One tap to register water consumption:"}),i.jsxs("div",{className:"quick-buttons-grid",children:[i.jsxs("button",{className:"btn btn-secondary tap-btn",onClick:()=>u(250),children:[i.jsx(Ot,{size:20,className:"text-blue"}),i.jsx("span",{children:"+250 ml"}),i.jsx("small",{children:"Small Glass"})]}),i.jsxs("button",{className:"btn btn-secondary tap-btn",onClick:()=>u(500),children:[i.jsx(Ot,{size:24,className:"text-blue"}),i.jsx("span",{children:"+500 ml"}),i.jsx("small",{children:"Water Bottle"})]}),i.jsxs("button",{className:"btn btn-secondary tap-btn",onClick:()=>u(750),children:[i.jsx(Ot,{size:28,className:"text-blue"}),i.jsx("span",{children:"+750 ml"}),i.jsx("small",{children:"Large Flask"})]})]}),i.jsxs("form",{onSubmit:_,className:"custom-water-form",children:[i.jsx("input",{type:"number",className:"step-input",placeholder:"Custom amount (ml)...",value:b,onChange:P=>j(P.target.value),min:"50",max:"2000"}),i.jsxs("button",{type:"submit",className:"btn btn-primary",children:[i.jsx(It,{size:16})," Add"]})]}),i.jsxs("div",{className:"goal-setting-wrap",children:[i.jsx("label",{className:"font-semibold",children:"Daily Water Goal:"}),i.jsxs("div",{className:"goal-input-row",children:[i.jsx("input",{type:"number",className:"step-input",value:h.dailyWaterGoalMl,onChange:P=>S({dailyWaterGoalMl:Number(P.target.value)}),step:"250"}),i.jsx("span",{className:"unit-label",children:"ml"})]})]})]})]}),i.jsxs("div",{className:"glass-card history-card",style:{marginTop:"24px"},children:[i.jsx("h3",{children:"Intake Log Today"}),f.filter(P=>P.timestamp.startsWith(k)).length===0?i.jsx("p",{className:"empty-msg",children:"No hydration entries logged today yet."}):i.jsx("div",{className:"log-list",children:f.filter(P=>P.timestamp.startsWith(k)).map(P=>i.jsxs("div",{className:"log-row",children:[i.jsxs("div",{className:"log-left",children:[i.jsx(Ot,{size:18,className:"text-blue"}),i.jsxs("span",{children:[P.amountMl," ml logged"]})]}),i.jsx("span",{className:"log-time",children:new Date(P.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})})]},P.id))})]}),i.jsx("style",{children:`
        .hydration-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .hydration-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .bottle-card {
          padding: 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        .bottle-graphic {
          position: relative;
          width: 140px;
          height: 240px;
          border-radius: var(--radius-xl);
          background: var(--bg-secondary);
          border: 3px solid var(--border-color);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bottle-liquid {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(180deg, #38bdf8, #0284c7);
          transition: height 0.6s ease;
        }

        .bottle-label {
          position: relative;
          z-index: 5;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #ffffff;
          text-shadow: 0 2px 4px rgba(0,0,0,0.6);
        }

        .bottle-label span {
          font-size: 1.4rem;
        }

        .bottle-label small {
          font-size: 0.75rem;
          opacity: 0.9;
        }

        .streak-row {
          display: flex;
          gap: 12px;
        }

        .s-chip {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.8rem;
          font-weight: 700;
        }

        .controls-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .subtext {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .quick-buttons-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .tap-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px 8px;
          gap: 4px;
        }

        .custom-water-form {
          display: flex;
          gap: 10px;
        }

        .custom-water-form input {
          flex: 1;
        }

        .goal-setting-wrap {
          border-top: 1px solid var(--border-color);
          padding-top: 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .goal-input-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .goal-input-row input {
          width: 100px;
        }

        .history-card {
          padding: 24px;
        }

        .history-card h3 {
          margin-bottom: 12px;
        }

        .log-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .log-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          font-size: 0.88rem;
        }

        .log-left {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
        }

        .log-time {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .empty-msg {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
      `})]})},Tf=()=>{const{workouts:f,logWorkout:h,deleteWorkout:u}=Te(),[S,b]=D.useState(!1),[j,k]=D.useState(""),[N,C]=D.useState("running"),[_,P]=D.useState(30),[V,L]=D.useState(200),W=[{id:"walking",label:"Walking",icon:"🚶"},{id:"running",label:"Running",icon:"🏃"},{id:"cycling",label:"Cycling",icon:"🚴"},{id:"strength",label:"Strength",icon:"🏋️"},{id:"bodyweight",label:"Bodyweight",icon:"🤸"},{id:"yoga",label:"Yoga",icon:"🧘"},{id:"stretching",label:"Stretching",icon:"🙆"},{id:"meditation",label:"Meditation",icon:"🧠"},{id:"sports",label:"Sports",icon:"⚽"},{id:"custom",label:"Custom",icon:"⚡"}],re=(v,A,$,pe)=>{h({title:v,category:A,durationMins:$,caloriesBurned:pe})},O=v=>{v.preventDefault(),j.trim()&&(h({title:j.trim(),category:N,durationMins:Number(_),caloriesBurned:Number(V)}),k(""),b(!1))};return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsxs("div",{className:"view-header-row",children:[i.jsxs("div",{children:[i.jsx("h2",{children:"Exercise & Fitness 🏃"}),i.jsx("p",{className:"view-subtitle",children:"Track physical movement, workouts, and energy expenditure."})]}),i.jsxs("button",{className:"btn btn-primary",onClick:()=>b(!0),children:[i.jsx(It,{size:16})," Custom Workout"]})]}),i.jsxs("div",{className:"disclaimer-box",children:[i.jsx(Su,{size:18,className:"text-amber"}),i.jsxs("p",{children:[i.jsx("strong",{children:"Health Disclaimer:"})," Fitness routines and suggestions are provided for general health and self-improvement tracking only. Consult a physician or medical professional before starting intense physical programs."]})]}),i.jsxs("div",{className:"section-block",children:[i.jsx("h3",{className:"block-title",children:"Beginner-Friendly Workout Routines"}),i.jsxs("div",{className:"routines-grid",children:[i.jsxs("div",{className:"routine-card glass-card",children:[i.jsx("span",{className:"routine-icon",children:"🌅"}),i.jsx("h4",{children:"Morning 10-Min Full Body"}),i.jsx("p",{children:"Jumping jacks, squats, pushups & stretch."}),i.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:()=>re("Morning 10-Min Full Body","bodyweight",10,80),children:[i.jsx(Rn,{size:14})," Log 10m"]})]}),i.jsxs("div",{className:"routine-card glass-card",children:[i.jsx("span",{className:"routine-icon",children:"🧘"}),i.jsx("h4",{children:"Post-Study Spine Stretch"}),i.jsx("p",{children:"Relieve neck & lower back tension after studying."}),i.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:()=>re("Post-Study Spine Stretch","stretching",15,45),children:[i.jsx(Rn,{size:14})," Log 15m"]})]}),i.jsxs("div",{className:"routine-card glass-card",children:[i.jsx("span",{className:"routine-icon",children:"🏃"}),i.jsx("h4",{children:"30-Min Brisk Jog"}),i.jsx("p",{children:"Moderate cardio pace to boost mental clarity."}),i.jsxs("button",{className:"btn btn-secondary btn-sm",onClick:()=>re("30-Min Brisk Jog","running",30,240),children:[i.jsx(Rn,{size:14})," Log 30m"]})]})]})]}),i.jsxs("div",{className:"section-block",style:{marginTop:"28px"},children:[i.jsx("h3",{className:"block-title",children:"Workout History"}),f.length===0?i.jsx("div",{className:"glass-card empty-history",children:i.jsx("p",{children:"No workouts logged yet. Tap a routine above or log a custom session!"})}):i.jsx("div",{className:"workout-history-list",children:f.map(v=>{var A;return i.jsxs("div",{className:"glass-card workout-item",children:[i.jsx("div",{className:"w-icon-col",children:((A=W.find($=>$.id===v.category))==null?void 0:A.icon)||"⚡"}),i.jsxs("div",{className:"w-info-col",children:[i.jsx("h4",{children:v.title}),i.jsxs("span",{className:"w-meta",children:[v.durationMins," mins • ",v.caloriesBurned||150," kcal"]})]}),i.jsxs("div",{className:"w-date-col",children:[i.jsx("span",{children:new Date(v.completedAt).toLocaleDateString()}),i.jsx("button",{className:"del-btn",onClick:()=>u(v.id),children:"Delete"})]})]},v.id)})})]}),S&&i.jsx("div",{className:"modal-overlay",onClick:()=>b(!1),children:i.jsxs("form",{className:"modal-content glass-card animate-fade-in",onClick:v=>v.stopPropagation(),onSubmit:O,children:[i.jsxs("div",{className:"modal-header",children:[i.jsx("h3",{children:"Log Custom Workout"}),i.jsx("button",{type:"button",className:"btn-icon",onClick:()=>b(!1),children:"✕"})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Workout Title:"}),i.jsx("input",{type:"text",className:"step-input",placeholder:"e.g. Upper Body Strength, Evening Cycling",value:j,onChange:v=>k(v.target.value),required:!0})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Category:"}),i.jsx("select",{className:"step-input",value:N,onChange:v=>C(v.target.value),children:W.map(v=>i.jsxs("option",{value:v.id,children:[v.icon," ",v.label]},v.id))})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Duration (mins):"}),i.jsx("input",{type:"number",className:"step-input",value:_,onChange:v=>P(Number(v.target.value)),min:"5",max:"300"})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Est. Calories Burned:"}),i.jsx("input",{type:"number",className:"step-input",value:V,onChange:v=>L(Number(v.target.value)),min:"0",max:"2000"})]}),i.jsx("button",{type:"submit",className:"btn btn-primary",style:{marginTop:"8px"},children:"Log Workout"})]})}),i.jsx("style",{children:`
        .disclaimer-box {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 14px 18px;
          border-radius: var(--radius-md);
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.3);
          font-size: 0.8rem;
          color: var(--text-primary);
          margin-bottom: 24px;
        }

        .section-block {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .block-title {
          font-size: 1.1rem;
          font-weight: 800;
        }

        .routines-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        @media (min-width: 640px) {
          .routines-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .routine-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .routine-icon {
          font-size: 2rem;
        }

        .routine-card h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .routine-card p {
          font-size: 0.8rem;
          color: var(--text-secondary);
          flex: 1;
        }

        .workout-history-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .workout-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 18px;
        }

        .w-icon-col {
          font-size: 1.8rem;
        }

        .w-info-col {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .w-info-col h4 {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .w-meta {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .w-date-col {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .empty-history {
          padding: 30px;
          text-align: center;
          color: var(--text-muted);
        }
      `})]})};class Ef{constructor(){el(this,"ctx",null);el(this,"activeNodes",{});el(this,"currentType","off")}initCtx(){if(!this.ctx){const h=window.AudioContext||window.webkitAudioContext;this.ctx=new h}this.ctx.state==="suspended"&&this.ctx.resume()}playSound(h){this.stopAll(),h!=="off"&&(this.initCtx(),this.ctx&&(this.currentType=h,h==="whitenoise"||h==="rain"?this.createNoiseSound(h):h==="waves"?this.createWavesSound():h==="forest"&&this.createForestSound()))}createNoiseSound(h){if(!this.ctx)return;const u=2*this.ctx.sampleRate,S=this.ctx.createBuffer(1,u,this.ctx.sampleRate),b=S.getChannelData(0);for(let C=0;C<u;C++)b[C]=Math.random()*2-1;const j=this.ctx.createBufferSource();j.buffer=S,j.loop=!0;const k=this.ctx.createBiquadFilter();k.type=h==="rain"?"lowpass":"bandpass",k.frequency.setValueAtTime(h==="rain"?800:1e3,this.ctx.currentTime);const N=this.ctx.createGain();N.gain.setValueAtTime(h==="rain"?.15:.08,this.ctx.currentTime),j.connect(k),k.connect(N),N.connect(this.ctx.destination),j.start(),this.activeNodes[h]=[j,k,N]}createWavesSound(){if(!this.ctx)return;const h=2*this.ctx.sampleRate,u=this.ctx.createBuffer(1,h,this.ctx.sampleRate),S=u.getChannelData(0);for(let _=0;_<h;_++)S[_]=Math.random()*2-1;const b=this.ctx.createBufferSource();b.buffer=u,b.loop=!0;const j=this.ctx.createBiquadFilter();j.type="lowpass",j.frequency.setValueAtTime(400,this.ctx.currentTime);const k=this.ctx.createGain();k.gain.setValueAtTime(.05,this.ctx.currentTime);const N=this.ctx.createOscillator();N.frequency.setValueAtTime(.1,this.ctx.currentTime);const C=this.ctx.createGain();C.gain.setValueAtTime(.12,this.ctx.currentTime),N.connect(C),C.connect(k.gain),b.connect(j),j.connect(k),k.connect(this.ctx.destination),b.start(),N.start(),this.activeNodes.waves=[b,j,k,N,C]}createForestSound(){this.ctx&&this.createNoiseSound("rain")}stopAll(){Object.values(this.activeNodes).forEach(h=>{h.forEach(u=>{if("stop"in u&&typeof u.stop=="function")try{u.stop()}catch{}u.disconnect()})}),this.activeNodes={},this.currentType="off"}getCurrentType(){return this.currentType}}const gu=new Ef,Pf=()=>{var Re;const{subjects:f,studySessions:h,logStudySession:u,addSubject:S,profile:b}=Te(),[j,k]=D.useState(((Re=f[0])==null?void 0:Re.id)||""),[N,C]=D.useState("work"),[_,P]=D.useState(1500),[V,L]=D.useState(!1),[W,re]=D.useState("off"),[O,v]=D.useState(""),[A,$]=D.useState(!1),[pe,ge]=D.useState(""),[ke,ie]=D.useState("#6366f1"),[H,be]=D.useState(300);D.useEffect(()=>{let X=null;if(V&&_>0)X=setInterval(()=>{P(Se=>Se-1)},1e3);else if(_===0&&V){L(!1);const Se=f.find(fe=>fe.id===j),xe=N==="work"?25:5;u({subjectId:j||"general",subjectName:(Se==null?void 0:Se.name)||"General Study",durationMins:xe,notes:O||"Completed focus session."}),gu.stopAll(),re("off"),alert(`🎉 Focus Session Finished! Logged ${xe} mins of study.`)}return()=>{X!==null&&clearInterval(X)}},[V,_,j,N,O,f,u]);const He=X=>{C(X),L(!1),P(X==="work"?1500:X==="shortBreak"?300:900)},Be=X=>{re(X),gu.playSound(X)},ht=X=>{const Se=Math.floor(X/60),xe=X%60;return`${Se.toString().padStart(2,"0")}:${xe.toString().padStart(2,"0")}`},$e=X=>{X.preventDefault(),pe.trim()&&(S({name:pe.trim(),color:ke,targetMinsPerWeek:Number(H)}),ge(""),$(!1))};return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsxs("div",{className:"view-header-row",children:[i.jsxs("div",{children:[i.jsx("h2",{children:"Study & Focus Mode 📚"}),i.jsx("p",{className:"view-subtitle",children:"Pomodoro focus timer, subjects manager & ambient soundscapes."})]}),i.jsxs("button",{className:"btn btn-primary",onClick:()=>$(!0),children:[i.jsx(It,{size:16})," Add Subject"]})]}),i.jsxs("div",{className:"study-grid",children:[i.jsxs("div",{className:"glass-card timer-card",children:[i.jsxs("div",{className:"pomo-modes",children:[i.jsx("button",{className:`pomo-btn ${N==="work"?"active":""}`,onClick:()=>He("work"),children:"Focus (25m)"}),i.jsx("button",{className:`pomo-btn ${N==="shortBreak"?"active":""}`,onClick:()=>He("shortBreak"),children:"Short Break (5m)"}),i.jsx("button",{className:`pomo-btn ${N==="longBreak"?"active":""}`,onClick:()=>He("longBreak"),children:"Long Break (15m)"})]}),i.jsxs("div",{className:"subject-select-wrap",children:[i.jsx("label",{children:"Subject for this session:"}),i.jsx("select",{className:"step-input",value:j,onChange:X=>k(X.target.value),children:f.map(X=>i.jsx("option",{value:X.id,children:X.name},X.id))})]}),i.jsxs("div",{className:"clock-display",children:[i.jsx("span",{className:"clock-digits",children:ht(_)}),i.jsx("span",{className:"clock-label",children:N==="work"?"Deep Work Session":"Relaxation Break"})]}),i.jsxs("div",{className:"timer-controls",children:[i.jsx("button",{className:`btn btn-lg ${V?"btn-secondary":"btn-primary"}`,onClick:()=>L(!V),children:V?i.jsxs(i.Fragment,{children:[i.jsx(nf,{size:20})," Pause"]}):i.jsxs(i.Fragment,{children:[i.jsx(ls,{size:20})," Start Focus"]})}),i.jsx("button",{className:"btn btn-secondary btn-icon",onClick:()=>{L(!1),He(N)},title:"Reset Timer",children:i.jsx(lf,{size:18})})]}),i.jsxs("div",{className:"ambient-sound-section",children:[i.jsxs("label",{className:"font-semibold",style:{display:"flex",alignItems:"center",gap:"6px"},children:[i.jsx(zu,{size:16})," Ambient Focus Sounds (Web Audio):"]}),i.jsx("div",{className:"sound-btns",children:["off","rain","waves","whitenoise"].map(X=>i.jsx("button",{className:`sound-chip ${W===X?"active":""}`,onClick:()=>Be(X),children:X==="off"?"Off":X==="rain"?"🌧️ Rain":X==="waves"?"🌊 Waves":"📻 White Noise"},X))})]})]}),i.jsxs("div",{className:"glass-card subjects-card",children:[i.jsx("h3",{children:"Subjects & Targets"}),i.jsx("div",{className:"subjects-list",children:f.map(X=>{const Se=h.filter(xe=>xe.subjectId===X.id).reduce((xe,fe)=>xe+fe.durationMins,0);return i.jsxs("div",{className:"subject-row",style:{borderLeftColor:X.color},children:[i.jsxs("div",{className:"sub-info",children:[i.jsx("h4",{children:X.name}),i.jsxs("small",{children:[Se," mins studied of ",X.targetMinsPerWeek,"m weekly target"]})]}),i.jsxs("span",{className:"sub-badge",style:{background:`${X.color}25`,color:X.color},children:[Se,"m"]})]},X.id)})})]})]}),A&&i.jsx("div",{className:"modal-overlay",onClick:()=>$(!1),children:i.jsxs("form",{className:"modal-content glass-card animate-fade-in",onClick:X=>X.stopPropagation(),onSubmit:$e,children:[i.jsxs("div",{className:"modal-header",children:[i.jsx("h3",{children:"Add Study Subject"}),i.jsx("button",{type:"button",className:"btn-icon",onClick:()=>$(!1),children:"✕"})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Subject Name:"}),i.jsx("input",{type:"text",className:"step-input",placeholder:"e.g. Neuroscience, Physics, Spanish",value:pe,onChange:X=>ge(X.target.value),required:!0})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Theme Color:"}),i.jsx("input",{type:"color",className:"step-input",value:ke,onChange:X=>ie(X.target.value),style:{height:"45px",cursor:"pointer"}})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Weekly Target (mins):"}),i.jsx("input",{type:"number",className:"step-input",value:H,onChange:X=>be(Number(X.target.value)),min:"30",max:"2000"})]}),i.jsx("button",{type:"submit",className:"btn btn-primary",style:{marginTop:"8px"},children:"Create Subject"})]})}),i.jsx("style",{children:`
        .study-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .study-grid {
            grid-template-columns: 1.2fr 0.8fr;
          }
        }

        .timer-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          text-align: center;
        }

        .pomo-modes {
          display: flex;
          gap: 6px;
          background: var(--bg-secondary);
          padding: 4px;
          border-radius: var(--radius-md);
          width: 100%;
          max-width: 360px;
        }

        .pomo-btn {
          flex: 1;
          padding: 8px 4px;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-weight: 700;
          border-radius: var(--radius-sm);
          cursor: pointer;
        }

        .pomo-btn.active {
          background: var(--accent-primary);
          color: #ffffff;
        }

        .subject-select-wrap {
          width: 100%;
          max-width: 360px;
          text-align: left;
        }

        .subject-select-wrap label {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 4px;
          display: block;
        }

        .clock-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 30px;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          width: 220px;
          height: 220px;
          border: 4px solid var(--accent-primary);
          box-shadow: 0 0 30px var(--accent-glow);
        }

        .clock-digits {
          font-size: 3.2rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1;
        }

        .clock-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: 6px;
        }

        .timer-controls {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ambient-sound-section {
          width: 100%;
          border-top: 1px solid var(--border-color);
          padding-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          text-align: left;
        }

        .sound-btns {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .sound-chip {
          padding: 6px 12px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
        }

        .sound-chip.active {
          background: var(--accent-primary);
          color: #fff;
          border-color: var(--accent-primary);
        }

        .subjects-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .subjects-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .subject-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border-left: 5px solid var(--accent-primary);
        }

        .sub-info h4 {
          font-size: 0.92rem;
          font-weight: 700;
        }

        .sub-info small {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .sub-badge {
          font-size: 0.78rem;
          font-weight: 800;
          padding: 4px 10px;
          border-radius: var(--radius-full);
        }
      `})]})},Df=()=>{const{tasks:f,addTask:h,toggleTask:u,deleteTask:S}=Te(),[b,j]=D.useState("today"),[k,N]=D.useState(!1),[C,_]=D.useState(""),[P,V]=D.useState(""),[L,W]=D.useState("medium"),[re,O]=D.useState("study"),[v,A]=D.useState(new Date().toISOString().split("T")[0]),[$,pe]=D.useState("16:00"),ge=new Date().toISOString().split("T")[0],ke=f.filter(H=>b==="completed"?H.completed:H.completed?!1:b==="today"?H.dueDate===ge||!H.dueDate:b==="upcoming"?H.dueDate&&H.dueDate>ge:b==="overdue"?H.dueDate&&H.dueDate<ge:!0),ie=H=>{H.preventDefault(),C.trim()&&(h({title:C.trim(),description:P.trim(),priority:L,category:re,dueDate:v,dueTime:$}),_(""),V(""),N(!1))};return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsxs("div",{className:"view-header-row",children:[i.jsxs("div",{children:[i.jsx("h2",{children:"Task & To-Do System 📋"}),i.jsx("p",{className:"view-subtitle",children:"Organize daily priorities and stay focused on what matters most."})]}),i.jsxs("button",{className:"btn btn-primary",onClick:()=>N(!0),children:[i.jsx(It,{size:16})," Create Task"]})]}),i.jsx("div",{className:"task-tabs-row",children:["today","upcoming","overdue","completed"].map(H=>i.jsx("button",{className:`task-tab ${b===H?"active":""}`,onClick:()=>j(H),children:H.toUpperCase()},H))}),i.jsx("div",{className:"task-list",children:ke.length===0?i.jsxs("div",{className:"glass-card empty-task",children:[i.jsx(il,{size:36,className:"text-muted"}),i.jsxs("p",{children:["No ",b," tasks found. All caught up!"]})]}):ke.map(H=>i.jsxs("div",{className:`glass-card task-card-item ${H.completed?"completed":""}`,children:[i.jsx("div",{className:`task-checkbox ${H.completed?"checked":""}`,onClick:()=>u(H.id),children:H.completed&&i.jsx(ar,{size:16})}),i.jsxs("div",{className:"task-details",children:[i.jsxs("div",{className:"task-header-row",children:[i.jsx("h4",{className:"t-title",children:H.title}),i.jsx("span",{className:`priority-tag ${H.priority}`,children:H.priority})]}),H.description&&i.jsx("p",{className:"t-desc",children:H.description}),i.jsxs("div",{className:"t-meta-row",children:[i.jsx("span",{className:"t-cat",children:H.category}),H.dueDate&&i.jsxs("span",{className:"t-date",children:[i.jsx(nl,{size:12})," ",H.dueDate," ",H.dueTime]})]})]}),i.jsx("button",{className:"del-btn",onClick:()=>S(H.id),children:i.jsx(Cu,{size:16})})]},H.id))}),k&&i.jsx("div",{className:"modal-overlay",onClick:()=>N(!1),children:i.jsxs("form",{className:"modal-content glass-card animate-fade-in",onClick:H=>H.stopPropagation(),onSubmit:ie,children:[i.jsxs("div",{className:"modal-header",children:[i.jsx("h3",{children:"Create New Task"}),i.jsx("button",{type:"button",className:"btn-icon",onClick:()=>N(!1),children:"✕"})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Task Title:"}),i.jsx("input",{type:"text",className:"step-input",placeholder:"e.g. Finish math problem set",value:C,onChange:H=>_(H.target.value),required:!0})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Description (optional):"}),i.jsx("input",{type:"text",className:"step-input",placeholder:"Add extra notes or links...",value:P,onChange:H=>V(H.target.value)})]}),i.jsxs("div",{className:"time-row",children:[i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Priority:"}),i.jsxs("select",{className:"step-input",value:L,onChange:H=>W(H.target.value),children:[i.jsx("option",{value:"low",children:"Low"}),i.jsx("option",{value:"medium",children:"Medium"}),i.jsx("option",{value:"high",children:"High"}),i.jsx("option",{value:"urgent",children:"Urgent"})]})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Category:"}),i.jsxs("select",{className:"step-input",value:re,onChange:H=>O(H.target.value),children:[i.jsx("option",{value:"general",children:"General"}),i.jsx("option",{value:"study",children:"Study"}),i.jsx("option",{value:"work",children:"Work"}),i.jsx("option",{value:"health",children:"Health"}),i.jsx("option",{value:"personal",children:"Personal"})]})]})]}),i.jsxs("div",{className:"time-row",children:[i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Due Date:"}),i.jsx("input",{type:"date",className:"step-input",value:v,onChange:H=>A(H.target.value)})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Due Time:"}),i.jsx("input",{type:"time",className:"step-input",value:$,onChange:H=>pe(H.target.value)})]})]}),i.jsx("button",{type:"submit",className:"btn btn-primary",style:{marginTop:"8px"},children:"Add Task"})]})}),i.jsx("style",{children:`
        .task-tabs-row {
          display: flex;
          gap: 8px;
          margin-bottom: 20px;
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .task-tab {
          padding: 8px 16px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
        }

        .task-tab.active {
          background: var(--accent-primary);
          color: #ffffff;
          border-color: var(--accent-primary);
        }

        .task-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .task-card-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 16px 20px;
        }

        .task-card-item.completed {
          opacity: 0.55;
        }

        .task-card-item.completed .t-title {
          text-decoration: line-through;
        }

        .task-checkbox {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          border: 2px solid var(--border-color-hover);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          background: transparent;
          cursor: pointer;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .task-checkbox.checked {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
        }

        .task-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .task-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .t-title {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .t-desc {
          font-size: 0.82rem;
          color: var(--text-secondary);
        }

        .t-meta-row {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .t-cat {
          font-weight: 700;
          text-transform: uppercase;
        }

        .empty-task {
          padding: 40px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          color: var(--text-muted);
        }
      `})]})},Lf=()=>{const{habits:f,toggleHabit:h,createHabit:u,deleteHabit:S}=Te(),[b,j]=D.useState(!1),[k,N]=D.useState(""),[C,_]=D.useState("Health"),[P,V]=D.useState("#3b82f6"),[L,W]=D.useState(7),re=[];for(let v=6;v>=0;v--){const A=new Date;A.setDate(A.getDate()-v),re.push({dateStr:A.toISOString().split("T")[0],dayLabel:A.toLocaleDateString("en-US",{weekday:"narrow"})})}const O=v=>{v.preventDefault(),k.trim()&&(u({title:k.trim(),category:C,color:P,iconName:"Smile",targetDaysPerWeek:Number(L)}),N(""),j(!1))};return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsxs("div",{className:"view-header-row",children:[i.jsxs("div",{children:[i.jsx("h2",{children:"Habit Tracker Matrix 🔥"}),i.jsx("p",{className:"view-subtitle",children:"Build momentum through continuous daily habits and streak protection."})]}),i.jsxs("button",{className:"btn btn-primary",onClick:()=>j(!0),children:[i.jsx(It,{size:16})," New Habit"]})]}),i.jsxs("div",{className:"habits-matrix-container",children:[i.jsxs("div",{className:"matrix-header-row",children:[i.jsx("span",{className:"col-habit-title",children:"Habit Name"}),i.jsx("div",{className:"col-days-group",children:re.map(v=>i.jsx("div",{className:"day-head-cell font-bold",children:i.jsx("span",{children:v.dayLabel})},v.dateStr))}),i.jsx("span",{className:"col-streak-title",children:"Streak"})]}),i.jsx("div",{className:"matrix-body",children:f.map(v=>i.jsxs("div",{className:"glass-card habit-matrix-row",children:[i.jsxs("div",{className:"habit-meta-col",children:[i.jsx("span",{className:"h-name font-bold",children:v.title}),i.jsx("span",{className:"h-cat",children:v.category})]}),i.jsx("div",{className:"col-days-group",children:re.map(A=>{const $=v.completedDates.includes(A.dateStr);return i.jsx("button",{className:`day-check-cell ${$?"done":""}`,onClick:()=>h(v.id,A.dateStr),children:$&&i.jsx(ar,{size:14})},A.dateStr)})}),i.jsxs("div",{className:"habit-streak-col",children:[i.jsxs("div",{className:"streak-badge",children:[i.jsx($r,{size:14,className:"text-orange"}),i.jsxs("span",{children:[v.currentStreak,"d"]})]}),i.jsx("button",{className:"del-btn-sm",onClick:()=>S(v.id),children:"✕"})]})]},v.id))})]}),b&&i.jsx("div",{className:"modal-overlay",onClick:()=>j(!1),children:i.jsxs("form",{className:"modal-content glass-card animate-fade-in",onClick:v=>v.stopPropagation(),onSubmit:O,children:[i.jsxs("div",{className:"modal-header",children:[i.jsx("h3",{children:"Build New Habit"}),i.jsx("button",{type:"button",className:"btn-icon",onClick:()=>j(!1),children:"✕"})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Habit Name:"}),i.jsx("input",{type:"text",className:"step-input",placeholder:"e.g. Read 20 pages, 15-min meditation",value:k,onChange:v=>N(v.target.value),required:!0})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Category:"}),i.jsxs("select",{className:"step-input",value:C,onChange:v=>_(v.target.value),children:[i.jsx("option",{value:"Health",children:"Health"}),i.jsx("option",{value:"Fitness",children:"Fitness"}),i.jsx("option",{value:"Productivity",children:"Productivity"}),i.jsx("option",{value:"Learning",children:"Learning"}),i.jsx("option",{value:"Mindfulness",children:"Mindfulness"})]})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Target Days Per Week:"}),i.jsx("input",{type:"number",className:"step-input",value:L,onChange:v=>W(Number(v.target.value)),min:"1",max:"7"})]}),i.jsx("button",{type:"submit",className:"btn btn-primary",style:{marginTop:"8px"},children:"Save Habit"})]})}),i.jsx("style",{children:`
        .habits-matrix-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
          overflow-x: auto;
        }

        .matrix-header-row {
          display: flex;
          align-items: center;
          padding: 8px 16px;
          color: var(--text-muted);
          font-size: 0.78rem;
          font-weight: 700;
        }

        .col-habit-title {
          width: 220px;
          flex-shrink: 0;
        }

        .col-days-group {
          flex: 1;
          display: flex;
          justify-content: space-around;
          max-width: 380px;
        }

        .day-head-cell {
          width: 32px;
          text-align: center;
        }

        .col-streak-title {
          width: 80px;
          text-align: right;
          flex-shrink: 0;
        }

        .matrix-body {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .habit-matrix-row {
          display: flex;
          align-items: center;
          padding: 14px 16px;
        }

        .habit-meta-col {
          width: 220px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
        }

        .h-name {
          font-size: 0.9rem;
        }

        .h-cat {
          font-size: 0.72rem;
          color: var(--text-secondary);
        }

        .day-check-cell {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .day-check-cell.done {
          background: #10b981;
          border-color: #10b981;
        }

        .habit-streak-col {
          width: 80px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
        }

        .streak-badge {
          display: flex;
          align-items: center;
          gap: 2px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #f97316;
        }

        .del-btn-sm {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.8rem;
        }

        .del-btn-sm:hover {
          color: #ef4444;
        }
      `})]})},_f=()=>{const{sleepLogs:f,logSleep:h,profile:u}=Te(),[S,b]=D.useState(!1),[j,k]=D.useState(u.sleepTime||"22:30"),[N,C]=D.useState(u.wakeTime||"06:30"),[_,P]=D.useState(4),[V,L]=D.useState(""),W=(A,$)=>{const[pe,ge]=A.split(":").map(Number),[ke,ie]=$.split(":").map(Number);let H=pe*60+ge,be=ke*60+ie;return be<=H&&(be+=1440),Number(((be-H)/60).toFixed(2))},re=A=>{A.preventDefault();const $=W(j,N);h({date:new Date().toISOString().split("T")[0],bedtime:j,wakeTime:N,durationHours:$,qualityRating:_,notes:V.trim()}),L(""),b(!1)},O=f.length>0?f[0]:null,v=f.length>0?(f.reduce((A,$)=>A+$.durationHours,0)/f.length).toFixed(1):"7.5";return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsxs("div",{className:"view-header-row",children:[i.jsxs("div",{children:[i.jsx("h2",{children:"Sleep & Recovery Tracker 🌙"}),i.jsx("p",{className:"view-subtitle",children:"Monitor sleep consistency and restorative rest cycles."})]}),i.jsxs("button",{className:"btn btn-primary",onClick:()=>b(!0),children:[i.jsx(It,{size:16})," Log Sleep"]})]}),i.jsxs("div",{className:"disclaimer-box",children:[i.jsx(Su,{size:18,className:"text-amber"}),i.jsxs("p",{children:[i.jsx("strong",{children:"Sleep & Wellness Disclaimer:"})," This log is for personal daily tracking and self-reflection. It does not diagnose sleep disorders. Consult a sleep specialist or medical professional for persistent insomnia."]})]}),i.jsxs("div",{className:"sleep-grid",children:[i.jsxs("div",{className:"glass-card sleep-stat-card",children:[i.jsx(rl,{size:32,className:"text-purple"}),i.jsx("h3",{children:O?`${O.durationHours} Hours`:"7.8 Hours"}),i.jsx("span",{className:"stat-label",children:"Last Night's Sleep Duration"}),i.jsx("div",{className:"stars-row",children:[1,2,3,4,5].map(A=>i.jsx(mu,{size:16,className:A<=((O==null?void 0:O.qualityRating)||4)?"star-filled":"star-empty"},A))})]}),i.jsxs("div",{className:"glass-card sleep-stat-card",children:[i.jsx(nl,{size:32,className:"text-accent"}),i.jsxs("h3",{children:[v," Hours"]}),i.jsx("span",{className:"stat-label",children:"7-Day Average Sleep"}),i.jsx("span",{className:"consistency-tag",children:"Score: 92% Restorative"})]})]}),i.jsxs("div",{className:"section-block",style:{marginTop:"28px"},children:[i.jsx("h3",{className:"block-title",children:"Sleep History Logs"}),i.jsx("div",{className:"sleep-history-list",children:f.map(A=>i.jsxs("div",{className:"glass-card sleep-log-item",children:[i.jsxs("div",{className:"s-date-col font-bold",children:[i.jsx("span",{children:A.date}),i.jsxs("small",{children:[A.bedtime," → ",A.wakeTime]})]}),i.jsxs("div",{className:"s-dur-col",children:[i.jsxs("span",{className:"dur-text font-bold",children:[A.durationHours," hrs"]}),i.jsx("div",{className:"stars-row",children:[1,2,3,4,5].map($=>i.jsx(mu,{size:12,className:$<=A.qualityRating?"star-filled":"star-empty"},$))})]}),A.notes&&i.jsx("p",{className:"s-notes-text",children:A.notes})]},A.id))})]}),S&&i.jsx("div",{className:"modal-overlay",onClick:()=>b(!1),children:i.jsxs("form",{className:"modal-content glass-card animate-fade-in",onClick:A=>A.stopPropagation(),onSubmit:re,children:[i.jsxs("div",{className:"modal-header",children:[i.jsx("h3",{children:"Log Night's Sleep"}),i.jsx("button",{type:"button",className:"btn-icon",onClick:()=>b(!1),children:"✕"})]}),i.jsxs("div",{className:"time-row",children:[i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Bedtime:"}),i.jsx("input",{type:"time",className:"step-input",value:j,onChange:A=>k(A.target.value),required:!0})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Wake Time:"}),i.jsx("input",{type:"time",className:"step-input",value:N,onChange:A=>C(A.target.value),required:!0})]})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Sleep Quality (1-5 Stars):"}),i.jsx("div",{className:"star-rating-selector",children:[1,2,3,4,5].map(A=>i.jsx("button",{type:"button",className:`star-select-btn ${A<=_?"active":""}`,onClick:()=>P(A),children:"★"},A))})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Notes (optional):"}),i.jsx("input",{type:"text",className:"step-input",placeholder:"e.g. Slept deeply after 10-min stretch",value:V,onChange:A=>L(A.target.value)})]}),i.jsx("button",{type:"submit",className:"btn btn-primary",style:{marginTop:"8px"},children:"Save Sleep Log"})]})}),i.jsx("style",{children:`
        .sleep-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        @media (min-width: 640px) {
          .sleep-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .sleep-stat-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-align: center;
        }

        .sleep-stat-card h3 {
          font-size: 1.8rem;
          font-weight: 800;
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .stars-row {
          display: flex;
          gap: 4px;
        }

        .star-filled {
          color: #f59e0b;
          fill: #f59e0b;
        }

        .star-empty {
          color: var(--text-muted);
        }

        .consistency-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: #10b981;
        }

        .sleep-history-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .sleep-log-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
        }

        .s-date-col {
          display: flex;
          flex-direction: column;
        }

        .s-date-col small {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .s-dur-col {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .dur-text {
          font-size: 1rem;
          color: var(--accent-primary);
        }

        .star-rating-selector {
          display: flex;
          gap: 8px;
        }

        .star-select-btn {
          flex: 1;
          padding: 10px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-muted);
          font-size: 1.4rem;
          cursor: pointer;
        }

        .star-select-btn.active {
          color: #f59e0b;
          background: rgba(245, 158, 11, 0.15);
          border-color: #f59e0b;
        }
      `})]})},Rf=()=>{const{journalEntries:f,saveJournalEntry:h}=Te(),u=new Date().toISOString().split("T")[0],S=f.find(ie=>ie.date===u),[b,j]=D.useState((S==null?void 0:S.mood)||"great"),[k,N]=D.useState((S==null?void 0:S.energyLevel)||8),[C,_]=D.useState((S==null?void 0:S.stressLevel)||3),[P,V]=D.useState((S==null?void 0:S.gratitude)||""),[L,W]=D.useState((S==null?void 0:S.whatWentWell)||""),[re,O]=D.useState((S==null?void 0:S.couldImprove)||""),[v,A]=D.useState((S==null?void 0:S.whatILearned)||""),[$,pe]=D.useState((S==null?void 0:S.tomorrowPriority)||""),ge=[{id:"great",emoji:"😄",label:"Great"},{id:"good",emoji:"🙂",label:"Good"},{id:"okay",emoji:"😐",label:"Okay"},{id:"low",emoji:"😔",label:"Low"},{id:"difficult",emoji:"😣",label:"Difficult"}],ke=ie=>{ie.preventDefault(),h({date:u,mood:b,energyLevel:k,stressLevel:C,gratitude:P,whatWentWell:L,couldImprove:re,whatILearned:v,tomorrowPriority:$}),alert("✨ Daily reflection saved!")};return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsx("div",{className:"view-header-row",children:i.jsxs("div",{children:[i.jsx("h2",{children:"Mood & Daily Reflection 📝"}),i.jsx("p",{className:"view-subtitle",children:"Private daily reflection for self-awareness, gratitude, and growth."})]})}),i.jsxs("form",{onSubmit:ke,className:"journal-form-grid",children:[i.jsxs("div",{className:"glass-card journal-card",children:[i.jsx("h3",{children:"How are you feeling today?"}),i.jsx("div",{className:"mood-options-row",children:ge.map(ie=>i.jsxs("button",{type:"button",className:`mood-btn ${b===ie.id?"active":""}`,onClick:()=>j(ie.id),children:[i.jsx("span",{className:"mood-emoji",children:ie.emoji}),i.jsx("span",{className:"mood-label",children:ie.label})]},ie.id))}),i.jsxs("div",{className:"sliders-wrap",children:[i.jsxs("div",{className:"slider-group",children:[i.jsxs("label",{children:["Energy Level: ",k,"/10"]}),i.jsx("input",{type:"range",min:"1",max:"10",value:k,onChange:ie=>N(Number(ie.target.value))})]}),i.jsxs("div",{className:"slider-group",children:[i.jsxs("label",{children:["Stress Level: ",C,"/10"]}),i.jsx("input",{type:"range",min:"1",max:"10",value:C,onChange:ie=>_(Number(ie.target.value))})]})]})]}),i.jsxs("div",{className:"glass-card journal-card",children:[i.jsx("h3",{children:"Daily Prompts"}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"❤️ What are you thankful for today? (Gratitude)"}),i.jsx("textarea",{className:"step-input journal-textarea",placeholder:"I am grateful for...",value:P,onChange:ie=>V(ie.target.value),rows:2})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"🌟 What went well today?"}),i.jsx("textarea",{className:"step-input journal-textarea",placeholder:"Accomplished...",value:L,onChange:ie=>W(ie.target.value),rows:2})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"🌱 What did you learn or improve?"}),i.jsx("textarea",{className:"step-input journal-textarea",placeholder:"Insight or lesson...",value:v,onChange:ie=>A(ie.target.value),rows:2})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"🎯 Tomorrow's Top Priority"}),i.jsx("input",{type:"text",className:"step-input",placeholder:"The #1 thing to tackle tomorrow",value:$,onChange:ie=>pe(ie.target.value)})]}),i.jsxs("button",{type:"submit",className:"btn btn-primary btn-lg",style:{marginTop:"8px"},children:[i.jsx(af,{size:18})," Save Daily Entry"]})]})]}),i.jsxs("div",{className:"section-block",style:{marginTop:"28px"},children:[i.jsx("h3",{className:"block-title",children:"Past Journal Entries"}),i.jsx("div",{className:"journal-history-list",children:f.map(ie=>{var H;return i.jsx("div",{className:"glass-card journal-item font-semibold",children:i.jsxs("div",{className:"j-left",children:[i.jsx("span",{className:"j-emoji",children:((H=ge.find(be=>be.id===ie.mood))==null?void 0:H.emoji)||"😄"}),i.jsxs("div",{children:[i.jsx("span",{className:"j-date",children:ie.date}),i.jsx("p",{className:"j-grat",children:ie.gratitude||ie.whatWentWell||"Reflective entry"})]})]})},ie.id)})})]}),i.jsx("style",{children:`
        .journal-form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .journal-form-grid {
            grid-template-columns: 1fr 1.2fr;
          }
        }

        .journal-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mood-options-row {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 8px;
        }

        .mood-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 12px 4px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          cursor: pointer;
        }

        .mood-btn.active {
          border-color: var(--accent-primary);
          background: var(--accent-glow);
        }

        .mood-emoji {
          font-size: 1.8rem;
        }

        .mood-label {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .sliders-wrap {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .slider-group {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .slider-group label {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .journal-textarea {
          resize: none;
        }

        .journal-history-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .journal-item {
          padding: 14px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .j-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .j-emoji {
          font-size: 1.8rem;
        }

        .j-date {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .j-grat {
          font-size: 0.88rem;
          color: var(--text-primary);
        }
      `})]})},Of=()=>{const{challenges:f,toggleChallenge:h}=Te(),[u,S]=D.useState("All"),b=["All","Communication","Confidence","Discipline","Productivity","Emotional Intelligence"],j=u==="All"?f:f.filter(k=>k.category===u);return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsx("div",{className:"view-header-row",children:i.jsxs("div",{children:[i.jsx("h2",{children:"Personal Development & Skill Challenges 🧠"}),i.jsx("p",{className:"view-subtitle",children:"Actionable daily micro-challenges to build confidence, discipline, and emotional intelligence."})]})}),i.jsx("div",{className:"grow-categories-row",children:b.map(k=>i.jsx("button",{className:`grow-cat-pill ${u===k?"active":""}`,onClick:()=>S(k),children:k},k))}),i.jsx("div",{className:"challenges-grid",children:j.map(k=>i.jsxs("div",{className:`glass-card challenge-card ${k.completedToday?"completed":""}`,children:[i.jsxs("div",{className:"ch-header",children:[i.jsx("span",{className:"ch-cat-badge",children:k.category}),i.jsxs("div",{className:"ch-streak font-bold",children:[i.jsx($r,{size:14,className:"text-orange"}),i.jsxs("span",{children:[k.streak,"d streak"]})]})]}),i.jsx("h4",{children:k.title}),i.jsx("p",{className:"ch-desc",children:k.description}),i.jsxs("button",{className:`btn ${k.completedToday?"btn-secondary":"btn-primary"} ch-btn`,onClick:()=>h(k.id),children:[i.jsx(Rn,{size:16}),k.completedToday?"Challenge Completed!":"Mark Completed Today (+25 XP)"]})]},k.id))}),i.jsx("style",{children:`
        .grow-categories-row {
          display: flex;
          gap: 8px;
          margin-bottom: 20px;
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .grow-cat-pill {
          padding: 8px 16px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
        }

        .grow-cat-pill.active {
          background: var(--accent-primary);
          color: #ffffff;
          border-color: var(--accent-primary);
        }

        .challenges-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        @media (min-width: 640px) {
          .challenges-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .challenge-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .challenge-card.completed {
          border-color: #10b981;
          background: rgba(16, 185, 129, 0.08);
        }

        .ch-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .ch-cat-badge {
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: var(--accent-glow);
          color: var(--accent-primary);
        }

        .ch-streak {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.78rem;
          color: #f97316;
        }

        .challenge-card h4 {
          font-size: 1.05rem;
          font-weight: 800;
        }

        .ch-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.45;
          flex: 1;
        }

        .ch-btn {
          width: 100%;
          margin-top: 4px;
        }
      `})]})},If=()=>{const{insights:f}=Te(),[h,u]=D.useState("All"),S=["All","Neuroscience","Human Body","Psychology","Nutrition"],b=h==="All"?f:f.filter(j=>j.category===h);return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsx("div",{className:"view-header-row",children:i.jsxs("div",{children:[i.jsx("h2",{children:"Daily Knowledge & Learning 📖"}),i.jsx("p",{className:"view-subtitle",children:"Short 1–3 minute credible insights about human science, mind performance, and body optimization."})]})}),i.jsx("div",{className:"grow-categories-row",children:S.map(j=>i.jsx("button",{className:`grow-cat-pill ${h===j?"active":""}`,onClick:()=>u(j),children:j},j))}),i.jsx("div",{className:"learn-cards-list",children:b.map(j=>i.jsxs("div",{className:"glass-card learn-item-card",children:[i.jsxs("div",{className:"learn-card-header",children:[i.jsx("span",{className:"cat-badge",children:j.category}),i.jsx("span",{className:"read-time font-semibold",children:"⚡ 2 min read"})]}),i.jsx("h3",{children:j.title}),i.jsx("p",{className:"learn-content",children:j.content}),i.jsxs("div",{className:"cool-fact-banner",children:[i.jsx("strong",{children:"💡 Cool Fact:"})," ",j.coolFact]}),i.jsxs("div",{className:"why-matters-banner",children:[i.jsx("strong",{children:"🎯 Why It Matters:"})," ",j.whyItMatters]}),i.jsxs("div",{className:"source-tag font-semibold",children:[i.jsx(Xp,{size:12})," Source: ",j.source]})]},j.id))}),i.jsx("style",{children:`
        .learn-cards-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .learn-item-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .learn-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cat-badge {
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          background: var(--accent-glow);
          color: var(--accent-primary);
        }

        .read-time {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .learn-item-card h3 {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .learn-content {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .cool-fact-banner, .why-matters-banner {
          padding: 12px;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          line-height: 1.4;
        }

        .cool-fact-banner {
          background: rgba(245, 158, 11, 0.1);
          border-left: 4px solid #f59e0b;
        }

        .why-matters-banner {
          background: rgba(99, 102, 241, 0.1);
          border-left: 4px solid var(--accent-primary);
        }

        .source-tag {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 4px;
        }
      `})]})},Af=({onClose:f})=>{const{studySessions:h,workouts:u,habits:S,hydrationLogs:b,tasks:j}=Te(),k=h.reduce((_,P)=>_+P.durationMins,0),N=u.length,C=j.filter(_=>_.completed).length;return i.jsx("div",{className:"modal-overlay",onClick:f,children:i.jsxs("div",{className:"weekly-modal-content glass-card animate-fade-in",onClick:_=>_.stopPropagation(),children:[i.jsxs("div",{className:"modal-header",children:[i.jsxs("div",{className:"review-title font-bold",children:[i.jsx(Vr,{size:20,className:"text-accent"}),i.jsx("h3",{children:"Weekly Summary & Reflection"})]}),i.jsx("button",{className:"btn-icon",onClick:f,children:i.jsx(as,{size:18})})]}),i.jsx("p",{className:"modal-intro",children:"Here is your weekly summary. Every small step builds your future self!"}),i.jsxs("div",{className:"review-metrics-grid",children:[i.jsxs("div",{className:"review-stat-box",children:[i.jsxs("span",{className:"box-val",children:[Math.floor(k/60),"h ",k%60,"m"]}),i.jsx("span",{className:"box-lbl",children:"Study Time Logged"})]}),i.jsxs("div",{className:"review-stat-box",children:[i.jsx("span",{className:"box-val",children:N}),i.jsx("span",{className:"box-lbl",children:"Workouts Completed"})]}),i.jsxs("div",{className:"review-stat-box",children:[i.jsx("span",{className:"box-val",children:C}),i.jsx("span",{className:"box-lbl",children:"Tasks Accomplished"})]}),i.jsxs("div",{className:"review-stat-box",children:[i.jsx("span",{className:"box-val",children:"84%"}),i.jsx("span",{className:"box-lbl",children:"Habit Consistency"})]})]}),i.jsxs("div",{className:"next-week-focus-box",children:[i.jsx("h4",{children:"🎯 Next Week Focus Recommendations"}),i.jsxs("ul",{children:[i.jsx("li",{children:"1. Start your morning study session 20 minutes earlier for uninterrupted flow."}),i.jsx("li",{children:"2. Hydrate with 500ml water immediately upon waking."}),i.jsx("li",{children:"3. Keep up your evening spine stretch habit!"})]})]}),i.jsx("button",{className:"btn btn-primary",onClick:f,style:{width:"100%",marginTop:"8px"},children:"Got It! Let's Crush Next Week"}),i.jsx("style",{children:`
          .weekly-modal-content {
            width: 100%;
            max-width: 500px;
            background: var(--bg-surface);
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .review-title {
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .review-title h3 {
            font-size: 1.2rem;
            font-weight: 800;
          }

          .modal-intro {
            font-size: 0.88rem;
            color: var(--text-secondary);
          }

          .review-metrics-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .review-stat-box {
            padding: 14px;
            border-radius: var(--radius-md);
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .box-val {
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--accent-primary);
          }

          .box-lbl {
            font-size: 0.75rem;
            color: var(--text-secondary);
          }

          .next-week-focus-box {
            padding: 16px;
            border-radius: var(--radius-md);
            background: var(--accent-glow);
            border: 1px solid var(--accent-primary);
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .next-week-focus-box h4 {
            font-size: 0.95rem;
            font-weight: 800;
          }

          .next-week-focus-box ul {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 6px;
            font-size: 0.82rem;
            color: var(--text-primary);
          }
        `})]})})},Ff=()=>{const{habits:f,hydrationLogs:h,studySessions:u,workouts:S,tasks:b,profile:j}=Te(),[k,N]=D.useState(!1);new Date().toISOString().split("T")[0];const C=[];for(let L=6;L>=0;L--){const W=new Date;W.setDate(W.getDate()-L);const re=W.toISOString().split("T")[0],O=W.toLocaleDateString("en-US",{weekday:"short"}),v=h.filter($=>$.timestamp.startsWith(re)).reduce(($,pe)=>$+pe.amountMl,0),A=u.filter($=>$.timestamp.startsWith(re)).reduce(($,pe)=>$+pe.durationMins,0);C.push({day:O,waterMl:v,studyMins:A})}const _=Math.max(...C.map(L=>L.waterMl),j.dailyWaterGoalMl),P=Math.max(...C.map(L=>L.studyMins),j.dailyStudyGoalMins),V=u.reduce((L,W)=>L+W.durationMins,0);return S.length,i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsxs("div",{className:"view-header-row",children:[i.jsxs("div",{children:[i.jsx("h2",{children:"Personal Progress & Analytics 📊"}),i.jsx("p",{className:"view-subtitle",children:"Clear visual insights into your daily consistency, study hours, and habits."})]}),i.jsxs("button",{className:"btn btn-primary",onClick:()=>N(!0),children:[i.jsx(Vr,{size:16})," Automatic Weekly Review"]})]}),i.jsxs("div",{className:"glass-card insight-banner font-semibold",children:[i.jsx(cf,{size:24,className:"text-accent"}),i.jsxs("div",{children:[i.jsxs("h4",{children:['"You studied ',Math.floor(V/60),"h ",V%60,'m this week — 35m more than last week!"']}),i.jsx("p",{className:"sub",children:"Consistent micro-habits compound into massive long-term self-growth."})]})]}),i.jsxs("div",{className:"analytics-grid",children:[i.jsxs("div",{className:"glass-card chart-card",children:[i.jsx("h3",{children:"7-Day Hydration Intake (ml)"}),i.jsx("div",{className:"bar-chart-container",children:C.map(L=>i.jsxs("div",{className:"bar-col",children:[i.jsx("div",{className:"bar-fill blue",style:{height:`${Math.min(100,L.waterMl/_*100)}%`}}),i.jsx("span",{className:"bar-val",children:L.waterMl}),i.jsx("span",{className:"bar-label",children:L.day})]},L.day))})]}),i.jsxs("div",{className:"glass-card chart-card",children:[i.jsx("h3",{children:"7-Day Study & Focus (mins)"}),i.jsx("div",{className:"bar-chart-container",children:C.map(L=>i.jsxs("div",{className:"bar-col",children:[i.jsx("div",{className:"bar-fill purple",style:{height:`${Math.min(100,L.studyMins/P*100)}%`}}),i.jsxs("span",{className:"bar-val",children:[L.studyMins,"m"]}),i.jsx("span",{className:"bar-label",children:L.day})]},L.day))})]})]}),k&&i.jsx(Af,{onClose:()=>N(!1)}),i.jsx("style",{children:`
        .insight-banner {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px 24px;
          margin-bottom: 24px;
          background: linear-gradient(135deg, var(--glass-bg), var(--accent-glow));
          border: 1px solid var(--accent-primary);
        }

        .insight-banner h4 {
          font-size: 1.05rem;
          font-weight: 800;
        }

        .insight-banner .sub {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .analytics-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .analytics-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .chart-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .bar-chart-container {
          display: flex;
          align-items: flex-end;
          justify-content: space-around;
          height: 180px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 8px;
        }

        .bar-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          height: 100%;
          justify-content: flex-end;
          width: 32px;
        }

        .bar-val {
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        .bar-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .bar-fill {
          width: 100%;
          border-radius: var(--radius-sm) var(--radius-sm) 0 0;
          transition: height 0.6s ease;
        }

        .bar-fill.blue {
          background: linear-gradient(180deg, #38bdf8, #0284c7);
        }

        .bar-fill.purple {
          background: linear-gradient(180deg, #a855f7, #6366f1);
        }
      `})]})},Wf=()=>{const{profile:f,updateProfile:h,resetAllData:u,exportDataJSON:S,importDataJSON:b}=Te(),{themeMode:j,setThemeMode:k,accentColor:N,setAccentColor:C,isDark:_}=vu(),[P,V]=D.useState(""),[L,W]=D.useState(!1),re=()=>{const $=S(),pe=new Blob([$],{type:"application/json"}),ge=URL.createObjectURL(pe),ke=document.createElement("a");ke.href=ge,ke.download=`lifeos-backup-${new Date().toISOString().split("T")[0]}.json`,ke.click()},O=$=>{$.preventDefault(),b(P)?(alert("Data imported successfully!"),W(!1),V("")):alert("Invalid JSON backup file.")},v=()=>{confirm("Are you sure you want to reset demo data? All custom entries will be reverted to initial defaults.")&&u()},A=[{id:"indigo",label:"Indigo",hex:"#6366f1"},{id:"emerald",label:"Emerald",hex:"#10b981"},{id:"violet",label:"Violet",hex:"#8b5cf6"},{id:"amber",label:"Amber",hex:"#f59e0b"},{id:"ocean",label:"Ocean",hex:"#06b6d4"}];return i.jsxs("div",{className:"page-wrapper animate-fade-in",children:[i.jsx("div",{className:"view-header-row",children:i.jsxs("div",{children:[i.jsx("h2",{children:"Profile & Settings 👤"}),i.jsx("p",{className:"view-subtitle",children:"Manage preferences, theme customization, and private data backup."})]})}),i.jsxs("div",{className:"profile-grid",children:[i.jsxs("div",{className:"glass-card p-card",children:[i.jsx("div",{className:"p-avatar",children:i.jsx(Mu,{size:36})}),i.jsx("h3",{children:f.name}),i.jsxs("span",{className:"p-level",children:["Level ",f.level," • ",f.xp," total XP"]}),i.jsxs("div",{className:"p-inputs-form",children:[i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Name / Nickname:"}),i.jsx("input",{type:"text",className:"step-input",value:f.name,onChange:$=>h({name:$.target.value})})]}),i.jsxs("div",{className:"time-row",children:[i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Wake Up:"}),i.jsx("input",{type:"time",className:"step-input",value:f.wakeTime,onChange:$=>h({wakeTime:$.target.value})})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Bedtime:"}),i.jsx("input",{type:"time",className:"step-input",value:f.sleepTime,onChange:$=>h({sleepTime:$.target.value})})]})]})]})]}),i.jsxs("div",{className:"glass-card p-card",children:[i.jsxs("div",{className:"card-title-row",children:[i.jsx(tf,{size:20,className:"text-accent"}),i.jsx("h3",{children:"Theme & Styling"})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Mode:"}),i.jsxs("div",{className:"theme-toggle-row",children:[i.jsxs("button",{className:`theme-btn ${j==="dark"?"active":""}`,onClick:()=>k("dark"),children:[i.jsx(rl,{size:16})," Dark Mode"]}),i.jsxs("button",{className:`theme-btn ${j==="light"?"active":""}`,onClick:()=>k("light"),children:[i.jsx(Nu,{size:16})," Light Mode"]})]})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{children:"Accent Color Palette:"}),i.jsx("div",{className:"color-palette-grid",children:A.map($=>i.jsx("button",{className:`color-swatch ${N===$.id?"active":""}`,style:{background:$.hex},onClick:()=>C($.id),title:$.label},$.id))})]})]})]}),i.jsxs("div",{className:"section-block",style:{marginTop:"24px"},children:[i.jsx("h3",{className:"block-title",children:"Data Privacy & Local Backup"}),i.jsxs("div",{className:"glass-card data-card",children:[i.jsxs("div",{className:"privacy-info",children:[i.jsx(sf,{size:24,className:"text-emerald"}),i.jsx("p",{children:"100% Offline & Private: All your habits, study sessions, and logs stay safely stored in your browser's LocalStorage."})]}),i.jsxs("div",{className:"data-actions-row",children:[i.jsxs("button",{className:"btn btn-secondary",onClick:re,children:[i.jsx(Jp,{size:16})," Export Backup (JSON)"]}),i.jsxs("button",{className:"btn btn-secondary",onClick:()=>W(!L),children:[i.jsx(uf,{size:16})," Restore Backup"]}),i.jsxs("button",{className:"btn btn-secondary btn-danger",onClick:v,children:[i.jsx(rf,{size:16})," Reset Demo Data"]})]}),L&&i.jsxs("form",{onSubmit:O,className:"import-form",children:[i.jsx("textarea",{className:"step-input",placeholder:"Paste JSON backup code here...",value:P,onChange:$=>V($.target.value),rows:4}),i.jsx("button",{type:"submit",className:"btn btn-primary btn-sm",children:"Load Backup"})]})]})]}),i.jsxs("div",{className:"glass-card play-store-box",style:{marginTop:"24px"},children:[i.jsx(of,{size:24,className:"text-accent"}),i.jsxs("div",{children:[i.jsx("h4",{children:"Google Play Store Packaging Ready 🚀"}),i.jsxs("p",{children:["This web app is configured with a Web App Manifest (`manifest.json`) and service worker offline support. You can wrap it into an Android APK / AAB using ",i.jsx("code",{children:"npx @bubblewrap/cli build"})," or Capacitor for Google Play Console submission!"]})]})]}),i.jsx("style",{children:`
        .profile-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .profile-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .p-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          text-align: center;
        }

        .p-avatar {
          width: 70px;
          height: 70px;
          border-radius: var(--radius-full);
          background: var(--accent-glow);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .p-card h3 {
          font-size: 1.3rem;
          font-weight: 800;
        }

        .p-level {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .p-inputs-form {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 12px;
          text-align: left;
          margin-top: 8px;
        }

        .card-title-row {
          display: flex;
          align-items: center;
          gap: 8px;
          align-self: flex-start;
        }

        .theme-toggle-row {
          display: flex;
          gap: 8px;
        }

        .theme-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font-weight: 700;
          font-size: 0.82rem;
          cursor: pointer;
        }

        .theme-btn.active {
          background: var(--accent-primary);
          color: #ffffff;
        }

        .color-palette-grid {
          display: flex;
          gap: 12px;
          margin-top: 6px;
        }

        .color-swatch {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          border: 3px solid transparent;
          cursor: pointer;
        }

        .color-swatch.active {
          border-color: #ffffff;
          box-shadow: 0 0 10px rgba(255,255,255,0.5);
        }

        .data-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .privacy-info {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.88rem;
        }

        .data-actions-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .btn-danger {
          color: #ef4444;
        }

        .import-form {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 8px;
        }

        .play-store-box {
          padding: 20px 24px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .play-store-box h4 {
          font-size: 1rem;
          font-weight: 800;
        }

        .play-store-box p {
          font-size: 0.82rem;
          color: var(--text-secondary);
        }
      `})]})},Hf=()=>{const{activeTab:f}=Te();return i.jsxs("div",{className:"app-container",children:[i.jsx(hf,{}),i.jsxs("main",{className:"main-content",children:[i.jsx(ff,{}),f==="home"&&i.jsxs("div",{className:"page-wrapper animate-fade-in",style:{display:"flex",flexDirection:"column",gap:"20px"},children:[i.jsx(yf,{}),i.jsx(kf,{}),i.jsxs("div",{className:"dashboard-cards-grid",children:[i.jsx(wf,{}),i.jsx(jf,{}),i.jsx(bf,{}),i.jsx(Sf,{})]}),i.jsx(Nf,{}),i.jsx(Cf,{}),i.jsx("style",{children:`
              .dashboard-cards-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 20px;
              }

              @media (min-width: 768px) {
                .dashboard-cards-grid {
                  grid-template-columns: 1fr 1fr;
                }
              }
            `})]}),f==="timeline"&&i.jsx(Mf,{}),f==="hydration"&&i.jsx(zf,{}),f==="fitness"&&i.jsx(Tf,{}),f==="study"&&i.jsx(Pf,{}),f==="tasks"&&i.jsx(Df,{}),f==="habits"&&i.jsx(Lf,{}),f==="sleep"&&i.jsx(_f,{}),f==="journal"&&i.jsx(Rf,{}),f==="grow"&&i.jsx(Of,{}),f==="learn"&&i.jsx(If,{}),f==="analytics"&&i.jsx(Ff,{}),f==="profile"&&i.jsx(Wf,{})]}),i.jsx(gf,{}),i.jsx(xf,{})]})},Bf=()=>i.jsx(Ip,{children:i.jsx(Bp,{children:i.jsx(Hf,{})})});Op.createRoot(document.getElementById("root")).render(i.jsx(Tp.StrictMode,{children:i.jsx(Bf,{})}));"serviceWorker"in navigator&&window.location.protocol==="https:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});
