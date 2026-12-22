(()=>{var e1=Object.create;var O0=Object.defineProperty;var n1=Object.getOwnPropertyDescriptor;var i1=Object.getOwnPropertyNames;var s1=Object.getPrototypeOf,a1=Object.prototype.hasOwnProperty;var Rs=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var r1=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of i1(t))!a1.call(e,s)&&s!==n&&O0(e,s,{get:()=>t[s],enumerable:!(i=n1(t,s))||i.enumerable});return e};var ld=(e,t,n)=>(n=e!=null?e1(s1(e)):{},r1(t||!e||!e.__esModule?O0(n,"default",{value:e,enumerable:!0}):n,e));var tv=Rs(It=>{"use strict";var hd=Symbol.for("react.transitional.element"),o1=Symbol.for("react.portal"),l1=Symbol.for("react.fragment"),c1=Symbol.for("react.strict_mode"),u1=Symbol.for("react.profiler"),h1=Symbol.for("react.consumer"),f1=Symbol.for("react.context"),d1=Symbol.for("react.forward_ref"),p1=Symbol.for("react.suspense"),m1=Symbol.for("react.memo"),W0=Symbol.for("react.lazy"),g1=Symbol.for("react.activity"),v1=Symbol.for("react.view_transition"),G0=Symbol.iterator;function _1(e){return e===null||typeof e!="object"?null:(e=G0&&e[G0]||e["@@iterator"],typeof e=="function"?e:null)}var Y0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Z0=Object.assign,J0={};function mr(e,t,n){this.props=e,this.context=t,this.refs=J0,this.updater=n||Y0}mr.prototype.isReactComponent={};mr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function K0(){}K0.prototype=mr.prototype;function fd(e,t,n){this.props=e,this.context=t,this.refs=J0,this.updater=n||Y0}var dd=fd.prototype=new K0;dd.constructor=fd;Z0(dd,mr.prototype);dd.isPureReactComponent=!0;var k0=Array.isArray;function ud(){}var ye={H:null,A:null,T:null,S:null},Q0=Object.prototype.hasOwnProperty;function pd(e,t,n){var i=n.ref;return{$$typeof:hd,type:e,key:t,ref:i!==void 0?i:null,props:n}}function y1(e,t){return pd(e.type,t,e.props)}function md(e){return typeof e=="object"&&e!==null&&e.$$typeof===hd}function x1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var X0=/\/+/g;function cd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?x1(""+e.key):t.toString(36)}function S1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ud,ud):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function pr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case hd:case o1:r=!0;break;case W0:return r=e._init,pr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+cd(e,0):i,k0(s)?(n="",r!=null&&(n=r.replace(X0,"$&/")+"/"),pr(s,t,n,"",function(c){return c})):s!=null&&(md(s)&&(s=y1(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(X0,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(k0(e))for(var l=0;l<e.length;l++)i=e[l],a=o+cd(i,l),r+=pr(i,t,n,a,s);else if(l=_1(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+cd(i,l++),r+=pr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return pr(S1(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Uc(e,t,n){if(e==null)return e;var i=[],s=0;return pr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function M1(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var q0=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function j0(e){var t=ye.T,n={};n.types=t!==null?t.types:null,ye.T=n;try{var i=e(),s=ye.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(ud,q0)}catch(a){q0(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),ye.T=t}}function $0(e){var t=ye.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else j0($0.bind(null,e))}var b1={map:Uc,forEach:function(e,t,n){Uc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Uc(e,function(){t++}),t},toArray:function(e){return Uc(e,function(t){return t})||[]},only:function(e){if(!md(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};It.Activity=g1;It.Children=b1;It.Component=mr;It.Fragment=l1;It.Profiler=u1;It.PureComponent=fd;It.StrictMode=c1;It.Suspense=p1;It.ViewTransition=v1;It.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ye;It.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ye.H.useMemoCache(e)}};It.addTransitionType=$0;It.cache=function(e){return function(){return e.apply(null,arguments)}};It.cacheSignal=function(){return null};It.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Z0({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!Q0.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return pd(e.type,s,i)};It.createContext=function(e){return e={$$typeof:f1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:h1,_context:e},e};It.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)Q0.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return pd(e,a,s)};It.createRef=function(){return{current:null}};It.forwardRef=function(e){return{$$typeof:d1,render:e}};It.isValidElement=md;It.lazy=function(e){return{$$typeof:W0,_payload:{_status:-1,_result:e},_init:M1}};It.memo=function(e,t){return{$$typeof:m1,type:e,compare:t===void 0?null:t}};It.startTransition=j0;It.unstable_useCacheRefresh=function(){return ye.H.useCacheRefresh()};It.use=function(e){return ye.H.use(e)};It.useActionState=function(e,t,n){return ye.H.useActionState(e,t,n)};It.useCallback=function(e,t){return ye.H.useCallback(e,t)};It.useContext=function(e){return ye.H.useContext(e)};It.useDebugValue=function(){};It.useDeferredValue=function(e,t){return ye.H.useDeferredValue(e,t)};It.useEffect=function(e,t){return ye.H.useEffect(e,t)};It.useEffectEvent=function(e){return ye.H.useEffectEvent(e)};It.useId=function(){return ye.H.useId()};It.useImperativeHandle=function(e,t,n){return ye.H.useImperativeHandle(e,t,n)};It.useInsertionEffect=function(e,t){return ye.H.useInsertionEffect(e,t)};It.useLayoutEffect=function(e,t){return ye.H.useLayoutEffect(e,t)};It.useMemo=function(e,t){return ye.H.useMemo(e,t)};It.useOptimistic=function(e,t){return ye.H.useOptimistic(e,t)};It.useReducer=function(e,t,n){return ye.H.useReducer(e,t,n)};It.useRef=function(e){return ye.H.useRef(e)};It.useState=function(e){return ye.H.useState(e)};It.useSyncExternalStore=function(e,t,n){return ye.H.useSyncExternalStore(e,t,n)};It.useTransition=function(){return ye.H.useTransition()};It.version="19.3.1"});var ko=Rs((j3,ev)=>{"use strict";ev.exports=tv()});var hv=Rs(Ae=>{"use strict";function yd(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Lc(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Ui(e){return e.length===0?null:e[0]}function Ic(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Lc(o,n))l<s&&0>Lc(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Lc(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Lc(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ae.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(nv=performance,Ae.unstable_now=function(){return nv.now()}):(gd=Date,iv=gd.now(),Ae.unstable_now=function(){return gd.now()-iv});var nv,gd,iv,ts=[],Ds=[],T1=1,ei=null,ln=3,xd=!1,Xo=!1,qo=!1,Sd=!1,rv=typeof setTimeout=="function"?setTimeout:null,ov=typeof clearTimeout=="function"?clearTimeout:null,sv=typeof setImmediate<"u"?setImmediate:null;function Oc(e){for(var t=Ui(Ds);t!==null;){if(t.callback===null)Ic(Ds);else if(t.startTime<=e)Ic(Ds),t.sortIndex=t.expirationTime,yd(ts,t);else break;t=Ui(Ds)}}function Md(e){if(qo=!1,Oc(e),!Xo)if(Ui(ts)!==null)Xo=!0,vr||(vr=!0,gr());else{var t=Ui(Ds);t!==null&&bd(Md,t.startTime-e)}}var vr=!1,Wo=-1,lv=5,cv=-1;function uv(){return Sd?!0:!(Ae.unstable_now()-cv<lv)}function vd(){if(Sd=!1,vr){var e=Ae.unstable_now();cv=e;var t=!0;try{t:{Xo=!1,qo&&(qo=!1,ov(Wo),Wo=-1),xd=!0;var n=ln;try{e:{for(Oc(e),ei=Ui(ts);ei!==null&&!(ei.expirationTime>e&&uv());){var i=ei.callback;if(typeof i=="function"){ei.callback=null,ln=ei.priorityLevel;var s=i(ei.expirationTime<=e);if(e=Ae.unstable_now(),typeof s=="function"){ei.callback=s,Oc(e),t=!0;break e}ei===Ui(ts)&&Ic(ts),Oc(e)}else Ic(ts);ei=Ui(ts)}if(ei!==null)t=!0;else{var a=Ui(Ds);a!==null&&bd(Md,a.startTime-e),t=!1}}break t}finally{ei=null,ln=n,xd=!1}t=void 0}}finally{t?gr():vr=!1}}}var gr;typeof sv=="function"?gr=function(){sv(vd)}:typeof MessageChannel<"u"?(_d=new MessageChannel,av=_d.port2,_d.port1.onmessage=vd,gr=function(){av.postMessage(null)}):gr=function(){rv(vd,0)};var _d,av;function bd(e,t){Wo=rv(function(){e(Ae.unstable_now())},t)}Ae.unstable_IdlePriority=5;Ae.unstable_ImmediatePriority=1;Ae.unstable_LowPriority=4;Ae.unstable_NormalPriority=3;Ae.unstable_Profiling=null;Ae.unstable_UserBlockingPriority=2;Ae.unstable_cancelCallback=function(e){e.callback=null};Ae.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):lv=0<e?Math.floor(1e3/e):5};Ae.unstable_getCurrentPriorityLevel=function(){return ln};Ae.unstable_next=function(e){switch(ln){case 1:case 2:case 3:var t=3;break;default:t=ln}var n=ln;ln=t;try{return e()}finally{ln=n}};Ae.unstable_requestPaint=function(){Sd=!0};Ae.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=ln;ln=e;try{return t()}finally{ln=n}};Ae.unstable_scheduleCallback=function(e,t,n){var i=Ae.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:T1++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,yd(Ds,e),Ui(ts)===null&&e===Ui(Ds)&&(qo?(ov(Wo),Wo=-1):qo=!0,bd(Md,n-i))):(e.sortIndex=s,yd(ts,e),Xo||xd||(Xo=!0,vr||(vr=!0,gr()))),e};Ae.unstable_shouldYield=uv;Ae.unstable_wrapCallback=function(e){var t=ln;return function(){var n=ln;ln=t;try{return e.apply(this,arguments)}finally{ln=n}}}});var dv=Rs((tD,fv)=>{"use strict";fv.exports=hv()});var gv=Rs(cn=>{"use strict";var E1=ko();function mv(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ns(){}var vn={d:{f:Ns,r:function(){throw Error(mv(522))},D:Ns,C:Ns,L:Ns,m:Ns,X:Ns,S:Ns,M:Ns},p:0,findDOMNode:null},A1=Symbol.for("react.portal"),w1=Symbol.for("react.recoverable"),pv=Symbol.for("react.optimistic_key");function C1(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:A1,key:i==null?null:i===pv?pv:""+i,children:e,containerInfo:t,implementation:n}}var Yo=E1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Pc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=vn;cn.browser=function(e){return{$$typeof:w1,_reason:e}};cn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(mv(299));return C1(e,t,null,n)};cn.flushSync=function(e){var t=Yo.T,n=vn.p;try{if(Yo.T=null,vn.p=2,e)return e()}finally{Yo.T=t,vn.p=n,vn.d.f()}};cn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,vn.d.C(e,t))};cn.prefetchDNS=function(e){typeof e=="string"&&vn.d.D(e)};cn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Pc(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?vn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&vn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};cn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Pc(t.as,t.crossOrigin);vn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&vn.d.M(e)};cn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Pc(n,t.crossOrigin);vn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};cn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Pc(t.as,t.crossOrigin);vn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else vn.d.m(e)};cn.requestFormReset=function(e){vn.d.r(e)};cn.unstable_batchedUpdates=function(e,t){return e(t)};cn.useFormState=function(e,t,n){return Yo.H.useFormState(e,t,n)};cn.useFormStatus=function(){return Yo.H.useHostTransitionStatus()};cn.version="19.3.1"});var yv=Rs((nD,_v)=>{"use strict";function vv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vv)}catch(e){console.error(e)}}vv(),_v.exports=gv()});var aM=Rs(vh=>{"use strict";var qe=dv(),sy=ko(),R1=yv();function W(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ay(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ol(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function ry(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function oy(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function xv(e){if(Ol(e)!==e)throw Error(W(188))}function D1(e){var t=e.alternate;if(!t){if(t=Ol(e),t===null)throw Error(W(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return xv(s),e;if(a===i)return xv(s),t;a=a.sibling}throw Error(W(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(W(189))}}if(n.alternate!==i)throw Error(W(190))}if(n.tag!==3)throw Error(W(188));return n.stateNode.current===n?e:t}function ly(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=ly(e),t!==null)return t;e=e.sibling}return null}function Rn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Rn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function qa(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Sv(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function cy(e){var t=[null,null],n=qa(e);return n===null||uy(t,e,n.child,{foundSelf:!1}),t}function uy(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&uy(e,t,n.child,i))return!0;n=n.sibling}return!1}function Xe(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(W(559))}}var Tr=null,ep=null;function N1(e,t,n){return e===n?!0:e===t?(Tr=e,!0):!1}function U1(e,t,n){return e===n?(ep=e,!1):e===t?(ep!==null&&(Tr=e),!0):!1}function Mv(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function np(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var ve=Object.assign,L1=Symbol.for("react.element"),zc=Symbol.for("react.transitional.element"),tl=Symbol.for("react.portal"),Er=Symbol.for("react.fragment"),hy=Symbol.for("react.strict_mode"),ip=Symbol.for("react.profiler"),fy=Symbol.for("react.consumer"),Bi=Symbol.for("react.context"),fm=Symbol.for("react.forward_ref"),sp=Symbol.for("react.suspense"),ap=Symbol.for("react.suspense_list"),dm=Symbol.for("react.memo"),Is=Symbol.for("react.lazy");Symbol.for("react.scope");var rp=Symbol.for("react.activity"),O1=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var I1=Symbol.for("react.memo_cache_sentinel"),op=Symbol.for("react.view_transition"),P1=Symbol.for("react.recoverable"),bv=Symbol.iterator;function Zo(e){return e===null||typeof e!="object"?null:(e=bv&&e[bv]||e["@@iterator"],typeof e=="function"?e:null)}var z1=Symbol.for("react.client.reference");function lp(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===z1?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Er:return"Fragment";case ip:return"Profiler";case hy:return"StrictMode";case sp:return"Suspense";case ap:return"SuspenseList";case rp:return"Activity";case op:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case tl:return"Portal";case Bi:return e.displayName||"Context";case fy:return(e._context.displayName||"Context")+".Consumer";case fm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case dm:return t=e.displayName||null,t!==null?t:lp(e.type)||"Memo";case Is:t=e._payload,e=e._init;try{return lp(e(t))}catch{}}return null}var el=Array.isArray,Lt=sy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se=R1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ua={pending:!1,data:null,method:null,action:null},cp=[],Ar=-1;function qi(e){return{current:e}}function sn(e){0>Ar||(e.current=cp[Ar],cp[Ar]=null,Ar--)}function Me(e,t){Ar++,cp[Ar]=e.current,e.current=t}var Gi=qi(null),_l=qi(null),Xs=qi(null),bu=qi(null);function Tu(e,t){switch(Me(Xs,t),Me(_l,e),Me(Gi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?z_(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=z_(t),e=OS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}sn(Gi),Me(Gi,e)}function Wr(){sn(Gi),sn(_l),sn(Xs)}function up(e){var t=e.memoizedState;t!==null&&(no._currentValue=t.memoizedState,Me(bu,e)),t=Gi.current;var n=OS(t,e.type);t!==n&&(Me(_l,e),Me(Gi,n))}function Eu(e){_l.current===e&&(sn(Gi),sn(_l)),bu.current===e&&(sn(bu),no._currentValue=Ua)}var Td,Tv;function Ls(e){if(Td===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Td=t&&t[1]||"",Tv=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Td+e+Tv}var Ed=!1;function Ad(e,t){if(!e||Ed)return"";Ed=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(v){var f=v}Reflect.construct(e,[],d)}else{try{d.call()}catch(v){f=v}d=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(v){f=v}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(v){if(v&&f&&typeof v.stack=="string")return[v.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=s);break}}}finally{Ed=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ls(n):""}function B1(e,t){switch(e.tag){case 26:case 27:case 5:return Ls(e.type);case 16:return Ls("Lazy");case 13:return e.child!==t&&t!==null?Ls("Suspense Fallback"):Ls("Suspense");case 19:return Ls("SuspenseList");case 0:case 15:return Ad(e.type,!1);case 11:return Ad(e.type.render,!1);case 1:return Ad(e.type,!0);case 31:return Ls("Activity");case 30:return Ls("ViewTransition");default:return""}}function Ev(e){try{var t="",n=null;do t+=B1(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var hp=Object.prototype.hasOwnProperty,pm=qe.unstable_scheduleCallback,wd=qe.unstable_cancelCallback,F1=qe.unstable_shouldYield,H1=qe.unstable_requestPaint,Hn=qe.unstable_now,V1=qe.unstable_getCurrentPriorityLevel,dy=qe.unstable_ImmediatePriority,py=qe.unstable_UserBlockingPriority,Au=qe.unstable_NormalPriority,G1=qe.unstable_LowPriority,my=qe.unstable_IdlePriority,k1=qe.log,X1=qe.unstable_setDisableYieldValue,Il=null,Vn=null;function Bs(e){if(typeof k1=="function"&&X1(e),Vn&&typeof Vn.setStrictMode=="function")try{Vn.setStrictMode(Il,e)}catch{}}var Gn=Math.clz32?Math.clz32:Y1,q1=Math.log,W1=Math.LN2;function Y1(e){return e>>>=0,e===0?32:31-(q1(e)/W1|0)|0}var Bc=256,Fc=262144,Hc=4194304;function wa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ju(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=wa(i):(r&=o,r!==0?s=wa(r):n||(n=o&~e,n!==0&&(s=wa(n))))):(o=i&~a,o!==0?s=wa(o):r!==0?s=wa(r):n||(n=i&~e,n!==0&&(s=wa(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Pl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function gy(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-Gn(n),s=1<<i;t|=e[i],n&=~s}return t}function Z1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vy(){var e=Hc;return Hc<<=1,(Hc&62914560)===0&&(Hc=4194304),e}function Cd(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function zl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function J1(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-Gn(n),d=1<<h;o[h]=0,l[h]=-1;var f=c[h];if(f!==null)for(c[h]=null,h=0;h<f.length;h++){var p=f[h];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&_y(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function _y(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Gn(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function yy(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Gn(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function xy(e,t){var n=t&-t;return n=(n&42)!==0?1:mm(n),(n&(e.suspendedLanes|t))!==0?0:n}function mm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function gm(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Sy(){var e=se.p;return e!==0?e:(e=window.event,e===void 0?32:nM(e.type))}function Av(e,t){var n=se.p;try{return se.p=e,t()}finally{se.p=n}}var ds=Math.random().toString(36).slice(2),en="__reactFiber$"+ds,Dn="__reactProps$"+ds,ao="__reactContainer$"+ds,wv="__reactEvents$"+ds,K1="__reactListeners$"+ds,Q1="__reactHandles$"+ds,Cv="__reactResources$"+ds,Bl="__reactMarker$"+ds,wu="__reactLoad$"+ds;function $u(e){delete e[en],delete e[Dn],delete e[K1],delete e[Q1]}function Da(e){var t;if(t=e[en])return t;for(var n=e.parentNode;n;){if(t=n[ao]||n[en]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=q_(e);e!==null;){if(n=e[en])return n;e=q_(e)}return t}e=n,n=e.parentNode}return null}function ro(e){if(e=e[en]||e[ao]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function nl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(W(33))}function Pr(e){var t=e[Cv];return t||(t=e[Cv]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Qe(e){e[Bl]=!0}function My(e){e[wu]=void 0}var by=new Set,Ty={};function Wa(e,t){Yr(e,t),Yr(e+"Capture",t)}function Yr(e,t){for(Ty[e]=t,e=0;e<t.length;e++)by.add(t[e])}var j1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rv={},Dv={};function $1(e){return hp.call(Dv,e)?!0:hp.call(Rv,e)?!1:j1.test(e)?Dv[e]=!0:(Rv[e]=!0,!1)}var ne=!1;function Nv(){var e=ne;return ne=!1,e}function su(e,t,n){if($1(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Vc(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function es(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function Pn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ey(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function tT(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fp(e){if(!e._valueTracker){var t=Ey(e)?"checked":"value";e._valueTracker=tT(e,t,""+e[t])}}function Ay(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Ey(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var eT=/[\n"\\]/g;function ri(e){return e.replace(eT,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function dp(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Pn(t)):e.value!==""+Pn(t)&&(e.value=""+Pn(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Rd(e,Pn(e.value)):Rd(e,Pn(t)):n!=null?Rd(e,Pn(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Pn(o):e.removeAttribute("name")}function wy(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){fp(e);return}n=n!=null?""+Pn(n):"",t=t!=null?""+Pn(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),fp(e)}function Rd(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function zr(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+Pn(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Cy(e,t,n){if(t!=null&&(t=""+Pn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Pn(n):""}function Ry(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(W(92));if(el(i)){if(1<i.length)throw Error(W(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=Pn(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),fp(e)}function Zr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var nT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Uv(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||nT.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Dy(e,t,n){if(t!=null&&typeof t!="object")throw Error(W(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",ne=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(Uv(e,s,i),ne=!0)}else for(var a in t)t.hasOwnProperty(a)&&Uv(e,a,t[a])}function vm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var iT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),sT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function au(e){return sT.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Fi(){}var pp=null;function _m(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wr=null,Br=null;function Lv(e){var t=ro(e);if(t&&(e=t.stateNode)){var n=e[Dn]||null;t:switch(e=t.stateNode,t.type){case"input":if(dp(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ri(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Dn]||null;if(!s)throw Error(W(90));dp(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Ay(i)}break t;case"textarea":Cy(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&zr(e,!!n.multiple,t,!1)}}}var Dd=!1;function Ny(e,t,n){if(Dd)return e(t,n);Dd=!0;try{var i=e(t);return i}finally{if(Dd=!1,(wr!==null||Br!==null)&&(dh(),wr&&(t=wr,e=Br,Br=wr=null,Lv(t),e)))for(t=0;t<e.length;t++)Lv(e[t])}}function yl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Dn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(W(231,t,typeof n));return n}var os=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mp=!1;if(os)try{_r={},Object.defineProperty(_r,"passive",{get:function(){mp=!0}}),window.addEventListener("test",_r,_r),window.removeEventListener("test",_r,_r)}catch{mp=!1}var _r,Fs=null,ym=null,ru=null;function Uy(){if(ru)return ru;var e,t=ym,n=t.length,i,s="value"in Fs?Fs.value:Fs.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return ru=s.slice(e,1<i?1-i:void 0)}function ou(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gc(){return!0}function Ov(){return!1}function Sn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Gc:Ov,this.isPropagationStopped=Ov,this}return ve(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Gc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Gc)},persist:function(){},isPersistent:Gc}),t}var aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},th=Sn(aa),Fl=ve({},aa,{view:0,detail:0}),aT=Sn(Fl),Nd,Ud,Jo,eh=ve({},Fl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jo&&(Jo&&e.type==="mousemove"?(Nd=e.screenX-Jo.screenX,Ud=e.screenY-Jo.screenY):Ud=Nd=0,Jo=e),Nd)},movementY:function(e){return"movementY"in e?e.movementY:Ud}}),Iv=Sn(eh),rT=ve({},eh,{dataTransfer:0}),oT=Sn(rT),lT=ve({},Fl,{relatedTarget:0}),Ld=Sn(lT),cT=ve({},aa,{animationName:0,elapsedTime:0,pseudoElement:0}),uT=Sn(cT),hT=ve({},aa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),fT=Sn(hT),dT=ve({},aa,{data:0}),Pv=Sn(dT),pT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vT(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=gT[e])?!!t[e]:!1}function xm(){return vT}var _T=ve({},Fl,{key:function(e){if(e.key){var t=pT[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ou(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?mT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xm,charCode:function(e){return e.type==="keypress"?ou(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ou(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),yT=Sn(_T),xT=ve({},eh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zv=Sn(xT),ST=ve({},aa,{submitter:0}),MT=Sn(ST),bT=ve({},Fl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xm}),TT=Sn(bT),ET=ve({},aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),AT=Sn(ET),wT=ve({},eh,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),CT=Sn(wT),RT=ve({},aa,{newState:0,oldState:0,source:0}),DT=Sn(RT),NT=[9,13,27,32],Sm=os&&"CompositionEvent"in window,al=null;os&&"documentMode"in document&&(al=document.documentMode);var UT=os&&"TextEvent"in window&&!al,Ly=os&&(!Sm||al&&8<al&&11>=al),Bv=" ",Fv=!1;function Oy(e,t){switch(e){case"keyup":return NT.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Iy(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Cr=!1;function LT(e,t){switch(e){case"compositionend":return Iy(t);case"keypress":return t.which!==32?null:(Fv=!0,Bv);case"textInput":return e=t.data,e===Bv&&Fv?null:e;default:return null}}function OT(e,t){if(Cr)return e==="compositionend"||!Sm&&Oy(e,t)?(e=Uy(),ru=ym=Fs=null,Cr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ly&&t.locale!=="ko"?null:t.data;default:return null}}var IT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hv(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!IT[e.type]:t==="textarea"}function Py(e,t,n,i){wr?Br?Br.push(i):Br=[i]:wr=i,t=Ju(t,"onChange"),0<t.length&&(n=new th("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var rl=null,xl=null;function PT(e){NS(e,0)}function nh(e){var t=nl(e);if(Ay(t))return e}function Vv(e,t){if(e==="change")return t}var zy=!1;os&&(os?(Xc="oninput"in document,Xc||(Od=document.createElement("div"),Od.setAttribute("oninput","return;"),Xc=typeof Od.oninput=="function"),kc=Xc):kc=!1,zy=kc&&(!document.documentMode||9<document.documentMode));var kc,Xc,Od;function Gv(){rl&&(rl.detachEvent("onpropertychange",By),xl=rl=null)}function By(e){if(e.propertyName==="value"&&nh(xl)){var t=[];Py(t,xl,e,_m(e)),Ny(PT,t)}}function zT(e,t,n){e==="focusin"?(Gv(),rl=t,xl=n,rl.attachEvent("onpropertychange",By)):e==="focusout"&&Gv()}function BT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return nh(xl)}function FT(e,t){if(e==="click")return nh(t)}function HT(e,t){if(e==="input"||e==="change")return nh(t)}function VT(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xn=typeof Object.is=="function"?Object.is:VT;function Sl(e,t){if(Xn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!hp.call(t,s)||!Xn(e[s],t[s]))return!1}return!0}function gp(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function kv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Xv(e,t){var n=kv(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=kv(n)}}function Fy(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Fy(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Hy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=gp(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=gp(e.document)}return t}function Mm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var GT=os&&"documentMode"in document&&11>=document.documentMode,Rr=null,vp=null,ol=null,_p=!1;function qv(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;_p||Rr==null||Rr!==gp(i)||(i=Rr,"selectionStart"in i&&Mm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ol&&Sl(ol,i)||(ol=i,i=Ju(vp,"onSelect"),0<i.length&&(t=new th("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Rr)))}function Ea(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Dr={animationend:Ea("Animation","AnimationEnd"),animationiteration:Ea("Animation","AnimationIteration"),animationstart:Ea("Animation","AnimationStart"),transitionrun:Ea("Transition","TransitionRun"),transitionstart:Ea("Transition","TransitionStart"),transitioncancel:Ea("Transition","TransitionCancel"),transitionend:Ea("Transition","TransitionEnd")},Id={},Vy={};os&&(Vy=document.createElement("div").style,"AnimationEvent"in window||(delete Dr.animationend.animation,delete Dr.animationiteration.animation,delete Dr.animationstart.animation),"TransitionEvent"in window||delete Dr.transitionend.transition);function Ya(e){if(Id[e])return Id[e];if(!Dr[e])return e;var t=Dr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Vy)return Id[e]=t[n];return e}var Gy=Ya("animationend"),ky=Ya("animationiteration"),Xy=Ya("animationstart"),kT=Ya("transitionrun"),XT=Ya("transitionstart"),qT=Ya("transitioncancel"),qy=Ya("transitionend"),Wy=new Map,yp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");yp.push("scrollEnd");function Si(e,t){Wy.set(e,t),Wa(t,[e])}var WT=0;function ls(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=xi.identifierPrefix;var n=WT++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Wv(e){if(e==null||typeof e=="string")return e;var t=null,n=qr;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function ps(e,t){return e=Wv(e),t=Wv(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Cu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ii=[],Nr=0,bm=0;function ih(){for(var e=Nr,t=bm=Nr=0;t<e;){var n=ii[t];ii[t++]=null;var i=ii[t];ii[t++]=null;var s=ii[t];ii[t++]=null;var a=ii[t];if(ii[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Yy(n,s,a)}}function sh(e,t,n,i){ii[Nr++]=e,ii[Nr++]=t,ii[Nr++]=n,ii[Nr++]=i,bm|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Tm(e,t,n,i){return sh(e,t,n,i),Ru(e)}function Za(e,t){return sh(e,null,null,t),Ru(e)}function Yy(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-Gn(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function Ru(e){if(50<vl)throw vl=0,vu=null,Error(W(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ur={};function YT(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wn(e,t,n,i){return new YT(e,t,n,i)}function Em(e){return e=e.prototype,!(!e||!e.isReactComponent)}function as(e,t){var n=e.alternate;return n===null?(n=wn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Zy(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function lu(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")Em(i)&&(r=1);else if(typeof i=="string")r=yA(e,n,Gi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case rp:return e=wn(31,n,t,s),e.elementType=rp,e.lanes=a,e;case Er:return La(n.children,s,a,t);case hy:r=8,s|=24;break;case ip:return e=wn(12,n,t,s|2),e.elementType=ip,e.lanes=a,e;case sp:return e=wn(13,n,t,s),e.elementType=sp,e.lanes=a,e;case ap:return e=wn(19,n,t,s),e.elementType=ap,e.lanes=a,e;case O1:case op:return e=s|32,e=wn(30,n,t,e),e.elementType=op,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Bi:r=10;break t;case fy:r=9;break t;case fm:r=11;break t;case dm:r=14;break t;case Is:r=16,i=null;break t}r=29,n=Error(W(130,e===null?"null":typeof e,"")),i=null}return t=wn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function La(e,t,n,i){return e=wn(7,e,i,t),e.lanes=n,e}function Pd(e,t,n){return e=wn(6,e,null,t),e.lanes=n,e}function Jy(e){var t=wn(18,null,null,0);return t.stateNode=e,t}function zd(e,t,n){return t=wn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yv=new WeakMap;function oi(e,t){if(typeof e=="object"&&e!==null){var n=Yv.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ev(t)},Yv.set(e,t),t)}return{value:e,source:t,stack:Ev(t)}}var Lr=[],Or=0,Du=null,Ml=0,si=[],ai=0,ta=null,Hi=1,Vi="";function is(e,t){Lr[Or++]=Ml,Lr[Or++]=Du,Du=e,Ml=t}function Ky(e,t,n){si[ai++]=Hi,si[ai++]=Vi,si[ai++]=ta,ta=e;var i=Hi;e=Vi;var s=32-Gn(i)-1;i&=~(1<<s),n+=1;var a=32-Gn(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Hi=1<<32-Gn(t)+s|n<<s|i,Vi=a+e}else Hi=1<<a|n<<s|i,Vi=e}function ah(e){e.return!==null&&(is(e,1),Ky(e,1,0))}function Am(e){for(;e===Du;)Du=Lr[--Or],Lr[Or]=null,Ml=Lr[--Or],Lr[Or]=null;for(;e===ta;)ta=si[--ai],si[ai]=null,Vi=si[--ai],si[ai]=null,Hi=si[--ai],si[ai]=null}function Qy(e,t){si[ai++]=Hi,si[ai++]=Vi,si[ai++]=ta,Hi=t.id,Vi=t.overflow,ta=e}var je=null,Se=null,Xt=!1,qs=null,li=!1,xp=Error(W(519));function ea(e){var t=Error(W(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw bl(oi(t,e)),xp}function Zv(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[en]=e,t[Dn]=i,n){case"dialog":qt("cancel",t),qt("close",t);break;case"iframe":case"object":case"embed":qt("load",t);break;case"video":case"audio":for(n=0;n<wl.length;n++)qt(wl[n],t);break;case"source":qt("error",t);break;case"img":case"image":case"link":qt("error",t),qt("load",t);break;case"details":qt("toggle",t);break;case"input":qt("invalid",t),wy(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":qt("invalid",t);break;case"textarea":qt("invalid",t),Ry(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||LS(t.textContent,n)?(i.popover!=null&&(qt("beforetoggle",t),qt("toggle",t)),i.onScroll!=null&&qt("scroll",t),i.onScrollEnd!=null&&qt("scrollend",t),i.onClick!=null&&(t.onclick=Fi),t=!0):t=!1,t||ea(e,!0)}function Nu(e){for(je=e.return;je;)switch(je.tag){case 5:case 31:case 13:li=!1;return;case 27:case 3:li=!0;return;default:je=je.return}}function yr(e){if(e!==je)return!1;if(!Xt)return Nu(e),Xt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||sm(e.type,e.memoizedProps)),n=!n),n&&Se&&ea(e),Nu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(W(317));Se=X_(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(W(317));Se=X_(e)}else t===27?(t=Se,ra(e.type)?(e=lm,lm=null,Se=e):Se=t):Se=je?ci(e.stateNode.nextSibling):null;return!0}function za(){Se=je=null,Xt=!1}function Bd(){var e=qs;return e!==null&&(En===null?En=e:En.push.apply(En,e),qs=null),e}function bl(e){qs===null?qs=[e]:qs.push(e)}var Sp=qi(null),Ja=null,ss=null;function Hs(e,t,n){Me(Sp,t._currentValue),t._currentValue=n}function rs(e){e._currentValue=Sp.current,sn(Sp)}function cu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Mp(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),cu(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(W(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),cu(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),cu(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Ba(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(W(387));if(r=r.memoizedProps,r!==null){var o=s.type;Xn(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===bu.current){if(r=s.alternate,r===null)throw Error(W(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(no):e=[no])}s=s.return}return e!==null&&Mp(t,e,n,i),t.flags|=262144,e!==null}function Uu(e){for(e=e.firstContext;e!==null;){if(!Xn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Fa(e){Ja=e,ss=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function nn(e){return jy(Ja,e)}function qc(e,t){return Ja===null&&Fa(e),jy(e,t)}function jy(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ss===null){if(e===null)throw Error(W(308));ss=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ss=ss.next=t;return n}var ZT=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},JT=qe.unstable_scheduleCallback,KT=qe.unstable_NormalPriority,He={$$typeof:Bi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wm(){return{controller:new ZT,data:new Map,refCount:0}}function Hl(e){e.refCount--,e.refCount===0&&JT(KT,function(){e.controller.abort()})}function Jv(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var il=null;function QT(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ll=null,bp=0,Ha=0,Fr=null;function jT(e,t){if(ll===null){var n=ll=[];bp=0,Ha=eg(),Fr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return bp++,t.then(Kv,Kv),t}function Kv(){if(--bp===0&&(il=null,ll!==null)){Fr!==null&&(Fr.status="fulfilled");var e=ll;ll=null,Ha=0,Fr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function $T(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var Qv=Lt.S;Lt.S=function(e,t){if(gS=Hn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&jT(e,t),il!==null)for(var n=$r;n!==null;)Jv(n,il),n=n.next;if(n=e.types,n!==null){for(var i=$r;i!==null;)Jv(i,n),i=i.next;if(Ha!==0){i=il,i===null&&(i=il=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}Qv!==null&&Qv(e,t)};var Oa=qi(null);function Cm(){var e=Oa.current;return e!==null?e:ge.pooledCache}function uu(e,t){t===null?Me(Oa,Oa.current):Me(Oa,t.pool)}function $y(){var e=Cm();return e===null?null:{parent:He._currentValue,pool:e}}var oo=Error(W(460)),Rm=Error(W(474)),rh=Error(W(542)),Lu={then:function(){}};function jv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function tx(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Fi,Fi),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,t_(e),e===void 0&&!("reason"in t)?Error(W(600)):e;default:if(typeof t.status=="string")t.then(Fi,Fi);else{if(e=ge,e!==null&&100<e.shellSuspendCounter)throw Error(W(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,t_(e),e}throw Ia=t,oo}}function Ca(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ia=n,oo):n}}var Ia=null;function $v(){if(Ia===null)throw Error(W(459));var e=Ia;return Ia=null,e}function t_(e){if(e===oo||e===rh)throw Error(W(483))}var Hr=null,Tl=0;function Wc(e){var t=Tl;return Tl+=1,Hr===null&&(Hr=[]),tx(Hr,e,t)}function Us(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Yc(e,t){throw t.$$typeof===L1?Error(W(525)):(e=Object.prototype.toString.call(t),Error(W(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function ex(e){function t(u,m){if(e){var _=u.deletions;_===null?(u.deletions=[m],u.flags|=16):_.push(m)}}function n(u,m){if(!e)return null;for(;m!==null;)t(u,m),m=m.sibling;return null}function i(u){for(var m=new Map;u!==null;)u.key===null?m.set(u.index,u):m.set(u.key,u),u=u.sibling;return m}function s(u,m){return u=as(u,m),u.index=0,u.sibling=null,u}function a(u,m,_){return u.index=_,e?(_=u.alternate,_!==null?(_=_.index,_<m?(u.flags|=2,m):_):(u.flags|=134217730,m)):(u.flags|=1048576,m)}function r(u){return e&&u.alternate===null&&(u.flags|=134217730),u}function o(u,m,_,y){return m===null||m.tag!==6?(m=Pd(_,u.mode,y),m.return=u,m):(m=s(m,_),m.return=u,m)}function l(u,m,_,y){var E=_.type;return E===Er?(u=h(u,m,_.props.children,y,_.key),Us(u,_),u):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Is&&Ca(E)===m.type)?(m=s(m,_.props),Us(m,_),m.return=u,m):(m=lu(_.type,_.key,_.props,null,u.mode,y),Us(m,_),m.return=u,m)}function c(u,m,_,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=zd(_,u.mode,y),m.return=u,m):(m=s(m,_.children||[]),m.return=u,m)}function h(u,m,_,y,E){return m===null||m.tag!==7?(m=La(_,u.mode,y,E),m.return=u,m):(m=s(m,_),m.return=u,m)}function d(u,m,_){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Pd(""+m,u.mode,_),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case zc:return _=lu(m.type,m.key,m.props,null,u.mode,_),Us(_,m),_.return=u,_;case tl:return m=zd(m,u.mode,_),m.return=u,m;case Is:return m=Ca(m),d(u,m,_)}if(el(m)||Zo(m))return m=La(m,u.mode,_,null),m.return=u,m;if(typeof m.then=="function")return d(u,Wc(m),_);if(m.$$typeof===Bi)return d(u,qc(u,m),_);Yc(u,m)}return null}function f(u,m,_,y){var E=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return E!==null?null:o(u,m,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case zc:return _.key===E?l(u,m,_,y):null;case tl:return _.key===E?c(u,m,_,y):null;case Is:return _=Ca(_),f(u,m,_,y)}if(el(_)||Zo(_))return E!==null?null:h(u,m,_,y,null);if(typeof _.then=="function")return f(u,m,Wc(_),y);if(_.$$typeof===Bi)return f(u,m,qc(u,_),y);Yc(u,_)}return null}function p(u,m,_,y,E){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return u=u.get(_)||null,o(m,u,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case zc:return u=u.get(y.key===null?_:y.key)||null,l(m,u,y,E);case tl:return u=u.get(y.key===null?_:y.key)||null,c(m,u,y,E);case Is:return y=Ca(y),p(u,m,_,y,E)}if(el(y)||Zo(y))return u=u.get(_)||null,h(m,u,y,E,null);if(typeof y.then=="function")return p(u,m,_,Wc(y),E);if(y.$$typeof===Bi)return p(u,m,_,qc(m,y),E);Yc(m,y)}return null}function v(u,m,_,y){for(var E=null,A=null,w=m,D=m=0,b=null;w!==null&&D<_.length;D++){w.index>D?(b=w,w=null):b=w.sibling;var S=f(u,w,_[D],y);if(S===null){w===null&&(w=b);break}e&&w&&S.alternate===null&&t(u,w),m=a(S,m,D),A===null?E=S:A.sibling=S,A=S,w=b}if(D===_.length)return n(u,w),Xt&&is(u,D),E;if(w===null){for(;D<_.length;D++)w=d(u,_[D],y),w!==null&&(m=a(w,m,D),A===null?E=w:A.sibling=w,A=w);return Xt&&is(u,D),E}for(w=i(w);D<_.length;D++)b=p(w,u,D,_[D],y),b!==null&&(e&&(S=b.alternate,S!==null&&w.delete(S.key===null?D:S.key)),m=a(b,m,D),A===null?E=b:A.sibling=b,A=b);return e&&w.forEach(function(U){return t(u,U)}),Xt&&is(u,D),E}function x(u,m,_,y){if(_==null)throw Error(W(151));for(var E=null,A=null,w=m,D=m=0,b=null,S=_.next();w!==null&&!S.done;D++,S=_.next()){w.index>D?(b=w,w=null):b=w.sibling;var U=f(u,w,S.value,y);if(U===null){w===null&&(w=b);break}e&&w&&U.alternate===null&&t(u,w),m=a(U,m,D),A===null?E=U:A.sibling=U,A=U,w=b}if(S.done)return n(u,w),Xt&&is(u,D),E;if(w===null){for(;!S.done;D++,S=_.next())S=d(u,S.value,y),S!==null&&(m=a(S,m,D),A===null?E=S:A.sibling=S,A=S);return Xt&&is(u,D),E}for(w=i(w);!S.done;D++,S=_.next())S=p(w,u,D,S.value,y),S!==null&&(e&&(b=S.alternate,b!==null&&w.delete(b.key===null?D:b.key)),m=a(S,m,D),A===null?E=S:A.sibling=S,A=S);return e&&w.forEach(function(O){return t(u,O)}),Xt&&is(u,D),E}function g(u,m,_,y){if(typeof _=="object"&&_!==null&&_.type===Er&&_.key===null&&_.props.ref===void 0&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case zc:t:{for(var E=_.key;m!==null;){if(m.key===E){if(E=_.type,E===Er){if(m.tag===7){n(u,m.sibling),y=s(m,_.props.children),Us(y,_),y.return=u,u=y;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Is&&Ca(E)===m.type){n(u,m.sibling),y=s(m,_.props),Us(y,_),y.return=u,u=y;break t}n(u,m);break}else t(u,m);m=m.sibling}_.type===Er?(y=La(_.props.children,u.mode,y,_.key),Us(y,_),y.return=u,u=y):(y=lu(_.type,_.key,_.props,null,u.mode,y),Us(y,_),y.return=u,u=y)}return r(u);case tl:t:{for(E=_.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(u,m.sibling),y=s(m,_.children||[]),y.return=u,u=y;break t}else{n(u,m);break}else t(u,m);m=m.sibling}y=zd(_,u.mode,y),y.return=u,u=y}return r(u);case Is:return _=Ca(_),g(u,m,_,y)}if(el(_))return v(u,m,_,y);if(Zo(_)){if(E=Zo(_),typeof E!="function")throw Error(W(150));return _=E.call(_),x(u,m,_,y)}if(typeof _.then=="function")return g(u,m,Wc(_),y);if(_.$$typeof===Bi)return g(u,m,qc(u,_),y);Yc(u,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,m!==null&&m.tag===6?(n(u,m.sibling),y=s(m,_),y.return=u,u=y):(n(u,m),y=Pd(_,u.mode,y),y.return=u,u=y),r(u)):n(u,m)}return function(u,m,_,y){try{Tl=0;var E=g(u,m,_,y);return Hr=null,E}catch(w){if(w===oo||w===rh)throw w;var A=wn(29,w,null,u.mode);return A.lanes=y,A.return=u,A}finally{}}}var Va=ex(!0),nx=ex(!1),Ps=!1;function Dm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ws(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ys(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ie&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Ru(e),Yy(e,null,n),t}return sh(e,i,t,n),Ru(e)}function cl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,yy(e,n)}}function Fd(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ep=!1;function ul(){if(Ep){var e=Fr;if(e!==null)throw e}}function hl(e,t,n,i){Ep=!1;var s=e.updateQueue;Ps=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,h=c=l=null,o=a;do{var f=o.lane&-536870913,p=f!==o.lane;if(p?(Jt&f)===f:(i&f)===f){f!==0&&f===Ha&&(Ep=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,x=o;f=t;var g=n;switch(x.tag){case 1:if(v=x.payload,typeof v=="function"){d=v.call(g,d,f);break t}d=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,f=typeof v=="function"?v.call(g,d,f):v,f==null)break t;d=ve({},d,f);break t;case 2:Ps=!0}}f=o.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[f]:p.push(f))}else p={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=p,l=d):h=h.next=p,r|=f;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);h===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,a===null&&(s.shared.lanes=0),sa|=r,e.lanes=r,e.memoizedState=d}}function ix(e,t){if(typeof e!="function")throw Error(W(191,e));e.call(t)}function sx(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ix(n[e],t)}var na=qi(null),Ou=qi(0);function e_(e,t){e=fs,Me(Ou,e),Me(na,t),fs=e|t.baseLanes}function Ap(){Me(Ou,fs),Me(na,na.current)}function Nm(){fs=Ou.current,sn(na),sn(Ou)}var on=qi(null),un=null;function Zs(e){var t=e.alternate;Me(an,an.current&1),Me(on,e),un===null&&(t===null||na.current!==null||t.memoizedState!==null)&&(un=e)}function wp(e){Me(an,an.current),Me(on,e),un===null&&(un=e)}function ax(e){e.tag===22?(Me(an,an.current),Me(on,e),un===null&&(un=e)):Js()}function Js(){Me(an,an.current),Me(on,on.current)}function zn(e){sn(on),un===e&&(un=null),sn(an)}var an=qi(0);function El(e,t){Me(on,on.current),Me(an,t)}function Um(e){sn(an),sn(on),un===e&&(un=null)}function Iu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||ag(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var cs=0,Bt=null,de=null,Fe=null,Pu=!1,Vr=!1,Ga=!1,zu=0,Al=0,Gr=null,tE=0;function Le(){throw Error(W(321))}function Lm(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xn(e[n],t[n]))return!1;return!0}function Om(e,t,n,i,s,a){return cs=a,Bt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Lt.H=e===null||e.memoizedState===null?Px:zx,Ga=!1,a=n(i,s),Ga=!1,Vr&&(a=ox(t,n,i,s)),rx(e),a}function rx(e){Lt.H=Bu;var t=de!==null&&de.next!==null;if(cs=0,Fe=de=Bt=null,Pu=!1,Al=0,Gr=null,t)throw Error(W(300));e===null||Ve||(e=e.dependencies,e!==null&&Uu(e)&&(Ve=!0))}function ox(e,t,n,i){Bt=e;var s=0;do{if(Vr&&(Gr=null),Al=0,Vr=!1,25<=s)throw Error(W(301));if(s+=1,Fe=de=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Lt.H=lE,a=t(n,i)}while(Vr);return a}function eE(){var e=Lt.H,t=e.useState()[0];return t=typeof t.then=="function"?Vl(t):t,e=e.useState()[0],(de!==null?de.memoizedState:null)!==e&&(Bt.flags|=1024),t}function Im(){var e=zu!==0;return zu=0,e}function Pm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function zm(e){if(Pu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Pu=!1}cs=0,Fe=de=Bt=null,Vr=!1,Al=zu=0,Gr=null}function xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fe===null?Bt.memoizedState=Fe=e:Fe=Fe.next=e,Fe}function ze(){if(de===null){var e=Bt.alternate;e=e!==null?e.memoizedState:null}else e=de.next;var t=Fe===null?Bt.memoizedState:Fe.next;if(t!==null)Fe=t,de=e;else{if(e===null)throw Bt.alternate===null?Error(W(467)):Error(W(310));de=e,e={memoizedState:de.memoizedState,baseState:de.baseState,baseQueue:de.baseQueue,queue:de.queue,next:null},Fe===null?Bt.memoizedState=Fe=e:Fe=Fe.next=e}return Fe}function oh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vl(e){var t=Al;return Al+=1,Gr===null&&(Gr=[]),e=tx(Gr,e,t),t=Bt,(Fe===null?t.memoizedState:Fe.next)===null&&(t=t.alternate,Lt.H=t===null||t.memoizedState===null?Px:zx),e}function lh(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Vl(e);if(e.$$typeof===P1)return;if(e.$$typeof===Bi)return nn(e)}throw Error(W(438,String(e)))}function Bm(e){var t=null,n=Bt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Bt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=oh(),Bt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=I1;return t.index++,n}function us(e,t){return typeof t=="function"?t(e):t}function hu(e){var t=ze();return Fm(t,de,e)}function Fm(e,t,n){var i=e.queue;if(i===null)throw Error(W(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,h=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(Jt&d)===d:(cs&d)===d){var f=c.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Ha&&(h=!0);else if((cs&f)===f){c=c.next,f===Ha&&(h=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,Bt.lanes|=f,sa|=f;d=c.action,Ga&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else f={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=a):l=l.next=f,Bt.lanes|=d,sa|=d;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Xn(a,e.memoizedState)&&(Ve=!0,h&&(n=Fr,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Hd(e){var t=ze(),n=t.queue;if(n===null)throw Error(W(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Xn(a,t.memoizedState)||(Ve=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function lx(e,t,n){var i=Bt,s=ze(),a=Xt;if(a){if(n===void 0)throw Error(W(407));n=n()}else n=t();var r=!Xn((de||s).memoizedState,n);if(r&&(s.memoizedState=n,Ve=!0),s=s.queue,Hm(hx.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||Fe!==null&&(Fe.memoizedState.tag&1)!==0,Jr(e?9:8,{destroy:void 0},ux.bind(null,i,s,n,t),null),e){if(i.flags|=2048,ge===null)throw Error(W(349));a||(cs&127)!==0||cx(i,t,n)}return n}function cx(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Bt.updateQueue,t===null?(t=oh(),Bt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ux(e,t,n,i){t.value=n,t.getSnapshot=i,fx(t)&&dx(e)}function hx(e,t,n){return n(function(){fx(t)&&dx(e)})}function fx(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xn(e,n)}catch{return!0}}function dx(e){var t=Za(e,2);t!==null&&Cn(t,e,2)}function Cp(e){var t=xn();if(typeof e=="function"){var n=e;if(e=n(),Ga){Bs(!0);try{n()}finally{Bs(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:e},t}function px(e,t,n,i){return e.baseState=n,Fm(e,de,typeof i=="function"?i:us)}function nE(e,t,n,i,s){if(uh(e))throw Error(W(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Lt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,mx(t,a)):(a.next=n.next,t.pending=n.next=a)}}function mx(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Lt.T,r={};r.types=a!==null?a.types:null,Lt.T=r;try{var o=n(s,i),l=Lt.S;l!==null&&l(r,o),n_(e,t,o)}catch(c){Rp(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Lt.T=a}}else try{a=n(s,i),n_(e,t,a)}catch(c){Rp(e,t,c)}}function n_(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){i_(e,t,i)},function(i){return Rp(e,t,i)}):i_(e,t,n)}function i_(e,t,n){t.status="fulfilled",t.value=n,gx(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,mx(e,n)))}function Rp(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,gx(t),t=t.next;while(t!==i)}e.action=null}function gx(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function vx(e,t){return t}function s_(e,t){if(Xt){var n=ge.formState;if(n!==null){t:{var i=Bt;if(Xt){if(Se){e:{for(var s=Se,a=li;s.nodeType!==8;){if(!a){s=null;break e}if(s=ci(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Se=ci(s.nextSibling),i=s.data==="F!";break t}}ea(i)}i=!1}i&&(t=n[0])}}return n=xn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vx,lastRenderedState:t},n.queue=i,n=Lx.bind(null,Bt,i),i.dispatch=n,i=Cp(!1),a=Xm.bind(null,Bt,!1,i.queue),i=xn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=nE.bind(null,Bt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function a_(e){var t=ze();return _x(t,de,e)}function _x(e,t,n){if(t=Fm(e,t,vx)[0],e=hu(us)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Vl(t)}catch(r){throw r===oo?rh:r}else i=t;t=ze();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Bt.flags|=2048,Jr(9,{destroy:void 0},iE.bind(null,s,n),null)),[i,a,e]}function iE(e,t){e.action=t}function r_(e){var t=ze(),n=de;if(n!==null)return _x(t,n,e);ze(),t=t.memoizedState,n=ze();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Jr(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Bt.updateQueue,t===null&&(t=oh(),Bt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function yx(){return ze().memoizedState}function fu(e,t,n,i){var s=xn();Bt.flags|=e,s.memoizedState=Jr(1|t,{destroy:void 0},n,i===void 0?null:i)}function ch(e,t,n,i){var s=ze();i=i===void 0?null:i;var a=s.memoizedState.inst;de!==null&&i!==null&&Lm(i,de.memoizedState.deps)?s.memoizedState=Jr(t,a,n,i):(Bt.flags|=e,s.memoizedState=Jr(1|t,a,n,i))}function o_(e,t){fu(8390656,8,e,t)}function Hm(e,t){ch(2048,8,e,t)}function sE(e){Bt.flags|=4;var t=Bt.updateQueue;if(t===null)t=oh(),Bt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function xx(e){var t=ze().memoizedState;return sE({ref:t,nextImpl:e}),function(){if((ie&2)!==0)throw Error(W(440));return t.impl.apply(void 0,arguments)}}function Sx(e,t){return ch(4,2,e,t)}function Mx(e,t){return ch(4,4,e,t)}function bx(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Tx(e,t,n){n=n!=null?n.concat([e]):null,ch(4,4,bx.bind(null,t,e),n)}function Vm(){}function Ex(e,t){var n=ze();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Lm(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function Ax(e,t){var n=ze();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Lm(t,i[1]))return i[0];if(i=e(),Ga){Bs(!0);try{e()}finally{Bs(!1)}}return n.memoizedState=[i,t],i}function Gm(e,t,n){return n===void 0||(cs&1073741824)!==0&&(Jt&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=_S(),Bt.lanes|=e,sa|=e,n)}function wx(e,t,n,i){return Xn(n,t)?n:na.current!==null?(e=Gm(e,n,i),Xn(e,t)||(Ve=!0),e):(cs&106)===0||(cs&1073741824)!==0&&(Jt&261930)===0?(Ve=!0,e.memoizedState=n):(e=_S(),Bt.lanes|=e,sa|=e,t)}function Cx(e,t,n,i,s){var a=se.p;se.p=a!==0&&8>a?a:8;var r=Lt.T,o={};o.types=r!==null?r.types:null,Lt.T=o,Xm(e,!1,t,n);try{var l=s(),c=Lt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=$T(l,i);fl(e,t,h,kn(e))}else fl(e,t,i,kn(e))}catch(d){fl(e,t,{then:function(){},status:"rejected",reason:d},kn())}finally{se.p=a,r!==null&&o.types!==null&&(r.types=o.types),Lt.T=r}}function aE(){}function Dp(e,t,n,i){if(e.tag!==5)throw Error(W(476));var s=Rx(e).queue;Cx(e,s,t,Ua,n===null?aE:function(){return Dx(e),n(i)})}function Rx(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ua,baseState:Ua,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:Ua},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Dx(e){var t=Rx(e);t.next===null&&(t=e.alternate.memoizedState),fl(e,t.next.queue,{},kn())}function km(){return nn(no)}function Nx(){return ze().memoizedState}function Ux(){return ze().memoizedState}function rE(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kn();e=Ws(n);var i=Ys(t,e,n);i!==null&&(Cn(i,t,n),cl(i,t,n)),t={cache:wm()},e.payload=t;return}t=t.return}}function oE(e,t,n){var i=kn();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},uh(e)?Ox(t,n):(n=Tm(e,t,n,i),n!==null&&(Cn(n,e,i),Ix(n,t,i)))}function Lx(e,t,n){var i=kn();fl(e,t,n,i)}function fl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(uh(e))Ox(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Xn(o,r))return sh(e,t,s,0),ge===null&&ih(),!1}catch{}finally{}if(n=Tm(e,t,s,i),n!==null)return Cn(n,e,i),Ix(n,t,i),!0}return!1}function Xm(e,t,n,i){if(i={lane:2,revertLane:eg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},uh(e)){if(t)throw Error(W(479))}else t=Tm(e,n,i,2),t!==null&&Cn(t,e,2)}function uh(e){var t=e.alternate;return e===Bt||t!==null&&t===Bt}function Ox(e,t){Vr=Pu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ix(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,yy(e,n)}}var Bu={readContext:nn,use:lh,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useLayoutEffect:Le,useInsertionEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useSyncExternalStore:Le,useId:Le,useHostTransitionStatus:Le,useFormState:Le,useActionState:Le,useOptimistic:Le,useMemoCache:Le,useCacheRefresh:Le,useEffectEvent:Le},Px={readContext:nn,use:lh,useCallback:function(e,t){return xn().memoizedState=[e,t===void 0?null:t],e},useContext:nn,useEffect:o_,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,fu(4194308,4,bx.bind(null,t,e),n)},useLayoutEffect:function(e,t){return fu(4194308,4,e,t)},useInsertionEffect:function(e,t){fu(4,2,e,t)},useMemo:function(e,t){var n=xn();t=t===void 0?null:t;var i=e();if(Ga){Bs(!0);try{e()}finally{Bs(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=xn();if(n!==void 0){var s=n(t);if(Ga){Bs(!0);try{n(t)}finally{Bs(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=oE.bind(null,Bt,e),[i.memoizedState,e]},useRef:function(e){var t=xn();return e={current:e},t.memoizedState=e},useState:function(e){e=Cp(e);var t=e.queue,n=Lx.bind(null,Bt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Vm,useDeferredValue:function(e,t){var n=xn();return Gm(n,e,t)},useTransition:function(){var e=Cp(!1);return e=Cx.bind(null,Bt,e.queue,!0,!1),xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Bt,s=xn();if(Xt){if(n===void 0)throw Error(W(407));n=n()}else{if(n=t(),ge===null)throw Error(W(349));(Jt&127)!==0||cx(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,o_(hx.bind(null,i,a,e),[e]),i.flags|=2048,Jr(9,{destroy:void 0},ux.bind(null,i,a,n,t),null),n},useId:function(){var e=xn(),t=ge.identifierPrefix;if(Xt){var n=Vi,i=Hi;n=(i&~(1<<32-Gn(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=zu++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=tE++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:km,useFormState:s_,useActionState:s_,useOptimistic:function(e){var t=xn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Xm.bind(null,Bt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Bm,useCacheRefresh:function(){return xn().memoizedState=rE.bind(null,Bt)},useEffectEvent:function(e){var t=xn(),n={impl:e};return t.memoizedState=n,function(){if((ie&2)!==0)throw Error(W(440));return n.impl.apply(void 0,arguments)}}},zx={readContext:nn,use:lh,useCallback:Ex,useContext:nn,useEffect:Hm,useImperativeHandle:Tx,useInsertionEffect:Sx,useLayoutEffect:Mx,useMemo:Ax,useReducer:hu,useRef:yx,useState:function(){return hu(us)},useDebugValue:Vm,useDeferredValue:function(e,t){var n=ze();return wx(n,de.memoizedState,e,t)},useTransition:function(){var e=hu(us)[0],t=ze().memoizedState;return[typeof e=="boolean"?e:Vl(e),t]},useSyncExternalStore:lx,useId:Nx,useHostTransitionStatus:km,useFormState:a_,useActionState:a_,useOptimistic:function(e,t){var n=ze();return px(n,de,e,t)},useMemoCache:Bm,useCacheRefresh:Ux,useEffectEvent:xx},lE={readContext:nn,use:lh,useCallback:Ex,useContext:nn,useEffect:Hm,useImperativeHandle:Tx,useInsertionEffect:Sx,useLayoutEffect:Mx,useMemo:Ax,useReducer:Hd,useRef:yx,useState:function(){return Hd(us)},useDebugValue:Vm,useDeferredValue:function(e,t){var n=ze();return de===null?Gm(n,e,t):wx(n,de.memoizedState,e,t)},useTransition:function(){var e=Hd(us)[0],t=ze().memoizedState;return[typeof e=="boolean"?e:Vl(e),t]},useSyncExternalStore:lx,useId:Nx,useHostTransitionStatus:km,useFormState:r_,useActionState:r_,useOptimistic:function(e,t){var n=ze();return de!==null?px(n,de,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Bm,useCacheRefresh:Ux,useEffectEvent:xx};function Vd(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:ve({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Np={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=kn(),s=Ws(i);s.payload=t,n!=null&&(s.callback=n),t=Ys(e,s,i),t!==null&&(Cn(t,e,i),cl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=kn(),s=Ws(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Ys(e,s,i),t!==null&&(Cn(t,e,i),cl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kn(),i=Ws(n);i.tag=2,t!=null&&(i.callback=t),t=Ys(e,i,n),t!==null&&(Cn(t,e,n),cl(t,e,n))}};function l_(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!Sl(n,i)||!Sl(s,a):!0}function c_(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Np.enqueueReplaceState(t,t.state,null)}function ka(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=ve({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function Bx(e){Cu(e)}function Fx(e){console.error(e)}function Hx(e){Cu(e)}function Fu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function u_(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Up(e,t,n){return n=Ws(n),n.tag=3,n.payload={element:null},n.callback=function(){Fu(e,t)},n}function Vx(e){return e=Ws(e),e.tag=3,e}function Gx(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){u_(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){u_(t,n,i),typeof s!="function"&&(Ks===null?Ks=new Set([this]):Ks.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function cE(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Ba(t,n,s,!0),n=on.current,n!==null){switch(n.tag){case 31:case 13:case 19:return un===null?Yu():n.alternate===null&&Oe===0&&(Oe=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Lu?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Zd(e,i,s)),!1;case 22:return n.flags|=65536,i===Lu?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Zd(e,i,s)),!1}throw Error(W(435,n.tag))}return Zd(e,i,s),Yu(),!1}if(Xt)return t=on.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==xp&&(e=Error(W(422),{cause:i}),bl(oi(e,n)))):(i!==xp&&(t=Error(W(423),{cause:i}),bl(oi(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=oi(i,n),s=Up(e.stateNode,i,s),Fd(e,s),Oe!==4&&(Oe=2)),!1;var a=Error(W(520),{cause:i});if(a=oi(a,n),gl===null?gl=[a]:gl.push(a),Oe!==4&&(Oe=2),t===null)return!0;i=oi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Up(n.stateNode,i,e),Fd(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ks===null||!Ks.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=Vx(s),Gx(s,e,n,i),Fd(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var qm=Error(W(461)),Ve=!1;function ke(e,t,n,i){t.child=e===null?nx(t,null,n,i):Va(t,e.child,n,i)}function h_(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Fa(t),i=Om(e,t,n,r,a,s),o=Im(),e!==null&&!Ve?(Pm(e,t,s),hs(e,t,s)):(Xt&&o&&ah(t),t.flags|=1,ke(e,t,i,s),t.child)}function f_(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Em(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,kx(e,t,a,i,s)):(e=lu(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ym(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Sl,n(r,i)&&e.ref===t.ref)return hs(e,t,s)}return t.flags|=1,e=as(a,i),e.ref=t.ref,e.return=t,t.child=e}function kx(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(Sl(a,i)&&e.ref===t.ref)if(Ve=!1,t.pendingProps=i=a,Ym(e,s))(e.flags&131072)!==0&&(Ve=!0);else return t.lanes=e.lanes,hs(e,t,s)}return Lp(e,t,n,i,s)}function Xx(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return d_(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&uu(t,a!==null?a.cachePool:null),a!==null?e_(t,a):Ap(),ax(t);else return i=t.lanes=536870912,d_(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(uu(t,a.cachePool),e_(t,a),Js(),t.memoizedState=null):(e!==null&&uu(t,null),Ap(),Js());return ke(e,t,s,n),t.child}function dl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function d_(e,t,n,i,s){var a=Cm();return a=a===null?null:{parent:He._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&uu(t,null),Ap(),ax(t),e!==null&&Ba(e,t,i,!0),t.childLanes=s,null}function du(e,t){return t=hh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function p_(e,t,n){return Va(t,e.child,null,n),e=du(t,t.pendingProps),e.flags|=2,zn(t),t.memoizedState=null,e}function uE(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Xt){if(i.mode==="hidden")return e=du(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},dl(null,e);if(wp(t),(e=Se)?(e=XS(e,li),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ta!==null?{id:Hi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},n=Jy(e),n.return=t,t.child=n,je=t,Se=null)):e=null,e===null)throw ea(t);return t.lanes=536870912,null}return du(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(wp(t),s)if(t.flags&256)t.flags&=-257,t=p_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(W(558));else if(Ve||Ba(e,t,n,!1),s=(n&e.childLanes)!==0,Ve||s){if(na.current===null){if(i=ge,i!==null&&(r=xy(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Za(e,r),Cn(i,e,r),qm;Yu()}t=p_(e,t,n)}else e=a.treeContext,Se=ci(r.nextSibling),je=t,Xt=!0,qs=null,li=!1,e!==null&&Qy(t,e),t=du(t,i),t.flags|=134221824;return t}return e=as(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Sr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(W(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Lp(e,t,n,i,s){return Fa(t),n=Om(e,t,n,i,void 0,s),i=Im(),e!==null&&!Ve?(Pm(e,t,s),hs(e,t,s)):(Xt&&i&&ah(t),t.flags|=1,ke(e,t,n,s),t.child)}function m_(e,t,n,i,s,a){return Fa(t),t.updateQueue=null,n=ox(t,i,n,s),rx(e),i=Im(),e!==null&&!Ve?(Pm(e,t,a),hs(e,t,a)):(Xt&&i&&ah(t),t.flags|=1,ke(e,t,n,a),t.child)}function g_(e,t,n,i,s){if(Fa(t),t.stateNode===null){var a=Ur,r=n.contextType;typeof r=="object"&&r!==null&&(a=nn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Np,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Dm(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?nn(r):Ur,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Vd(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&Np.enqueueReplaceState(a,a.state,null),hl(t,i,a,s),ul(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=ka(n,o);a.props=l;var c=a.context,h=n.contextType;r=Ur,typeof h=="object"&&h!==null&&(r=nn(h));var d=n.getDerivedStateFromProps;h=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&c_(t,a,i,r),Ps=!1;var f=t.memoizedState;a.state=f,hl(t,i,a,s),ul(),c=t.memoizedState,o||f!==c||Ps?(typeof d=="function"&&(Vd(t,n,d,i),c=t.memoizedState),(l=Ps||l_(t,n,l,i,f,c,r))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,Tp(e,t),r=t.memoizedProps,h=ka(n,r),a.props=h,d=t.pendingProps,f=a.context,c=n.contextType,l=Ur,typeof c=="object"&&c!==null&&(l=nn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==d||f!==l)&&c_(t,a,i,l),Ps=!1,f=t.memoizedState,a.state=f,hl(t,i,a,s),ul();var p=t.memoizedState;r!==d||f!==p||Ps||e!==null&&e.dependencies!==null&&Uu(e.dependencies)?(typeof o=="function"&&(Vd(t,n,o,i),p=t.memoizedState),(h=Ps||l_(t,n,h,i,f,p,l)||e!==null&&e.dependencies!==null&&Uu(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=h):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Sr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=Va(t,e.child,null,s),t.child=Va(t,null,n,s)):ke(e,t,n,s),t.memoizedState=a.state,e=t.child):e=hs(e,t,s),e}function v_(e,t,n,i){return za(),t.flags|=256,ke(e,t,n,i),t.child}var Op={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ip(e){return{baseLanes:e,cachePool:$y()}}function Pp(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Fn),e}function qx(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(an.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(Xt){if(s?Zs(t):Js(),(e=Se)?(e=XS(e,li),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ta!==null?{id:Hi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},n=Jy(e),n.return=t,t.child=n,je=t,Se=null)):e=null,e===null)throw ea(t);return ag(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Js(),s=t.mode,a=hh({mode:"hidden",children:a},s),i=La(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=Ip(n),i.childLanes=Pp(e,r,n),t.memoizedState=Op,dl(null,i)):(Zs(t),Wm(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return hE(e,t,a,r,i,l,o,n)}return s?(Js(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=as(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=as(l,s):(s=La(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,dl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=Ip(n):(a=s.cachePool,a!==null?(o=He._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=$y(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Pp(e,r,n),t.memoizedState=Op,dl(e.child,i)):(Zs(t),n=e.child,e=n.sibling,n=as(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Wm(e,t){return t=hh({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function hh(e,t){return e=wn(22,e,null,t),e.lanes=0,e}function Zc(e,t,n){return Va(t,e.child,null,n),e=Wm(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function hE(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Zs(t),t.flags&=-257,Zc(e,t,o)):t.memoizedState!==null?(Js(),t.child=e.child,t.flags|=128,null):(Js(),a=s.fallback,r=t.mode,s=hh({mode:"visible",children:s.children},r),a=La(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,Va(t,e.child,null,o),s=t.child,s.memoizedState=Ip(o),s.childLanes=Pp(e,i,o),t.memoizedState=Op,dl(null,s));if(Zs(t),ag(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(W(419)),s.stack="",s.digest=i,bl({value:s,source:null,stack:null})),Zc(e,t,o)}if(Ve||Ba(e,t,o,!1),i=(o&e.childLanes)!==0,Ve||i){if(na.current!==null)return Zc(e,t,o);if(i=ge,i!==null&&(s=xy(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Za(e,s),Cn(i,e,s),qm;return om(a)||Yu(),Zc(e,t,o)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Se=ci(a.nextSibling),je=t,Xt=!0,qs=null,li=!1,e!==null&&Qy(t,e),t=Wm(t,s.children),t.flags|=134221824,t)}function __(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),cu(e.return,t,n)}function y_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Iu(n)===null&&(t=e),e=e.sibling}return t}function Jc(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Gd(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function zp(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=an.current;if(t.flags&128)return El(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,El(t,r),s==="backwards"&&e!==null?(Gd(e),ke(e,t,i,n),Gd(e)):ke(e,t,i,n),i=Xt?Ml:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&__(e,n,t);else if(e.tag===19)__(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=y_(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Gd(t)),Jc(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Iu(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Jc(t,!0,n,null,a,i);break;case"together":Jc(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=y_(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Jc(t,!1,s,n,a,i)}return t.child}function x_(e,t,n){var i=t.pendingProps;return Hs(t,t.type,i.value),ke(e,t,i.children,n),t.child}function hs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ba(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(W(153));if(t.child!==null){for(e=t.child,n=as(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=as(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ym(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Uu(e)))}function fE(e,t,n){switch(t.tag){case 3:Tu(t,t.stateNode.containerInfo),Hs(t,He,e.memoizedState.cache),za();break;case 27:case 5:up(t);break;case 4:Tu(t,t.stateNode.containerInfo);break;case 10:Hs(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,wp(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Zs(t),t.flags|=128,null;i=Ba(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?qx(e,t,n):(Zs(t),e=hs(e,t,n),e!==null?e.sibling:null)}Zs(t);break;case 19:if(t.flags&128)return zp(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(Ba(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return zp(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),El(t,an.current),i)break;return null;case 22:return t.lanes=0,Xx(e,t,n,t.pendingProps);case 24:Hs(t,He,e.memoizedState.cache)}return hs(e,t,n)}function Wx(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ve=!0;else{if(!Ym(e,n)&&(t.flags&128)===0)return Ve=!1,fE(e,t,n);Ve=(e.flags&131072)!==0}else Ve=!1,Xt&&(t.flags&1048576)!==0&&Ky(t,Ml,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Ca(t.elementType),t.type=e,typeof e=="function")Em(e)?(i=ka(e,i),t.tag=1,t=g_(null,t,e,i,n)):(t.tag=0,t=Lp(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===fm){t.tag=11,t=h_(null,t,e,i,n);break t}else if(s===dm){t.tag=14,t=f_(null,t,e,i,n);break t}else if(s===Bi){t.tag=10,t.type=e,t=x_(null,t,n);break t}}throw t=lp(e)||e,Error(W(306,t,""))}}return t;case 0:return Lp(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=ka(i,t.pendingProps),g_(e,t,i,s,n);case 3:t:{if(Tu(t,t.stateNode.containerInfo),e===null)throw Error(W(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,Tp(e,t),hl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Hs(t,He,i),i!==a.cache&&Mp(t,[He],n,!0),ul(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=v_(e,t,i,n);break t}else if(i!==s){s=oi(Error(W(424)),t),bl(s),t=v_(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Se=ci(e.firstChild),je=t,Xt=!0,qs=null,li=!0,n=nx(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(za(),i===s){t=hs(e,t,n);break t}ke(e,t,i,n)}t=t.child}return t;case 26:return Sr(e,t),e===null?(n=Y_(t.type,null,t.pendingProps,null))?t.memoizedState=n:Xt||(t.stateNode=IS(t.type,t.pendingProps,Xs.current,t)):t.memoizedState=Y_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return up(t),e===null&&Xt&&(i=t.stateNode=qS(t.type,t.pendingProps,Xs.current),je=t,li=!0,s=Se,ra(t.type)?(lm=s,Se=ci(i.firstChild)):Se=s),ke(e,t,t.pendingProps.children,n),Sr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Xt&&((s=i=Se)&&(i=sA(i,t.type,t.pendingProps,li),i!==null?(t.stateNode=i,je=t,Se=ci(i.firstChild),li=!1,s=!0):s=!1),s||ea(t)),up(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,sm(s,a)?i=null:r!==null&&sm(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=Om(e,t,eE,null,null,n),no._currentValue=s),Sr(e,t),ke(e,t,i,n),t.child;case 6:return e===null&&Xt&&((e=n=Se)&&(n=aA(n,t.pendingProps,li),n!==null?(t.stateNode=n,je=t,Se=null,e=!0):e=!1),e||ea(t)),null;case 13:return qx(e,t,n);case 4:return Tu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Va(t,null,i,n):ke(e,t,i,n),t.child;case 11:return h_(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Sr(e,t),ke(e,t,i,n),t.child;case 8:return ke(e,t,t.pendingProps.children,n),t.child;case 12:return ke(e,t,t.pendingProps.children,n),t.child;case 10:return x_(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,Fa(t),s=nn(s),i=i(s),t.flags|=1,ke(e,t,i,n),t.child;case 14:return f_(e,t,t.type,t.pendingProps,n);case 15:return kx(e,t,t.type,t.pendingProps,n);case 19:return zp(e,t,n);case 31:return uE(e,t,n);case 22:return Xx(e,t,n,t.pendingProps);case 24:return Fa(t),i=nn(He),e===null?(s=Cm(),s===null&&(s=ge,a=wm(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Dm(t),Hs(t,He,s)):((e.lanes&n)!==0&&(Tp(e,t),hl(t,null,null,n),ul()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Hs(t,He,i)):(i=a.cache,Hs(t,He,i),i!==s.cache&&Mp(t,[He],n,!0))),ke(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:Xt&&ah(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Sr(e,t),ke(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(W(156,t.tag))}function ns(e){e.flags|=4}function kd(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?K_(t,i):K_(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(SS())e.flags|=8192;else throw Ia=Lu,Rm}else e.flags&=-16777217}function S_(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!JS(t))if(SS())e.flags|=8192;else throw Ia=Lu,Rm}function Kc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?vy():536870912,e.lanes|=t,Kr|=t)}function Ko(e,t){if(!Xt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function xe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function dE(e,t,n){var i=t.pendingProps;switch(Am(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xe(t),null;case 1:return xe(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),rs(He),Wr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(yr(t)?ns(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Bd())),xe(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(ns(t),a!==null?(xe(t),S_(t,a)):(xe(t),kd(t,s,null,i,n))):a?a!==e.memoizedState?(ns(t),xe(t),S_(t,a)):(xe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&ns(t),xe(t),kd(t,s,e,i,n)),null;case 27:if(Eu(t),n=Xs.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ns(t);else{if(!i){if(t.stateNode===null)throw Error(W(166));return xe(t),t.subtreeFlags&=-33554433,null}e=Gi.current,yr(t)?Zv(t,e):(e=qS(s,i,n),t.stateNode=e,ns(t))}return xe(t),t.subtreeFlags&=-33554433,null;case 5:if(Eu(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ns(t);else{if(!i){if(t.stateNode===null)throw Error(W(166));return xe(t),t.subtreeFlags&=-33554433,null}if(a=Gi.current,yr(t))Zv(t,a);else{var r=Rl(Xs.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[en]=t,a[Dn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(rn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&ns(t)}}return xe(t),t.subtreeFlags&=-33554433,kd(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&ns(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(W(166));if(e=Xs.current,yr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=je,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[en]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||LS(e.nodeValue,n)),e||ea(t,!0)}else e=Rl(e).createTextNode(i),e[en]=t,t.stateNode=e}return xe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=yr(t),n!==null){if(e===null){if(!i)throw Error(W(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(W(557));e[en]=t}else za(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;xe(t),e=!1}else n=Bd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(zn(t),t):(zn(t),null);if((t.flags&128)!==0)throw Error(W(558))}return xe(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=yr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(W(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(W(317));s[en]=t}else za(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;xe(t),s=!1}else s=Bd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(zn(t),t):(zn(t),null)}return zn(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Kc(t,t.updateQueue),xe(t),null);case 4:return Wr(),e===null&&ng(t.stateNode.containerInfo),t.flags|=67108864,xe(t),null;case 10:return rs(t.type),xe(t),null;case 19:if(Um(t),i=t.memoizedState,i===null)return xe(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Ko(i,!1);else{if(Oe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=Iu(e),a!==null){for(t.flags|=128,Ko(i,!1),e=a.updateQueue,t.updateQueue=e,Kc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Zy(n,e),n=n.sibling;return El(t,an.current&1|2),Xt&&is(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&Hn()>qu&&(t.flags|=128,s=!0,Ko(i,!1),t.lanes=4194304)}else{if(!s)if(e=Iu(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Kc(t,e),Ko(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!Xt)return xe(t),null}else 2*Hn()-i.renderingStartTime>qu&&n!==536870912&&(t.flags|=128,s=!0,Ko(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Hn(),e.sibling=null,a=an.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Xt?El(t,a):(n=a,Me(on,t),Me(an,n),un===null&&(un=t)),Xt&&is(t,i.treeForkCount),e}return xe(t),null;case 22:case 23:return zn(t),Nm(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(xe(t),t.subtreeFlags&6&&(t.flags|=8192)):xe(t),n=t.updateQueue,n!==null&&Kc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&sn(Oa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),rs(He),xe(t),null;case 25:return null;case 30:return t.flags|=33554432,xe(t),null}throw Error(W(156,t.tag))}function pE(e,t){switch(Am(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return rs(He),Wr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Eu(t),null;case 31:if(t.memoizedState!==null){if(zn(t),t.alternate===null)throw Error(W(340));za()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(zn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(W(340));za()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Um(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Wr(),null;case 10:return rs(t.type),null;case 22:case 23:return zn(t),Nm(),e!==null&&sn(Oa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return rs(He),null;case 25:return null;default:return null}}function Yx(e,t){switch(Am(t),t.tag){case 3:rs(He),Wr();break;case 26:case 27:case 5:Eu(t);break;case 4:Wr();break;case 31:t.memoizedState!==null&&zn(t);break;case 13:zn(t);break;case 19:Um(t);break;case 10:rs(t.type);break;case 22:case 23:zn(t),Nm(),e!==null&&sn(Oa);break;case 24:rs(He)}}function Gl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){ue(t,t.return,o)}}function ia(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(h){ue(s,l,h)}}}i=i.next}while(i!==a)}}catch(h){ue(t,t.return,h)}}function Zx(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{sx(t,n)}catch(i){ue(e,e.return,i)}}}function Jx(e,t,n){n.props=ka(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){ue(e,t,i)}}function Pi(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=ls(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=FS(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new qn(e);Rn(e.child,!1,nA,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){ue(e,t,o)}}function tn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){ue(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){ue(e,t,s)}else n.current=null}function Hu(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)kS(e.stateNode,t[n])}function M_(e){for(var t=e.return;t!==null&&(Jm(t)&&kS(e.stateNode,t.stateNode),!Zm(t));)t=t.return}function pl(e){for(var t=e.return;t!==null&&(Jm(t)&&iA(e.stateNode,t.stateNode),!Zm(t));)t=t.return}function Zm(e){return e.tag===5||e.tag===3||e.tag===27}function Jm(e){return e&&e.tag===7&&e.stateNode!==null}function Bp(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){ue(e,e.return,s)}}function Xd(e,t,n){try{var i=e.stateNode;BE(i,e.type,n,t),i[Dn]=t}catch(s){ue(e,e.return,s)}}function Kx(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ra(e.type)||e.tag===4}function qd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Kx(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ra(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fp(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Fi)),Hu(e,i),ne=!0;else if(s!==4&&(s===27&&(Hu(e,i),i=null,ra(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Fp(e,t,n,i),e=e.sibling;e!==null;)Fp(e,t,n,i),e=e.sibling}function Vu(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Hu(e,i),ne=!0;else if(s!==4&&(s===27&&(Hu(e,i),i=null,ra(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Vu(e,t,n,i),e=e.sibling;e!==null;)Vu(e,t,n,i),e=e.sibling}function Qx(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);rn(t,i,n),t[en]=e,t[Dn]=n}catch(a){ue(e,e.return,a)}}var Gu=!1,Bn=null;function b_(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Gu=!0)}var zi=null;function T_(){var e=zi;return zi=null,e}var An=0;function lo(e,t,n,i,s){return An=0,jx(e.child,t,n,i,s)}function jx(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=am(r);i.push(o),o.view&&(a=!0)}else a||am(r).view&&(a=!0);Gu=!0,PS(r,An===0?t:t+"_"+An,n),An++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||jx(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function Xi(e,t){for(;e!==null;)e.tag===5?zS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Xi(e.child,t)),e=e.sibling}function pu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(pu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(W(544));var n=t.name;t=ps(t.default,t.share),t!=="none"&&(lo(e,n,t,null,!1)||Xi(e.child,!1))}e=e.sibling}}function Hp(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=ls(i,n),a=ps(i.default,n.paired?i.share:i.enter);a!=="none"?lo(e,s,a,null,!1)?(pu(e),n.paired||t||Qr(e,i.onEnter)):Xi(e.child,!1):pu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hp(e,t),e=e.sibling;else pu(e)}function Vp(e){if(Bn!==null&&Bn.size!==0){var t=Bn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=ps(n.default,n.share);if(a!=="none"&&(lo(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,Qr(e,n.onShare)):Xi(e.child,!1)),t.delete(i),t.size===0)break}}}Vp(e)}e=e.sibling}}}function Gp(e){if(e.tag===30){var t=e.memoizedProps,n=ls(t,e.stateNode),i=Bn!==null?Bn.get(n):void 0,s=ps(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(lo(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,Bn.delete(n),Qr(e,t.onShare)):Qr(e,t.onExit):Xi(e.child,!1)),Bn!==null&&Vp(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Gp(e),e=e.sibling;else Bn!==null&&Vp(e)}function $x(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=ls(t,e.stateNode);t=ps(t.default,t.update),e.flags&=-5,t!=="none"&&lo(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&$x(e);e=e.sibling}}function kp(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xi(e.child,!1))}kp(e)}e=e.sibling}}function mu(e){if(e.tag===30)e.stateNode.paired=null,Xi(e.child,!1),kp(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)mu(e),e=e.sibling;else kp(e)}function tS(e){for(e=e.child;e!==null;)e.tag===30?Xi(e.child,!1):(e.subtreeFlags&33554432)!==0&&tS(e),e=e.sibling}function Km(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&An<a.length){var c=a[An],h=am(l);(c.view||h.view)&&(o=!0);var d;if(d=(e.flags&4)===0)if(h.clip)d=!0;else{d=c.rect;var f=h.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}d&&(e.flags|=4),h.abs?h=!c.abs:(c=c.rect,h=h.rect,h=c.height!==h.height||c.width!==h.width),h&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&PS(l,An===0?n:n+"_"+An,s),o&&(e.flags&4)!==0||(zi===null&&(zi=[]),zi.push(l,An===0?i:i+"_"+An,t.memoizedProps)),An++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Km(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function eS(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=ls(n,i),a=ps(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(XE)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;An=0,s=Km(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||Qr(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&eS(e,t);e=e.sibling}}var Je=!1,oe=!1,Li=!1,Wd=!1,E_=typeof WeakSet=="function"?WeakSet:Set,Ke=null,Oi=!1,sl=!1,ku=!1,Xp=!1;function mE(e,t,n){if(e=e.containerInfo,nm=io,e=Hy(e),Mm(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,h=0,d=0,f=e,p=null;e:for(;;){for(var v;f!==i||a!==0&&f.nodeType!==3||(l=o+a),f!==r||s!==0&&f.nodeType!==3||(c=o+s),f.nodeType===3&&(o+=f.nodeValue.length),(v=f.firstChild)!==null;)p=f,f=v;for(;;){if(f===e)break e;if(p===i&&++h===a&&(l=o),p===r&&++d===s&&(c=o),(v=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=v}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(im={focusedElem:e,selectionRange:i},io=!1,n=(n&335544064)===n,Ke=t,t=n?9270:1024;Ke!==null;){if(e=Ke,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&Gp(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&b_(e),Qc(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Gp(i),Qc(n);continue}else if(i!==null&&i.memoizedState!==null){n&&b_(e),Qc(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,Ke=i):(n&&$x(e),Qc(n))}}Bn=null}function Qc(e){for(;Ke!==null;){var t=Ke,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=ka(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){ue(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)rm(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":rm(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=ls(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=ps(s.default,s.update),s!=="none"&&lo(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(W(163))}if(i=t.sibling,i!==null){i.return=t.return,Ke=i;break}Ke=t.return}}function nS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ii(e,n),i&4&&Gl(5,n);break;case 1:if(Ii(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){ue(n,n.return,r)}else{var s=ka(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ue(n,n.return,r)}}i&64&&Zx(n),i&512&&Pi(n,n.return);break;case 3:if(Ii(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{sx(e,t)}catch(r){ue(n,n.return,r)}}break;case 27:t===null&&i&4&&Qx(n);case 26:case 5:Ii(e,n),t===null&&i&4&&Bp(n),i&512&&Pi(n,n.return);break;case 12:Ii(e,n);break;case 31:Ii(e,n),i&4&&rS(e,n);break;case 13:Ii(e,n),i&4&&oS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=wE.bind(null,n),rA(e,n))));break;case 22:if(i=n.memoizedState!==null||Je,!i){var a=t!==null&&t.memoizedState!==null||oe;t=Je,s=oe,Je=i,(oe=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),vi(e,n,i)):Ii(e,n),Je=t,oe=s}break;case 30:Ii(e,n),i&512&&Pi(n,n.return);break;case 7:i&512&&Pi(n,n.return);default:Ii(e,n)}}function qp(e,t){for(e=e.child;e!==null;)iS(e,t),e=e.sibling}function iS(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){ue(e,e.return,l)}Wp(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ne=!0}catch(l){ue(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?V_(o,!0):V_(e.stateNode,!1)}catch(l){ue(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&qp(e,t);break;default:qp(e,t)}}function Wp(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:iS(n,i);break t;case 22:n.memoizedState===null&&Wp(n,i);break t;default:Wp(n,i)}}e=e.sibling}}function sS(e){var t=e.alternate;t!==null&&(e.alternate=null,sS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&$u(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var we=null,Tn=!1;function gi(e,t,n){for(n=n.child;n!==null;)aS(e,t,n),n=n.sibling}function aS(e,t,n){if(Vn&&typeof Vn.onCommitFiberUnmount=="function")try{Vn.onCommitFiberUnmount(Il,n)}catch{}switch(n.tag){case 26:oe||tn(n,t),gi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!oe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:oe||tn(n,t),pl(n);var i=we,s=Tn;ra(n.type)&&(we=n.stateNode,Tn=!1),gi(e,t,n),WS(n.stateNode,n.type,n.memoizedProps),we=i,Tn=s;break;case 5:oe||tn(n,t),pl(n);case 6:if(n.tag===6&&pl(n),i=we,s=Tn,we=null,gi(e,t,n),we=i,Tn=s,we!==null)if(Tn)try{(we.nodeType===9?we.body:we.nodeName==="HTML"?we.ownerDocument.body:we).removeChild(n.stateNode),ne=!0}catch(a){ue(n,t,a)}else try{we.removeChild(n.stateNode),ne=!0}catch(a){ue(n,t,a)}break;case 18:we!==null&&(Tn?(e=we,H_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),so(e)):H_(we,n.stateNode));break;case 4:i=we,s=Tn,we=n.stateNode.containerInfo,Tn=!0,gi(e,t,n),we=i,Tn=s;break;case 0:case 11:case 14:case 15:ia(2,n,t),oe||ia(4,n,t),gi(e,t,n);break;case 1:oe||(tn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Jx(n,t,i)),gi(e,t,n);break;case 21:gi(e,t,n);break;case 22:oe=(i=oe)||n.memoizedState!==null,gi(e,t,n),oe=i;break;case 30:tn(n,t),gi(e,t,n);break;case 7:oe||tn(n,t),gi(e,t,n);break;default:gi(e,t,n)}}function rS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{so(e)}catch(n){ue(t,t.return,n)}}}function oS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{so(e)}catch(n){ue(t,t.return,n)}}function gE(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new E_),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new E_),t;default:throw Error(W(435,e.tag))}}function jc(e,t){var n=gE(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=CE.bind(null,e,i);i.then(s,s)}})}function _n(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(ra(l.type)){we=l.stateNode,Tn=!1;break t}break;case 5:we=l.stateNode,Tn=!1;break t;case 3:case 4:we=l.stateNode.containerInfo,Tn=!0;break t}l=l.return}if(we===null)throw Error(W(160));aS(r,o,a),we=null,Tn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)lS(t,e,n),t=t.sibling}var _i=null;function lS(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}_n(t,e,n),yn(e),s&4&&(ia(3,e,e.return),Gl(3,e),ia(5,e,e.return));break;case 1:_n(t,e,n),yn(e),s&512&&(oe||i===null||tn(i,i.return)),s&64&&Je&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=_i,_n(t,e,n),yn(e),s&512&&(oe||i===null||tn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(Je)e.stateNode=IS(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[Bl]||i[en]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),rn(i,t,n),i[en]=e,Qe(i),t=i;break t;case"link":if(a=J_("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),rn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=J_("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),rn(i,t,n),s.head.appendChild(i);break;default:throw Error(W(468,t))}i[en]=e,Qe(i),t=i}e.stateNode=t}else Je||cm(a,e.type,e.stateNode);else e.stateNode=Z_(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||oe||t.parentNode.removeChild(t)):s.count--,n===null?Je||cm(a,e.type,e.stateNode):Z_(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Xd(e,e.memoizedProps,i.memoizedProps);break;case 27:_n(t,e,n),yn(e),s&512&&(oe||i===null||tn(i,i.return)),i!==null&&s&4&&Xd(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=Li,Li=!1,_n(t,e,n),Li=a,yn(e),s&512&&(oe||i===null||tn(i,i.return)),e.flags&32){t=e.stateNode;try{Zr(t,""),ne=!0}catch(h){ue(e,e.return,h)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Xd(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Wd=!0);break;case 6:if(_n(t,e,n),yn(e),s&4){if(e.stateNode===null)throw Error(W(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ne=!0}catch(h){ue(e,e.return,h)}}break;case 3:if(ne=!1,yu=null,a=_i,_i=Dl(t.containerInfo),_n(t,e,n),_i=a,yn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{so(t.containerInfo)}catch(h){ue(e,e.return,h)}Wd&&(Wd=!1,cS(e)),ne=!1;break;case 4:s=Li,Li=Je,i=Nv(),a=_i,_i=Dl(e.stateNode.containerInfo),_n(t,e,n),yn(e),_i=a,ne&&sl&&(ku=!0),ne=i,Li=s;break;case 12:_n(t,e,n),yn(e);break;case 31:_n(t,e,n),yn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,jc(e,t)));break;case 13:_n(t,e,n),yn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(fh=Hn()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,jc(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=Je,l=oe,c=Li;Je=o||a,Li=c||a,oe=l||r,_n(t,e,n),oe=l,Li=c,Je=o,yn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||Je||oe||(t=r||oe,n=Je,i=oe,Je=a||Je,oe=t,Os(e,2),Je=n,oe=i),!a&&Li||qp(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,jc(e,n))));break;case 19:_n(t,e,n),yn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,jc(e,t)));break;case 30:s&512&&(oe||i===null||tn(i,i.return)),s=Nv(),a=sl,r=(n&335544064)===n,o=e.memoizedProps,sl=r&&ps(o.default,o.update)!=="none",_n(t,e,n),yn(e),r&&i!==null&&ne&&(e.flags|=4),sl=a,ne=s;break;case 21:break;case 7:s&512&&(oe||i===null||tn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:_n(t,e,n),yn(e)}}function yn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Kx(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Jm(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(Zm(s))break;s=s.return}var r=i;if(n==null)throw Error(W(160));switch(n.tag){case 27:var o=n.stateNode,l=qd(e);Vu(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Zr(c,""),n.flags&=-33);var h=qd(e);Vu(e,h,c,r);break;case 3:case 4:var d=n.stateNode.containerInfo,f=qd(e);Fp(e,f,d,r);break;default:throw Error(W(161))}}catch(p){ue(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function cS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;cS(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,io=!0,t.reset(),io=!1),e=e.sibling}}function xr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)uS(t,e),t=t.sibling;else eS(t,!1)}function uS(e,t){var n=e.alternate;if(n===null)Hp(e,!1);else switch(e.tag){case 3:if(Xp=Oi=!1,T_(),xr(t,e),!Oi&&!ku){if(e=zi,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];zS(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Xp=!0}zi=null;break;case 5:xr(t,e);break;case 4:i=Oi,Oi=!1,xr(t,e),Oi&&(ku=!0),Oi=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Hp(e,!1):xr(t,e));break;case 30:i=Oi,s=T_(),Oi=!1,xr(t,e),Oi&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=ls(a,r),r=ls(n.memoizedProps,r);var o=ps(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,An=0,t=Km(e,n,t,r,o,a,!0),An!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Qr(e,e.memoizedProps.onUpdate),zi=s):s!==null&&(s.push.apply(s,zi),zi=s),Oi=(e.flags&32)!==0?!0:i;break;default:xr(t,e)}}function Ii(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)nS(e,t.alternate,t),t=t.sibling}function Os(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:ia(4,n,n.return),Os(n,i);break;case 1:tn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&Jx(n,n.return,s),Os(n,i);break;case 27:(i&2)!==0&&WS(n.stateNode,n.type,n.memoizedProps);case 5:tn(n,n.return),n.tag!==5&&n.tag!==27||pl(n),Os(n,i);break;case 6:pl(n);break;case 26:tn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||oe||s.parentNode.removeChild(s),Os(n,i);break;case 22:n.memoizedState===null&&Os(n,i);break;case 30:tn(n,n.return),Os(n,i);break;case 7:tn(n,n.return);default:Os(n,i)}e=e.sibling}}function vi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:vi(s,a,n),Gl(4,a);break;case 1:if(vi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(h){ue(i,i.return,h)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)ix(c[s],l)}catch(h){ue(i,i.return,h)}}o&&r&64&&Zx(a),Pi(a,a.return);break;case 27:(n&2)!==0&&Qx(a);case 5:a.tag!==5&&a.tag!==27||M_(a),vi(s,a,n),o&&i===null&&r&4&&Bp(a),Pi(a,a.return);break;case 6:M_(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||Je||cm(Dl(l.ownerDocument),a.type,l),vi(s,a,n),o&&i===null&&r&4&&Bp(a),Pi(a,a.return);break;case 12:vi(s,a,n);break;case 31:vi(s,a,n),o&&r&4&&rS(s,a);break;case 13:vi(s,a,n),o&&r&4&&oS(s,a);break;case 22:a.memoizedState===null&&vi(s,a,n),Pi(a,a.return);break;case 30:vi(s,a,n),Pi(a,a.return);break;case 7:Pi(a,a.return);default:vi(s,a,n)}t=t.sibling}}function Qm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Hl(n))}function jm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hl(e))}function ni(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)hS(e,t,n,i),t=t.sibling;else s&&tS(t)}function hS(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&mu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:ni(e,t,n,i),a&2048&&Gl(9,t);break;case 1:ni(e,t,n,i);break;case 3:ni(e,t,n,i),s&&Xp&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Hl(a)));break;case 12:if(a&2048){ni(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){ue(t,t.return,c)}}else ni(e,t,n,i);break;case 31:ni(e,t,n,i);break;case 13:ni(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&mu(o),r._visibility&2?ni(e,t,n,i):ml(e,t)):(s&&o!==null&&o.memoizedState!==null&&mu(t),r._visibility&2?ni(e,t,n,i):(r._visibility|=2,Mr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Qm(o,t);break;case 24:ni(e,t,n,i),a&2048&&jm(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(Xi(a.child,!0),Xi(t.child,!0))),ni(e,t,n,i);break;default:ni(e,t,n,i)}}function Mr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Mr(a,r,o,l,s),Gl(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?Mr(a,r,o,l,s):ml(a,r):(h._visibility|=2,Mr(a,r,o,l,s)),s&&c&2048&&Qm(r.alternate,r);break;case 24:Mr(a,r,o,l,s),s&&c&2048&&jm(r.alternate,r);break;default:Mr(a,r,o,l,s)}t=t.sibling}}function ml(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:ml(n,i),s&2048&&Qm(i.alternate,i);break;case 24:ml(n,i),s&2048&&jm(i.alternate,i);break;default:ml(n,i)}t=t.sibling}}var Ra=8192;function Aa(e,t,n){if(e.subtreeFlags&Ra)for(e=e.child;e!==null;)fS(e,t,n),e=e.sibling}function fS(e,t,n){switch(e.tag){case 26:Aa(e,t,n),e.flags&Ra&&(e.memoizedState!==null?xA(n,_i,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Q_(n,e)));break;case 5:Aa(e,t,n),e.flags&Ra&&(e=e.stateNode,(t&335544128)===t&&Q_(n,e));break;case 3:case 4:var i=_i;_i=Dl(e.stateNode.containerInfo),Aa(e,t,n),_i=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Ra,Ra=16777216,Aa(e,t,n),Ra=i):Aa(e,t,n));break;case 30:if((e.flags&Ra)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,Bn===null&&(Bn=new Map),Bn.set(i,s)}Aa(e,t,n);break;default:Aa(e,t,n)}}function dS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Qo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];Ke=i,mS(i,e)}dS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)pS(e),e=e.sibling}function pS(e){switch(e.tag){case 0:case 11:case 15:Qo(e),e.flags&2048&&ia(9,e,e.return);break;case 3:Qo(e);break;case 12:Qo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,gu(e)):Qo(e);break;default:Qo(e)}}function gu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];Ke=i,mS(i,e)}dS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ia(8,t,t.return),gu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,gu(t));break;default:gu(t)}e=e.sibling}}function mS(e,t){for(;Ke!==null;){var n=Ke;switch(n.tag){case 0:case 11:case 15:ia(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Hl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Ke=i;else t:for(n=e;Ke!==null;){i=Ke;var s=i.sibling,a=i.return;if(sS(i),i===n){Ke=null;break t}if(s!==null){s.return=a,Ke=s;break t}Ke=a}}}var vE={getCacheForType:function(e){var t=nn(He),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return nn(He).controller.signal}},_E=typeof WeakMap=="function"?WeakMap:Map,ie=0,ge=null,Wt=null,Jt=0,le=0,In=null,Vs=!1,co=!1,$m=!1,fs=0,Oe=0,sa=0,Pa=0,Xu=0,Fn=0,Kr=0,gl=null,En=null,Yp=!1,fh=0,gS=0,qu=1/0,Wu=null,Ks=null,De=0,xi=null,Xa=null,ki=0,Zp=0,Jp=null,vS=null,kr=null,Xr=null,qr=null,vl=0,vu=null;function kn(){return(ie&2)!==0&&Jt!==0?Jt&-Jt:Lt.T!==null?eg():Sy()}function _S(){if(Fn===0)if((Jt&536870912)===0||Xt){var e=Fc;Fc<<=1,(Fc&3932160)===0&&(Fc=262144),Fn=e}else Fn=536870912;return e=on.current,e!==null&&(e.flags|=32),Fn}function Qr(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=FS(ls(e.memoizedProps,n))),Xr===null&&(Xr=[]),Xr.push(t.bind(null,i))}}function Cn(e,t,n){(e===ge&&(le===2||le===9)||e.cancelPendingCommit!==null)&&(jr(e,0),Gs(e,Jt,Fn,!1)),zl(e,n),((ie&2)===0||e!==ge)&&(e===ge&&((ie&2)===0&&(Pa|=n),Oe===4&&Gs(e,Jt,Fn,!1)),Wi(e))}function yS(e,t,n){if((ie&6)!==0)throw Error(W(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Pl(e,t),s=i?SE(e,t):Yd(e,t,!0),a=i;do{if(s===0){co&&!i&&Gs(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!yE(n)){s=Yd(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=gl;var l=o.current.memoizedState.isDehydrated;if(l&&(jr(o,r).flags|=256),r=Yd(o,r,!1),r!==2&&r!==6){if($m&&!l){o.errorRecoveryDisabledLanes|=a,Pa|=a,s=4;break t}a=En,En=s,a!==null&&(En===null?En=a:En.push.apply(En,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){jr(e,0),Gs(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(W(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Gs(i,t,Fn,!Vs);break t;case 2:En=null;break;case 3:case 5:break;default:throw Error(W(329))}if((t&62914560)===t&&(s=fh+300-Hn(),10<s)){if(Gs(i,t,Fn,!Vs),ju(i,0,!0)!==0)break t;ki=t,i.timeoutHandle=ig(A_.bind(null,i,n,En,Wu,Yp,t,Fn,Pa,Kr,Vs,a,"Throttled",-0,0),s);break t}A_(i,n,En,Wu,Yp,t,Fn,Pa,Kr,Vs,a,null,-0,0)}}break}while(!0);Wi(e)}function A_(e,t,n,i,s,a,r,o,l,c,h,d,f,p){e.timeoutHandle=-1;var v=t.subtreeFlags,x=(a&335544064)===a;if(d=null,(x||v&8192||(v&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},Bn=null,fS(t,a,d),x&&(v=d,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(v.count++,v.waitingForViewTransition=!0,v=Nl.bind(v),x.finished.then(v,v))),v=(a&62914560)===a?fh-Hn():(a&4194048)===a?gS-Hn():0,v=SA(d,v),v!==null)){ki=a,e.cancelPendingCommit=v(C_.bind(null,e,t,a,n,i,s,r,o,l,c,h,d,null,f,p)),Gs(e,a,r,!c);return}C_(e,t,a,n,i,s,r,o,l,c,h,d)}function yE(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Xn(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Gs(e,t,n,i){t=gy(e,t),t&=~Xu,t&=~Pa,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-Gn(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&_y(e,n,t)}function dh(){return(ie&6)===0?(kl(0,!1),!1):!0}function tg(){if(Wt!==null){if(le===0)var e=Wt.return;else e=Wt,ss=Ja=null,zm(e),Hr=null,Tl=0,e=Wt;for(;e!==null;)Yx(e.alternate,e),e=e.return;Wt=null}}function jr(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,VE(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ki=0,tg(),ge=e,Wt=n=as(e.current,null),Jt=t,le=0,In=null,Vs=!1,co=Pl(e,t),$m=!1,Kr=Fn=Xu=Pa=sa=Oe=0,En=gl=null,Yp=!1,fs=gy(e,t),ih(),n}function xS(e,t){Bt=null,Lt.H=Bu,t===oo||t===rh?(t=$v(),le=3):t===Rm?(t=$v(),le=4):le=t===qm?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,In=t,Wt===null&&(Oe=1,Fu(e,oi(t,e.current)))}function SS(){var e=on.current;return e===null?!0:(Jt&4194048)===Jt?un===null:(Jt&62914560)===Jt||(Jt&536870912)!==0?e===un:!1}function MS(){var e=Lt.H;return Lt.H=Bu,e===null?Bu:e}function bS(){var e=Lt.A;return Lt.A=vE,e}function Yu(){Oe=4,Vs||(Jt&4194048)!==Jt&&on.current!==null||(co=!0),(sa&134217727)===0&&(Pa&134217727)===0||ge===null||Gs(ge,Jt,Fn,!1)}function Yd(e,t,n){var i=ie;ie|=2;var s=MS(),a=bS();(ge!==e||Jt!==t)&&(Wu=null,jr(e,t)),t=!1;var r=Oe;t:do try{if(le!==0&&Wt!==null){var o=Wt,l=In;switch(le){case 8:tg(),r=6;break t;case 3:case 2:case 9:case 6:on.current===null&&(t=!0);var c=le;if(le=0,In=null,Ir(e,o,l,c),n&&co){r=0;break t}break;default:c=le,le=0,In=null,Ir(e,o,l,c)}}xE(),r=Oe;break}catch(h){xS(e,h)}while(!0);return t&&e.shellSuspendCounter++,ss=Ja=null,ie=i,Lt.H=s,Lt.A=a,Wt===null&&(ge=null,Jt=0,ih()),r}function xE(){for(;Wt!==null;)TS(Wt)}function SE(e,t){var n=ie;ie|=2;var i=MS(),s=bS();ge!==e||Jt!==t?(Wu=null,qu=Hn()+500,jr(e,t)):co=Pl(e,t);t:do try{if(le!==0&&Wt!==null){t=Wt;var a=In;e:switch(le){case 1:le=0,In=null,Ir(e,t,a,1);break;case 2:case 9:if(jv(a)){le=0,In=null,w_(t);break}t=function(){le!==2&&le!==9||ge!==e||(le=7),Wi(e)},a.then(t,t);break t;case 3:le=7;break t;case 4:le=5;break t;case 7:jv(a)?(le=0,In=null,w_(t)):(le=0,In=null,Ir(e,t,a,7));break;case 5:var r=null;switch(Wt.tag){case 26:r=Wt.memoizedState;case 5:case 27:var o=Wt;if(r?JS(r):o.stateNode.complete){le=0,In=null;var l=o.sibling;if(l!==null)Wt=l;else{var c=o.return;c!==null?(Wt=c,ph(c)):Wt=null}break e}}le=0,In=null,Ir(e,t,a,5);break;case 6:le=0,In=null,Ir(e,t,a,6);break;case 8:tg(),Oe=6;break t;default:throw Error(W(462))}}ME();break}catch(h){xS(e,h)}while(!0);return ss=Ja=null,Lt.H=i,Lt.A=s,ie=n,Wt!==null?0:(ge=null,Jt=0,ih(),Oe)}function ME(){for(;Wt!==null&&!F1();)TS(Wt)}function TS(e){var t=Wx(e.alternate,e,fs);e.memoizedProps=e.pendingProps,t===null?ph(e):Wt=t}function w_(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=m_(n,t,t.pendingProps,t.type,void 0,Jt);break;case 11:t=m_(n,t,t.pendingProps,t.type.render,t.ref,Jt);break;case 5:zm(t);var i=t;i===je&&(Xt?(Nu(i),i.tag===5&&i.stateNode!=null&&(Se=i.stateNode)):(Nu(i),Xt=!0));default:Yx(n,t),t=Wt=Zy(t,fs),t=Wx(n,t,fs)}e.memoizedProps=e.pendingProps,t===null?ph(e):Wt=t}function Ir(e,t,n,i){ss=Ja=null,zm(t),Hr=null,Tl=0;var s=t.return;try{if(cE(e,s,t,n,Jt)){Oe=1,Fu(e,oi(n,e.current)),Wt=null;return}}catch(a){if(s!==null)throw Wt=s,a;Oe=1,Fu(e,oi(n,e.current)),Wt=null;return}t.flags&32768?(Xt||i===1?e=!0:co||(Jt&536870912)!==0?e=!1:(Vs=e=!0,(i===2||i===9||i===3||i===6)&&(i=on.current,i!==null&&i.tag===13&&(i.flags|=16384))),ES(t,e)):ph(t)}function ph(e){var t=e;do{if((t.flags&32768)!==0){ES(t,Vs);return}e=t.return;var n=dE(t.alternate,t,fs);if(n!==null){Wt=n;return}if(t=t.sibling,t!==null){Wt=t;return}Wt=t=e}while(t!==null);Oe===0&&(Oe=5)}function ES(e,t){do{var n=pE(e.alternate,e);if(n!==null){n.flags&=32767,Wt=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Wt=e;return}Wt=e=n}while(e!==null);Oe=6,Wt=null}function C_(e,t,n,i,s,a,r,o,l,c,h,d){e.cancelPendingCommit=null;do mh();while(De!==0);if((ie&6)!==0)throw Error(W(327));if(t!==null){if(t===e.current)throw Error(W(177));e===ge&&(Wt=ge=null,Jt=0),Xa=t,xi=e,ki=n,Jp=s,vS=i,bE(e,t,n,r,o,l,d)}}function bE(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(Zp=o,o|=bm,J1(e,n,o,i,s,a),Xr=null,(n&335544064)===n?(qr=QT(e),i=10262):(qr=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,RE(Au,function(){return $p(),null})):(e.callbackNode=null,e.callbackPriority=0),Gu=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Lt.T,Lt.T=null,s=se.p,se.p=2,a=ie,ie|=4;try{mE(e,t,n)}finally{ie=a,se.p=s,Lt.T=i}}De=1,Gu?kr=YE(r,e.containerInfo,qr,Kp,Qp,EE,jp,$p,TE,null,null):(Kp(),Qp(),jp())}function TE(e){if(De!==0){var t=xi.onRecoverableError;t(e,{componentStack:null})}}function EE(){De===3&&(De=0,uS(Xa,xi),De=4)}function Kp(){if(De===1){De=0;var e=xi,t=Xa,n=ki,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Lt.T,Lt.T=null;var s=se.p;se.p=2;var a=ie;ie|=4;try{sl=ku=!1,lS(t,e,n),n=im;var r=Hy(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Fy(o.ownerDocument.documentElement,o)){if(l!==null&&Mm(o)){var c=l.start,h=l.end;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var d=o.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),v=o.textContent.length,x=Math.min(l.start,v),g=l.end===void 0?x:Math.min(l.end,v);!p.extend&&x>g&&(r=g,g=x,x=r);var u=Xv(o,x),m=Xv(o,g);if(u&&m&&(p.rangeCount!==1||p.anchorNode!==u.node||p.anchorOffset!==u.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var _=d.createRange();_.setStart(u.node,u.offset),p.removeAllRanges(),x>g?(p.addRange(_),p.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),p.addRange(_))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var y=d[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}io=!!nm,im=nm=null}finally{ie=a,se.p=s,Lt.T=i}}e.current=t,De=2}}function Qp(){if(De===2){De=0;var e=xi,t=Xa,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Lt.T,Lt.T=null;var i=se.p;se.p=2;var s=ie;ie|=4;try{nS(e,t.alternate,t)}finally{ie=s,se.p=i,Lt.T=n}}De=3}}function jp(){if(De===4||De===3){De=0;var e=kr;kr=null,H1();var t=xi,n=Xa,i=ki,s=vS,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?De=5:(De=0,Xa=xi=null,AS(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Ks=null),gm(i),n=n.stateNode,Vn&&typeof Vn.onCommitFiberRoot=="function")try{Vn.onCommitFiberRoot(Il,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Lt.T,a=se.p,se.p=2,Lt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Lt.T=n,se.p=a}}if(s=Xr,r=qr,qr=null,s!==null&&(Xr=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(ki&3)!==0&&mh(),Wi(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===vu?vl++:(vl=0,vu=t):(vl=0,vu=null),kl(0,!1)}}function AS(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Hl(t)))}function mh(){return kr!==null&&(kr.skipTransition(),kr=null),Kp(),Qp(),jp(),$p()}function $p(){if(De!==5)return!1;var e=xi,t=Zp;Zp=0;var n=gm(ki),i=Lt.T,s=se.p;try{se.p=32>n?32:n,Lt.T=null,n=Jp,Jp=null;var a=xi,r=ki;if(De=0,Xa=xi=null,ki=0,(ie&6)!==0)throw Error(W(331));var o=ie;if(ie|=4,pS(a.current),hS(a,a.current,r,n),ie=o,kl(0,!1),Vn&&typeof Vn.onPostCommitFiberRoot=="function")try{Vn.onPostCommitFiberRoot(Il,a)}catch{}return!0}finally{se.p=s,Lt.T=i,AS(e,t)}}function R_(e,t,n){t=oi(n,t),t=Up(e.stateNode,t,2),e=Ys(e,t,2),e!==null&&(zl(e,2),Wi(e))}function ue(e,t,n){if(e.tag===3)R_(e,e,n);else for(;t!==null;){if(t.tag===3){R_(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ks===null||!Ks.has(i))){e=oi(n,e),n=Vx(2),i=Ys(t,n,2),i!==null&&(Gx(n,i,t,e),zl(i,2),Wi(i));break}}t=t.return}}function Zd(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new _E;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||($m=!0,s.add(n),e=AE.bind(null,e,t,n),t.then(e,e))}function AE(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ge===e&&(Jt&n)===n&&((Oe===4||Oe===3&&(Jt&62914560)===Jt&&300>Hn()-fh)&&(ie&2)===0?jr(e,0):Xu|=n,Kr===Jt&&(Kr=0)),Wi(e)}function wS(e,t){t===0&&(t=vy()),e=Za(e,t),e!==null&&(zl(e,t),Wi(e))}function wE(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),wS(e,n)}function CE(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(W(314))}i!==null&&i.delete(t),wS(e,n)}function RE(e,t){return pm(e,t)}var $r=null,br=null,tm=!1,Zu=!1,Jd=!1,ks=0;function Wi(e){e!==br&&e.next===null&&(br===null?$r=br=e:br=br.next=e),Zu=!0,tm||(tm=!0,NE())}function kl(e,t){if(!Jd&&Zu){Jd=!0;do for(var n=!1,i=$r;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Gn(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,D_(i,a))}else a=Jt,a=ju(i,i===ge?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Pl(i,a)||(n=!0,D_(i,a));i=i.next}while(n);Jd=!1}}function DE(){CS()}function CS(){Zu=tm=!1;var e=0;ks!==0&&HE()&&(e=ks);for(var t=Hn(),n=null,i=$r;i!==null;){var s=i.next,a=RS(i,t);a===0?(i.next=null,n===null?$r=s:n.next=s,s===null&&(br=n)):(n=i,(e!==0||(a&3)!==0)&&(Zu=!0)),i=s}De!==0&&De!==5||kl(e,!1),ks!==0&&(ks=0)}function RS(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-Gn(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=Z1(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=ge,n=Jt,n=ju(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(le===2||le===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&wd(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Pl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&wd(i),gm(n)){case 2:case 8:n=py;break;case 32:n=Au;break;case 268435456:n=my;break;default:n=Au}return i=DS.bind(null,e),n=pm(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&wd(i),e.callbackPriority=2,e.callbackNode=null,2}function DS(e,t){if(De!==0&&De!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(mh()&&e.callbackNode!==n)return null;var i=Jt;return i=ju(e,e===ge?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(yS(e,i,t),RS(e,Hn()),e.callbackNode!=null&&e.callbackNode===n?DS.bind(null,e):null)}function D_(e,t){if(mh())return null;yS(e,t,!0)}function NE(){GE(function(){(ie&6)!==0?pm(dy,DE):CS()})}function eg(){if(ks===0){var e=Ha;e===0&&(e=Bc,Bc<<=1,(Bc&261888)===0&&(Bc=256)),ks=e}return ks}function N_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:au(e)}function UE(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=N_((s[Dn]||null).action),r=i.submitter;r&&(t=(t=r[Dn]||null)?N_(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new th("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ks!==0){var l=new FormData(s,r);Dp(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),Dp(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for($c=0;$c<yp.length;$c++)tu=yp[$c],U_=tu.toLowerCase(),L_=tu[0].toUpperCase()+tu.slice(1),Si(U_,"on"+L_);var tu,U_,L_,$c;Si(Gy,"onAnimationEnd");Si(ky,"onAnimationIteration");Si(Xy,"onAnimationStart");Si("dblclick","onDoubleClick");Si("focusin","onFocus");Si("focusout","onBlur");Si(kT,"onTransitionRun");Si(XT,"onTransitionStart");Si(qT,"onTransitionCancel");Si(qy,"onTransitionEnd");Yr("onMouseEnter",["mouseout","mouseover"]);Yr("onMouseLeave",["mouseout","mouseover"]);Yr("onPointerEnter",["pointerout","pointerover"]);Yr("onPointerLeave",["pointerout","pointerover"]);Wa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Wa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Wa("onBeforeInput",["compositionend","keypress","textInput","paste"]);Wa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Wa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Wa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),LE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wl));function NS(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){Cu(h)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){Cu(h)}s.currentTarget=null,a=l}}}}function qt(e,t){var n=t[wv];n===void 0&&(n=t[wv]=new Set);var i=e+"__bubble";n.has(i)||(US(t,e,2,!1),n.add(i))}function Kd(e,t,n){var i=0;t&&(i|=4),US(n,e,i,t)}var eu="_reactListening"+Math.random().toString(36).slice(2);function ng(e){if(!e[eu]){e[eu]=!0,by.forEach(function(n){n!=="selectionchange"&&(LE.has(n)||Kd(n,!1,e),Kd(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[eu]||(t[eu]=!0,Kd("selectionchange",!1,t))}}function US(e,t,n,i){switch(nM(t)){case 2:var s=EA;break;case 8:s=AA;break;default:s=cg}n=s.bind(null,t,n,e),s=void 0,!mp||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Qd(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=Da(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Ny(function(){var c=a,h=_m(n),d=[];t:{var f=Wy.get(e);if(f!==void 0){var p=th,v=e;switch(e){case"keypress":if(ou(n)===0)break t;case"keydown":case"keyup":p=yT;break;case"focusin":v="focus",p=Ld;break;case"focusout":v="blur",p=Ld;break;case"beforeblur":case"afterblur":p=Ld;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Iv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=oT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=TT;break;case Gy:case ky:case Xy:p=uT;break;case qy:p=AT;break;case"scroll":case"scrollend":p=aT;break;case"wheel":p=CT;break;case"copy":case"cut":case"paste":p=fT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=zv;break;case"submit":p=MT;break;case"toggle":case"beforetoggle":p=DT}var x=(t&4)!==0,g=!x&&(e==="scroll"||e==="scrollend"),u=x?f!==null?f+"Capture":null:f;x=[];for(var m=c,_;m!==null;){var y=m;if(_=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||_===null||u===null||(y=yl(m,u),y!=null&&x.push(Cl(m,y,_))),g)break;m=m.return}0<x.length&&(f=new p(f,v,null,n,h),d.push({event:f,listeners:x}))}}if((t&7)===0){t:{if(p=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",p&&n!==pp&&(v=n.relatedTarget||n.fromElement)&&(Da(v)||v[ao]))break t;(f||p)&&(v=h.window===h?h:(p=h.ownerDocument)?p.defaultView||p.parentWindow:window,f?(p=n.relatedTarget||n.toElement,f=c,p=p?Da(p):null,p!==null&&(g=Ol(p),x=p.tag,p!==g||x!==5&&x!==27&&x!==6)&&(p=null)):(f=null,p=c),f!==p&&(x=Iv,y="onMouseLeave",u="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(x=zv,y="onPointerLeave",u="onPointerEnter",m="pointer"),g=f==null?v:nl(f),_=p==null?v:nl(p),v=new x(y,m+"leave",f,n,h),v.target=g,v.relatedTarget=_,y=null,Da(h)===c&&(x=new x(u,m+"enter",p,n,h),x.target=_,x.relatedTarget=g,y=x),g=y,x=f&&p?np(f,p,OE):null,f!==null&&O_(d,v,f,x,!1),p!==null&&g!==null&&O_(d,g,p,x,!0)))}t:{if(f=c?nl(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var E=Vv;else if(Hv(f))if(zy)E=HT;else{E=BT;var A=zT}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&vm(c.elementType)&&(E=Vv):E=FT;if(E&&(E=E(e,c))){Py(d,E,n,h);break t}A&&A(e,f,c)}switch(A=c?nl(c):window,e){case"focusin":(Hv(A)||A.contentEditable==="true")&&(Rr=A,vp=c,ol=null);break;case"focusout":ol=vp=Rr=null;break;case"mousedown":_p=!0;break;case"contextmenu":case"mouseup":case"dragend":_p=!1,qv(d,n,h);break;case"selectionchange":if(GT)break;case"keydown":case"keyup":qv(d,n,h)}var w;if(Sm)t:{switch(e){case"compositionstart":var D="onCompositionStart";break t;case"compositionend":D="onCompositionEnd";break t;case"compositionupdate":D="onCompositionUpdate";break t}D=void 0}else Cr?Oy(e,n)&&(D="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(D="onCompositionStart");D&&(Ly&&n.locale!=="ko"&&(Cr||D!=="onCompositionStart"?D==="onCompositionEnd"&&Cr&&(w=Uy()):(Fs=h,ym="value"in Fs?Fs.value:Fs.textContent,Cr=!0)),A=Ju(c,D),0<A.length&&(D=new Pv(D,e,null,n,h),d.push({event:D,listeners:A}),w?D.data=w:(w=Iy(n),w!==null&&(D.data=w)))),(w=UT?LT(e,n):OT(e,n))&&(D=Ju(c,"onBeforeInput"),0<D.length&&(A=new Pv("onBeforeInput","beforeinput",null,n,h),d.push({event:A,listeners:D}),A.data=w)),UE(d,e,c,n,h)}NS(d,t)})}function Cl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ju(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=yl(e,n),s!=null&&i.unshift(Cl(e,s,a)),s=yl(e,t),s!=null&&i.push(Cl(e,s,a))),e.tag===3)return i;e=e.return}return[]}function OE(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function O_(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=yl(n,a),c!=null&&r.unshift(Cl(n,c,l))):s||(c=yl(n,a),c!=null&&r.push(Cl(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var IE=/\r\n?/g,PE=/\u0000|\uFFFD/g;function I_(e){return(typeof e=="string"?e:""+e).replace(IE,`
`).replace(PE,"")}function LS(e,t){return t=I_(t),I_(e)===t}function ce(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Zr(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Zr(e,""+i);else return;break;case"className":Vc(e,"class",i);break;case"tabIndex":Vc(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Vc(e,n,i);break;case"style":Dy(e,i,a);return;case"data":if(t!=="object"){Vc(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=au(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&ce(e,t,"name",s.name,s,null),ce(e,t,"formEncType",s.formEncType,s,null),ce(e,t,"formMethod",s.formMethod,s,null),ce(e,t,"formTarget",s.formTarget,s,null)):(ce(e,t,"encType",s.encType,s,null),ce(e,t,"method",s.method,s,null),ce(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=au(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Fi);return;case"onScroll":i!=null&&qt("scroll",e);return;case"onScrollEnd":i!=null&&qt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(W(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(W(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=au(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":qt("beforetoggle",e),qt("toggle",e),su(e,"popover",i);break;case"xlinkActuate":es(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":es(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":es(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":es(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":es(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":es(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":es(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":es(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":es(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":su(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=iT.get(n)||n,su(e,n,i);else return}ne=!0}function em(e,t,n,i,s,a){switch(n){case"style":Dy(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(W(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(W(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Zr(e,i);else if(typeof i=="number"||typeof i=="bigint")Zr(e,""+i);else return;break;case"onScroll":i!=null&&qt("scroll",e);return;case"onScrollEnd":i!=null&&qt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ty.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[Dn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}ne=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):su(e,n,i)}return}ne=!0}function rn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":qt("error",e),qt("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(W(137,t));default:ce(e,t,a,r,n,null)}}s&&ce(e,t,"srcSet",n.srcSet,n,null),i&&ce(e,t,"src",n.src,n,null);return;case"input":qt("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":s=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":a=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(W(137,t));break;default:ce(e,t,i,h,n,null)}}wy(e,a,o,l,c,r,s,!1);return;case"select":qt("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:ce(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?zr(e,!!i,t,!1):n!=null&&zr(e,!!i,n,!0);return;case"textarea":qt("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(W(91));break;default:ce(e,t,r,o,n,null)}Ry(e,i,s,a);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:ce(e,t,l,i,n,null)}return;case"dialog":qt("beforetoggle",e),qt("toggle",e),qt("cancel",e),qt("close",e);break;case"iframe":case"object":qt("load",e);break;case"video":case"audio":for(i=0;i<wl.length;i++)qt(wl[i],e);break;case"image":qt("error",e),qt("load",e);break;case"details":qt("toggle",e);break;case"embed":case"source":case"link":qt("error",e),qt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(W(137,t));default:ce(e,t,c,i,n,null)}return;default:if(vm(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&em(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&ce(e,t,o,i,n,null))}var zE={};function BE(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,h=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||ce(e,t,p,null,i,d)}}for(var f in i){var p=i[f];if(d=n[f],i.hasOwnProperty(f)&&(p!=null||d!=null))switch(f){case"type":p!==d&&(ne=!0),a=p;break;case"name":p!==d&&(ne=!0),s=p;break;case"checked":p!==d&&(ne=!0),c=p;break;case"defaultChecked":p!==d&&(ne=!0),h=p;break;case"value":p!==d&&(ne=!0),r=p;break;case"defaultValue":p!==d&&(ne=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(W(137,t));break;default:p!==d&&ce(e,t,f,p,i,d)}}dp(e,r,o,l,c,h,a,s);return;case"select":p=r=o=f=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||ce(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(ne=!0),f=a;break;case"defaultValue":a!==l&&(ne=!0),o=a;break;case"multiple":a!==l&&(ne=!0),r=a;default:a!==l&&ce(e,t,s,a,i,l)}t=o,n=r,i=p,f!=null?zr(e,!!n,f,!1):!!i!=!!n&&(t!=null?zr(e,!!n,t,!0):zr(e,!!n,n?[]:"",!1));return;case"textarea":p=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ce(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(ne=!0),f=s;break;case"defaultValue":s!==a&&(ne=!0),p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(W(91));break;default:s!==a&&ce(e,t,r,s,i,a)}Cy(e,f,p);return;case"option":for(var v in n)if(f=n[v],n.hasOwnProperty(v)&&f!=null&&!i.hasOwnProperty(v))switch(v){case"selected":e.selected=!1;break;default:ce(e,t,v,null,i,f)}for(l in i)if(f=i[l],p=n[l],i.hasOwnProperty(l)&&f!==p&&(f!=null||p!=null))switch(l){case"selected":f!==p&&(ne=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:ce(e,t,l,f,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)f=n[x],n.hasOwnProperty(x)&&f!=null&&!i.hasOwnProperty(x)&&ce(e,t,x,null,i,f);for(c in i)if(f=i[c],p=n[c],i.hasOwnProperty(c)&&f!==p&&(f!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(W(137,t));break;default:ce(e,t,c,f,i,p)}return;default:if(vm(t)){for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!==void 0&&!i.hasOwnProperty(g)&&em(e,t,g,void 0,i,f);for(h in i)f=i[h],p=n[h],!i.hasOwnProperty(h)||f===p||f===void 0&&p===void 0||em(e,t,h,f,i,p);return}}for(var u in n)f=n[u],n.hasOwnProperty(u)&&f!=null&&!i.hasOwnProperty(u)&&ce(e,t,u,null,i,f);for(d in i)f=i[d],p=n[d],!i.hasOwnProperty(d)||f===p||f==null&&p==null||ce(e,t,d,f,i,p)}function P_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function FE(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&P_(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var h=l.transferSize,d=l.initiatorType;h&&P_(d)&&(l=l.responseEnd,r+=h*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var nm=null,im=null;function Rl(e){return e.nodeType===9?e:e.ownerDocument}function z_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function OS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function IS(e,t,n,i){return n=Rl(n).createElement(e),n[en]=i,n[Dn]=t,rn(n,e,t),Qe(n),n}function sm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var jd=null;function HE(){var e=window.event;return e&&e.type==="popstate"?e===jd?!1:(jd=e,!0):(jd=null,!1)}var ig=typeof setTimeout=="function"?setTimeout:void 0,VE=typeof clearTimeout=="function"?clearTimeout:void 0,B_=typeof Promise=="function"?Promise:void 0,F_=typeof requestAnimationFrame=="function"?requestAnimationFrame:ig,GE=typeof queueMicrotask=="function"?queueMicrotask:typeof B_<"u"?function(e){return B_.resolve(null).then(e).catch(kE)}:ig;function kE(e){setTimeout(function(){throw e})}function ra(e){return e==="head"}function H_(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),so(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")tp(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,tp(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Bl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&tp(e.ownerDocument.body);n=s}while(n);so(t)}function V_(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function PS(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function zS(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function BS(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function am(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return BS(t,n,e)}function XE(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return BS(t,n,e)}function qE(e){return e.documentElement.clientHeight}function WE(e){this.addEventListener("load",e),this.addEventListener("error",e)}function YE(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var h=c.startViewTransition({update:function(){var f=c.defaultView,p=f.navigation&&f.navigation.transition,v=c.fonts.status;i();var x=[];if(v==="loaded"&&(qE(c),c.fonts.status==="loading"&&x.push(c.fonts.ready)),v=x.length,e!==null)for(var g=e.suspenseyImages,u=0,m=0;m<g.length;m++){var _=g[m];if(!_.complete){var y=_.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(u+=KS(_),u>xu){x.length=v;break}_=new Promise(WE.bind(_)),x.push(_)}}}if(0<x.length)return f=Promise.race([Promise.all(x),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(p?Promise.allSettled([p.finished,f]):f).then(a,a);if(s(),p)return p.finished.then(a,a);a()},types:n});c.__reactViewTransition=h;var d=[];return h.ready.then(function(){for(var f=c.documentElement.getAnimations({subtree:!0}),p=0;p<f.length;p++){var v=f[p],x=v.effect,g=x.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){d.push(v),v=x.getKeyframes();for(var u=g=void 0,m=!0,_=0;_<v.length;_++){var y=v[_],E=y.width;if(g===void 0)g=E;else if(g!==E){m=!1;break}if(E=y.height,u===void 0)u=E;else if(u!==E){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&g!==void 0&&u!==void 0&&(x.setKeyframes(v),m=getComputedStyle(x.target,x.pseudoElement),m.width!==g||m.height!==u)&&(m=v[0],m.width=g,m.height=u,m=v[v.length-1],m.width=g,m.height=u,x.setKeyframes(v))}}r()},function(f){c.__reactViewTransition===h&&(c.__reactViewTransition=null);try{if(typeof f=="object"&&f!==null)switch(f.name){case"InvalidStateError":(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null)}f!==null&&l(f)}finally{i(),s(),r()}}),h.finished.finally(function(){for(var f=0;f<d.length;f++)d[f].cancel();c.__reactViewTransition===h&&(c.__reactViewTransition=null),o()}),h}catch{return i(),s(),r(),null}}function Na(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Na.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:ve({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Na.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};Na.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function FS(e){return{name:e,group:new Na("group",e),imagePair:new Na("image-pair",e),old:new Na("old",e),new:new Na("new",e)}}function qn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}qn.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(HS(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=to(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),Rn(this._fragmentFiber.child,!1,ZE,e,o,i)}this._eventListeners=a}};function ZE(e,t,n,i){return Xe(e).addEventListener(t,n,i),!1}qn.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=HS(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=to(s.optionsOrUseCapture),Rn(this._fragmentFiber.child,!1,JE,e,n,s),i.splice(t,1),a!==null&&a()}};function JE(e,t,n,i){return Xe(e).removeEventListener(t,n,i),!1}function to(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function G_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function HS(e,t,n,i){if(e.length===0)return-1;i=G_(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&G_(a.optionsOrUseCapture)===i)return s}return-1}qn.prototype.dispatchEvent=function(e){var t=qa(this._fragmentFiber);if(t===null)return!0;t=Xe(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,to(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,to(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};qn.prototype.focus=function(e){Rn(this._fragmentFiber.child,!0,VS,e,void 0,void 0)};function VS(e,t){return e.tag===6?!1:(e=Xe(e),oA(e,t))}qn.prototype.focusLast=function(e){var t=[];Rn(this._fragmentFiber.child,!0,sg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!VS(t[n],e);n--);};function sg(e,t){return t.push(e),!1}qn.prototype.blur=function(){var e=qa(this._fragmentFiber);e!==null&&(e=Xe(e),e=Rl(e).activeElement,e!==null&&Rn(this._fragmentFiber.child,!1,KE,e,void 0,void 0))};function KE(e,t){return e.tag===6?!1:(e=Xe(e),e===t||e.contains(t)?(t.blur(),!0):!1)}qn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Rn(this._fragmentFiber.child,!1,QE,e,void 0,void 0)};function QE(e,t){return e.tag===6||(e=Xe(e),t.observe(e)),!1}qn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Rn(this._fragmentFiber.child,!1,jE,e,void 0,void 0);for(var n=t=0;n<yi.length;n++){var i=yi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):yi[t++]=i}yi.length=t}};function jE(e,t){return e.tag===6||(e=Xe(e),t.unobserve(e)),!1}var yi=[],$d=!1;function $E(e,t,n){yi.push({fragmentInstance:e,observer:t,instance:n}),$d||($d=!0,lA(function(){$d=!1;var i=yi;yi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}qn.prototype.getClientRects=function(){var e=[];return Rn(this._fragmentFiber.child,!1,tA,e,void 0,void 0),e};function tA(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Xe(e),t.push.apply(t,e.getClientRects());return!1}qn.prototype.getRootNode=function(e){var t=qa(this._fragmentFiber);return t===null?this:Xe(t).getRootNode(e)};qn.prototype.compareDocumentPosition=function(e){var t=qa(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Rn(this._fragmentFiber.child,!1,sg,n,void 0,void 0);var i=Xe(t);if(n.length===0){if(n=i,Sv(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=cy(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=Xe(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Xe(n[0]),s=Xe(n[n.length-1]);var a=Sv(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||eA(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function eA(e,t,n,i,s){var a=Da(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=qa(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=np(n,a,Mv),t===null?t=!1:(Rn(t,!0,N1,a,n),a=Tr,Tr=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=np(i,a,Mv),t===null?t=!1:(Rn(t,!0,U1,a,i),a=Tr,ep=Tr=null,t=a!==null)),t):!1}function k_(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}qn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(W(566));var t=[];Rn(this._fragmentFiber.child,!1,sg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=cy(this._fragmentFiber);if(i=n?i[1]||i[0]||qa(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=Xe(i),k_(e,n);return}if(i=Xe(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=Xe(s),k_(s,n)):Xe(s).scrollIntoView(e),i+=n?-1:1}};function nA(e,t){return e=Xe(e),GS(e,t),!1}function GS(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function kS(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,to(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<yi.length;o++){var l=yi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(yi[r++]=l)}yi.length=r,a.observe(e)}),GS(e,t))}function iA(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,to(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?$E(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function rm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":rm(n),$u(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function sA(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Bl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=ci(e.nextSibling),e===null)break}return null}function aA(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ci(e.nextSibling),e===null))return null;return e}function XS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ci(e.nextSibling),e===null))return null;return e}function om(e){return e.data==="$?"||e.data==="$~"}function ag(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function rA(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function ci(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var lm=null;function X_(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return ci(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function q_(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function oA(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function lA(e){F_(function(){F_(function(t){return e(t)})})}function qS(e,t,n){switch(t=Rl(n),e){case"html":if(e=t.documentElement,!e)throw Error(W(452));return e;case"head":if(e=t.head,!e)throw Error(W(453));return e;case"body":if(e=t.body,!e)throw Error(W(454));return e;default:throw Error(W(451))}}function WS(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&ce(e,t,i,null,zE,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Fi&&(e.onclick=null),$u(e)}function tp(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);$u(e)}var ui=new Map,W_=new Set;function Dl(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ms=se.d;se.d={f:cA,r:uA,D:hA,C:fA,L:dA,m:pA,X:gA,S:mA,M:vA};function cA(){var e=ms.f(),t=dh();return e||t}function uA(e){var t=ro(e);t!==null&&t.tag===5&&t.type==="form"?Dx(t):ms.r(e)}var uo=typeof document>"u"?null:document;function YS(e,t,n){var i=uo;if(i&&typeof t=="string"&&t){var s=ri(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),W_.has(s)||(W_.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),rn(t,"link",e),Qe(t),i.head.appendChild(t)))}}function hA(e){ms.D(e),YS("dns-prefetch",e,null)}function fA(e,t){ms.C(e,t),YS("preconnect",e,t)}function dA(e,t,n){ms.L(e,t,n);var i=uo;if(i&&e&&t){var s='link[rel="preload"][as="'+ri(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+ri(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+ri(n.imageSizes)+'"]')):s+='[href="'+ri(e)+'"]';var a=s;switch(t){case"style":a=eo(e);break;case"script":a=ho(e)}if(!(ui.has(a)||(e=ve({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ui.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Xl(a))||t==="script"&&i.querySelector(ql(a))))){var r=i.createElement("link");rn(r,"link",e),t==="style"&&(r[wu]=!0,r.onload=r.onerror=function(){My(r)}),Qe(r),i.head.appendChild(r)}}}function pA(e,t){ms.m(e,t);var n=uo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+ri(i)+'"][href="'+ri(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=ho(e)}if(!ui.has(a)&&(e=ve({rel:"modulepreload",href:e},t),ui.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ql(a)))return}i=n.createElement("link"),rn(i,"link",e),Qe(i),n.head.appendChild(i)}}}function mA(e,t,n){ms.S(e,t,n);var i=uo;if(i&&e){var s=Pr(i).hoistableStyles,a=eo(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Xl(a)))o.loading=5;else{e=ve({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ui.get(a))&&rg(e,n);var l=r=i.createElement("link");Qe(l),rn(l,"link",e),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,_u(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function gA(e,t){ms.X(e,t);var n=uo;if(n&&e){var i=Pr(n).hoistableScripts,s=ho(e),a=i.get(s);a||(a=n.querySelector(ql(s)),a||(e=ve({src:e,async:!0},t),(t=ui.get(s))&&og(e,t),a=n.createElement("script"),Qe(a),rn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function vA(e,t){ms.M(e,t);var n=uo;if(n&&e){var i=Pr(n).hoistableScripts,s=ho(e),a=i.get(s);a||(a=n.querySelector(ql(s)),a||(e=ve({src:e,async:!0,type:"module"},t),(t=ui.get(s))&&og(e,t),a=n.createElement("script"),Qe(a),rn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Y_(e,t,n,i){var s=(s=Xs.current)?Dl(s):null;if(!s)throw Error(W(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=eo(n.href),t=Pr(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=eo(n.href);var a=Pr(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Xl(e)))?a._p||(r.instance=a,r.state.loading=5):(a=ui.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ui.set(e,a)),_A(s,e,a,r.state))),t&&i===null)throw Error(W(528,""));return r}if(t&&i!==null)throw Error(W(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=ho(n),t=Pr(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(W(444,e))}}function eo(e){return'href="'+ri(e)+'"'}function Xl(e){return'link[rel="stylesheet"]['+e+"]"}function ZS(e){return ve({},e,{"data-precedence":e.precedence,precedence:null})}function _A(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[wu]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[wu]=!0,t.onload=t.onerror=My.bind(null,t),rn(t,"link",n),Qe(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function ho(e){return'[src="'+ri(e)+'"]'}function ql(e){return"script[async]"+e}function Z_(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ri(n.href)+'"]');if(i)return t.instance=i,Qe(i),i;var s=ve({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Qe(i),rn(i,"style",s),_u(i,n.precedence,e),t.instance=i;case"stylesheet":s=eo(n.href);var a=e.querySelector(Xl(s));if(a)return t.state.loading|=4,t.instance=a,Qe(a),a;i=ZS(n),(s=ui.get(s))&&rg(i,s),a=(e.ownerDocument||e).createElement("link"),Qe(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),rn(a,"link",i),t.state.loading|=4,_u(a,n.precedence,e),t.instance=a;case"script":return a=ho(n.src),(s=e.querySelector(ql(a)))?(t.instance=s,Qe(s),s):(i=n,(s=ui.get(a))&&(i=ve({},n),og(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),Qe(s),rn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(W(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,_u(i,n.precedence,e));return t.instance}function _u(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function rg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function og(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var yu=null;function J_(e,t,n){if(yu===null){var i=new Map,s=yu=new Map;s.set(n,i)}else s=yu,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Bl]||a[en]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function cm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function yA(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function K_(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function JS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function KS(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Q_(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=KS(t),e.suspenseyImages.push(t)),e=MA.bind(e),t.decode().then(e,e))}function xA(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=eo(i.href),a=t.querySelector(Xl(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Nl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Qe(a);return}a=t.ownerDocument||t,i=ZS(i),(s=ui.get(s))&&rg(i,s),a=a.createElement("link"),Qe(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),rn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Nl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var xu=0;function SA(e,t){return e.stylesheets&&e.count===0&&Su(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Su(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&xu===0&&(xu=62500*FE());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Su(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>xu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function QS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Su(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Nl(){this.count--,QS(this)}function MA(){this.imgCount--,QS(this)}var Ku=null;function Su(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ku=new Map,t.forEach(bA,e),Ku=null,Nl.call(e))}function bA(e,t){if(!(t.state.loading&4)){var n=Ku.get(e);if(n)var i=n.get(null);else{n=new Map,Ku.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Nl.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var no={$$typeof:Bi,Provider:null,Consumer:null,_currentValue:Ua,_currentValue2:Ua,_threadCount:0};function TA(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Cd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Cd(0),this.hiddenUpdates=Cd(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function jS(e,t,n,i,s,a,r,o,l,c,h,d){return e=new TA(e,t,n,r,l,c,h,d,o),t=1,a===!0&&(t|=24),a=wn(3,null,null,t),e.current=a,a.stateNode=e,t=wm(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Dm(a),e}function $S(e){return e?(e=Ur,e):Ur}function tM(e,t,n,i,s,a){s=$S(s),i.context===null?i.context=s:i.pendingContext=s,i=Ws(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Ys(e,i,t),n!==null&&(Cn(n,e,t),cl(n,e,t))}function j_(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function lg(e,t){j_(e,t),(e=e.alternate)&&j_(e,t)}function eM(e){if(e.tag===13||e.tag===31){var t=Za(e,67108864);t!==null&&Cn(t,e,67108864),lg(e,67108864)}}function $_(e){if(e.tag===13||e.tag===31){var t=kn();t=mm(t);var n=Za(e,t);n!==null&&Cn(n,e,t),lg(e,t)}}var io=!0;function EA(e,t,n,i){var s=Lt.T;Lt.T=null;var a=se.p;try{se.p=2,cg(e,t,n,i)}finally{se.p=a,Lt.T=s}}function AA(e,t,n,i){var s=Lt.T;Lt.T=null;var a=se.p;try{se.p=8,cg(e,t,n,i)}finally{se.p=a,Lt.T=s}}function cg(e,t,n,i){if(io){var s=um(i);if(s===null)Qd(e,t,i,Qu,n),ty(e,i);else if(CA(s,e,t,n,i))i.stopPropagation();else if(ty(e,i),t&4&&-1<wA.indexOf(e)){for(;s!==null;){var a=ro(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=wa(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Gn(r);o.entanglements[1]|=l,r&=~l}Wi(a),(ie&6)===0&&(qu=Hn()+500,kl(0,!1))}}break;case 31:case 13:o=Za(a,2),o!==null&&Cn(o,a,2),dh(),lg(a,2)}if(a=um(i),a===null&&Qd(e,t,i,Qu,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Qd(e,t,i,null,n)}}function um(e){return e=_m(e),ug(e)}var Qu=null;function ug(e){if(Qu=null,e=Da(e),e!==null){var t=Ol(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=ry(t),e!==null)return e;e=null}else if(n===31){if(e=oy(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Qu=e,null}function nM(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(V1()){case dy:return 2;case py:return 8;case Au:case G1:return 32;case my:return 268435456;default:return 32}default:return 32}}var hm=!1,Qs=null,js=null,$s=null,Ul=new Map,Ll=new Map,zs=[],wA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ty(e,t){switch(e){case"focusin":case"focusout":Qs=null;break;case"dragenter":case"dragleave":js=null;break;case"mouseover":case"mouseout":$s=null;break;case"pointerover":case"pointerout":Ul.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ll.delete(t.pointerId)}}function jo(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=ro(t),t!==null&&eM(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function CA(e,t,n,i,s){switch(t){case"focusin":return Qs=jo(Qs,e,t,n,i,s),!0;case"dragenter":return js=jo(js,e,t,n,i,s),!0;case"mouseover":return $s=jo($s,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return Ul.set(a,jo(Ul.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Ll.set(a,jo(Ll.get(a)||null,e,t,n,i,s)),!0}return!1}function iM(e){var t=Da(e.target);if(t!==null){var n=Ol(t);if(n!==null){if(t=n.tag,t===13){if(t=ry(n),t!==null){e.blockedOn=t,Av(e.priority,function(){$_(n)});return}}else if(t===31){if(t=oy(n),t!==null){e.blockedOn=t,Av(e.priority,function(){$_(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Mu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=um(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);pp=i,n.target.dispatchEvent(i),pp=null}else return t=ro(n),t!==null&&eM(t),e.blockedOn=n,!1;t.shift()}return!0}function ey(e,t,n){Mu(e)&&n.delete(t)}function RA(){hm=!1,Qs!==null&&Mu(Qs)&&(Qs=null),js!==null&&Mu(js)&&(js=null),$s!==null&&Mu($s)&&($s=null),Ul.forEach(ey),Ll.forEach(ey)}function nu(e,t){e.blockedOn===t&&(e.blockedOn=null,hm||(hm=!0,qe.unstable_scheduleCallback(qe.unstable_NormalPriority,RA)))}var iu=null;function ny(e){iu!==e&&(iu=e,qe.unstable_scheduleCallback(qe.unstable_NormalPriority,function(){iu===e&&(iu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(ug(i||n)===null)continue;break}var a=ro(n);a!==null&&(e.splice(t,3),t-=3,Dp(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function so(e){function t(l){return nu(l,e)}Qs!==null&&nu(Qs,e),js!==null&&nu(js,e),$s!==null&&nu($s,e),Ul.forEach(t),Ll.forEach(t);for(var n=0;n<zs.length;n++){var i=zs[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<zs.length&&(n=zs[0],n.blockedOn===null);)iM(n),n.blockedOn===null&&zs.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Dn]||null;if(typeof a=="function")r||ny(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Dn]||null)o=r.formAction;else if(ug(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),ny(n)}}}function sM(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function hg(e){this._internalRoot=e}gh.prototype.render=hg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(W(409));var n=t.current,i=kn();tM(n,i,e,t,null,null)};gh.prototype.unmount=hg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;tM(e.current,2,null,e,null,null),dh(),t[ao]=null}};function gh(e){this._internalRoot=e}gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Sy();e={blockedOn:null,target:e,priority:t};for(var n=0;n<zs.length&&t!==0&&t<zs[n].priority;n++);zs.splice(n,0,e),n===0&&iM(e)}};var iy=sy.version;if(iy!=="19.3.1")throw Error(W(527,iy,"19.3.1"));se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(W(188)):(e=Object.keys(e).join(","),Error(W(268,e)));return e=D1(t),e=e!==null?ly(e):null,e=e===null?null:e.stateNode,e};var DA={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Lt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&($o=__REACT_DEVTOOLS_GLOBAL_HOOK__,!$o.isDisabled&&$o.supportsFiber))try{Il=$o.inject(DA),Vn=$o}catch{}var $o;vh.createRoot=function(e,t){if(!ay(e))throw Error(W(299));var n=!1,i="",s=Bx,a=Fx,r=Hx;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=jS(e,1,!1,null,null,n,i,null,s,a,r,sM),e[ao]=t.current,ng(e),new hg(t)};vh.hydrateRoot=function(e,t,n){if(!ay(e))throw Error(W(299));var i=!1,s="",a=Bx,r=Fx,o=Hx,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=jS(e,1,!0,t,n??null,i,s,l,a,r,o,sM),t.context=$S(null),n=t.current,i=kn(),i=mm(i),s=Ws(i),s.callback=null,Ys(n,s,i),n=i,t.current.lanes=n,zl(t,n),Wi(t),e[ao]=t.current,ng(e),new gh(t)};vh.version="19.3.1"});var lM=Rs((sD,oM)=>{"use strict";function rM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rM)}catch(e){console.error(e)}}rM(),oM.exports=aM()});function I0(){return new DOMException("Stopped","AbortError")}function P0(e,t){e.getFloatTimeDomainData(t);let n=0;for(let i of t)n+=i*i;return Math.sqrt(n/t.length)}async function z0(e,t,n){let i={"X-Hirenza":"1"};t instanceof FormData||(i["Content-Type"]="application/json",t=JSON.stringify(t));let s=await fetch(e,{method:"POST",headers:i,body:t,signal:n});if(!s.ok){let a=await s.json().catch(()=>null);throw Error(typeof a?.detail=="string"?a.detail:"Speech unavailable. Retry or type instead.")}return s}async function B0({ctx:e,url:t,index:n,voice:i,speed:s,signal:a,meter:r,mode:o,cache:l}){if(await e.resume(),e.state!=="running")throw Error("Tap Read aloud to enable sound.");let c=1;for(let h=0;h<c;h++){a.throwIfAborted(),o("Preparing voice");let d=[t,n,i,h].join(":");if(!l.has(d)){let v=await z0(t+"/speech",{index:n,part:h,voice:i},a),x=await e.decodeAudioData(await v.arrayBuffer());a.throwIfAborted(),l.set(d,{buffer:x,count:Number(v.headers.get("X-Parts"))||1})}let{buffer:f,count:p}=l.get(d);c=p,await H0({ctx:e,buffer:f,speed:s,meter:r,signal:a,mode:o})}}var Nc;async function F0({prompt:e,ctx:t,signal:n,meter:i,mode:s,speed:a}){if(await t.resume(),t.state!=="running")throw Error("Sound blocked");if(Nc||(Nc=await(await fetch("/assets/voices.json",{signal:n})).json()),!Object.hasOwn(Nc,e))throw Error("No matching prompt");let r=Uint8Array.from(atob(Nc[e]),l=>l.charCodeAt(0)),o=await t.decodeAudioData(r.buffer);await H0({ctx:t,buffer:o,speed:a,meter:i,signal:n,mode:s})}function H0({ctx:e,buffer:t,speed:n,meter:i,signal:s,mode:a}){return s.throwIfAborted(),new Promise((r,o)=>{let l=e.createBufferSource(),c=e.createAnalyser();l.buffer=t,l.playbackRate.value=n,c.fftSize=1024,l.connect(c).connect(e.destination);let h=new Float32Array(c.fftSize),d=setInterval(()=>{i.current=Math.min(1,P0(c,h)*7)},25);function f(){clearInterval(d),i.current=0,l.onended=null,l.disconnect(),c.disconnect(),s.removeEventListener("abort",p)}function p(){l.stop(),f(),o(I0())}s.addEventListener("abort",p,{once:!0}),l.onended=()=>{f(),r()},l.start(),a("Speaking")})}async function V0({ctx:e,url:t,index:n,signal:i,meter:s,mode:a,finish:r}){if(await e.resume(),e.state!=="running")throw Error("Tap Dictate to enable the microphone.");i.throwIfAborted(),a("Opening mic");let o=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0},video:!1}),l,c,h=()=>{o.getTracks().forEach(v=>v.stop()),l?.disconnect(),c?.disconnect(),s.current=0},d;try{i.throwIfAborted(),l=e.createMediaStreamSource(o),c=e.createAnalyser(),c.fftSize=2048,l.connect(c);let v=new Float32Array(c.fftSize),x=["audio/webm;codecs=opus","audio/mp4","audio/ogg;codecs=opus"].find(u=>MediaRecorder.isTypeSupported(u));if(!x)throw Error("No supported recording format. Use device dictation.");let g=new MediaRecorder(o,{mimeType:x,audioBitsPerSecond:64e3});d=await new Promise((u,m)=>{let _=[],y=0,E=0,A=0,w=!1,D=performance.now(),b=setInterval(()=>{let O=P0(c,v),F=performance.now();s.current=Math.min(1,O*6),O>.018&&(A+=50,E=F),F-D>12e4||y>32e5||A>=250&&F-E>2300?U():A<250&&F-D>12e3&&U(Error("No speech detected. Check your microphone and retry."))},50);function S(){U(I0())}function U(O){w||(w=!0,clearInterval(b),r.current=null,i.removeEventListener("abort",S),g.state!=="inactive"&&g.stop(),h(),O?m(O):A<250&&m(Error("No clear speech detected. Try again.")))}r.current=()=>U(),i.addEventListener("abort",S,{once:!0}),g.ondataavailable=O=>{_.push(O.data),y+=O.data.size},g.onstop=()=>{U(),u(new Blob(_,{type:x}))},g.onerror=()=>U(Error("Recording interrupted. Try again."));try{g.start(500),a("Listening")}catch(O){U(O)}})}finally{h()}i.throwIfAborted(),a("Transcribing");let f=new FormData;return f.append("file",d,"voice"),(await(await z0(t+"/transcript?index="+n,f,i)).json()).text}var C=ld(ko()),Zb=ld(lM());var jn=ld(ko());var CM=0,Xg=1,RM=2;var qg=1,DM=2,Ji=3,bs=0,Mn=1,Ki=2,As=0,er=1,Wg=2,Yg=3,Zg=4,NM=5,ma=100,UM=101,LM=102,OM=103,IM=104,PM=200,zM=201,BM=202,FM=203,zh=204,Bh=205,HM=206,VM=207,GM=208,kM=209,XM=210,qM=211,WM=212,YM=213,ZM=214,cf=0,uf=1,hf=2,nr=3,ff=4,df=5,pf=6,mf=7,Jg=0,JM=1,KM=2,ws=0,QM=1,jM=2,$M=3,tb=4,eb=5,nb=6,ib=7;var Kg=300,rr=301,or=302,gf=303,vf=304,yc=306,Fh=1e3,pa=1001,Hh=1002,fi=1003,sb=1004;var xc=1005;var Ai=1006,_f=1007;var Sa=1008;var Ri=1009,Qg=1010,jg=1011,Oo=1012,yf=1013,Ma=1014,Qi=1015,Io=1016,xf=1017,Sf=1018,Po=1020,$g=35902,t0=35899,e0=1021,n0=1022,pi=1023,Ao=1026,zo=1027,i0=1028,Mf=1029,s0=1030,bf=1031;var Tf=1033,Sc=33776,Mc=33777,bc=33778,Tc=33779,Ef=35840,Af=35841,wf=35842,Cf=35843,Rf=36196,Df=37492,Nf=37496,Uf=37808,Lf=37809,Of=37810,If=37811,Pf=37812,zf=37813,Bf=37814,Ff=37815,Hf=37816,Vf=37817,Gf=37818,kf=37819,Xf=37820,qf=37821,Wf=36492,Yf=36494,Zf=36495,Jf=36283,Kf=36284,Qf=36285,jf=36286;var Ql=2300,Vh=2301,Ph=2302,Pg=2400,zg=2401,Bg=2402;var ab=3200,rb=3201;var a0=0,ob=1,Cs="",Zn="srgb",ir="srgb-linear",jl="linear",he="srgb";var tr=7680;var Fg=519,lb=512,cb=513,ub=514,r0=515,hb=516,fb=517,db=518,pb=519,Hg=35044;var o0="300 es",Ei=2e3,$l=2001;var Ts=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fg=Math.PI/180,Gh=180/Math.PI;function Ec(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[e&255]+hn[e>>8&255]+hn[e>>16&255]+hn[e>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function Qt(e,t,n){return Math.max(t,Math.min(n,e))}function NA(e,t){return(e%t+t)%t}function dg(e,t,n){return(1-n)*e+n*t}function Wl(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Nn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Kt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Qt(this.x,t.x,n.x),this.y=Qt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Qt(this.x,t,n),this.y=Qt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Es=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=a[r+0],p=a[r+1],v=a[r+2],x=a[r+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d;return}if(o===1){t[n+0]=f,t[n+1]=p,t[n+2]=v,t[n+3]=x;return}if(d!==x||l!==f||c!==p||h!==v){let g=1-o,u=l*f+c*p+h*v+d*x,m=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let E=Math.sqrt(_),A=Math.atan2(E,u*m);g=Math.sin(g*A)/E,o=Math.sin(o*A)/E}let y=o*m;if(l=l*g+f*y,c=c*g+p*y,h=h*g+v*y,d=d*g+x*y,g===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[r],f=a[r+1],p=a[r+2],v=a[r+3];return t[n]=o*v+h*d+l*p-c*f,t[n+1]=l*v+h*f+c*d-o*p,t[n+2]=c*v+h*p+o*f-l*d,t[n+3]=h*v-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(a/2),f=l(i/2),p=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"YXZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"ZXY":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"ZYX":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"YZX":this._x=f*h*d+c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d-f*p*v;break;case"XZY":this._x=f*h*d-c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*r+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*a+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(cM.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(cM.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),h=2*(o*n-a*s),d=2*(a*i-r*n);return this.x=n+l*c+r*d-o*h,this.y=i+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Qt(this.x,t.x,n.x),this.y=Qt(this.y,t.y,n.y),this.z=Qt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Qt(this.x,t,n),this.y=Qt(this.y,t,n),this.z=Qt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pg.copy(this).projectOnVector(t),this.sub(pg)}reflect(t){return this.sub(pg.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pg=new z,cM=new Es,Ft=class e{constructor(t,n,i,s,a,r,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=n,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],p=i[5],v=i[8],x=s[0],g=s[3],u=s[6],m=s[1],_=s[4],y=s[7],E=s[2],A=s[5],w=s[8];return a[0]=r*x+o*m+l*E,a[3]=r*g+o*_+l*A,a[6]=r*u+o*y+l*w,a[1]=c*x+h*m+d*E,a[4]=c*g+h*_+d*A,a[7]=c*u+h*y+d*w,a[2]=f*x+p*m+v*E,a[5]=f*g+p*_+v*A,a[8]=f*u+p*y+v*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*r*h-n*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,f=o*l-h*a,p=c*a-r*l,v=n*d+i*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=d*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*r)*x,t[3]=f*x,t[4]=(h*n-s*l)*x,t[5]=(s*a-o*n)*x,t[6]=p*x,t[7]=(i*l-c*n)*x,t[8]=(r*n-i*a)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(mg.makeScale(t,n)),this}rotate(t){return this.premultiply(mg.makeRotation(-t)),this}translate(t,n){return this.premultiply(mg.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mg=new Ft;function l0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function tc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function mb(){let e=tc("canvas");return e.style.display="block",e}var uM={};function wo(e){e in uM||(uM[e]=!0,console.warn(e))}function gb(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var hM=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fM=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function UA(){let e={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===he&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===he&&(s.r=Eo(s.r),s.g=Eo(s.g),s.b=Eo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?jl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ir]:{primaries:t,whitePoint:i,transfer:jl,toXYZ:hM,fromXYZ:fM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:t,whitePoint:i,transfer:he,toXYZ:hM,fromXYZ:fM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),e}var te=UA();function Ms(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Eo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var fo,kh=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fo===void 0&&(fo=tc("canvas")),fo.width=t.width,fo.height=t.height;let s=fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=tc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ms(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ms(n[i]/255)*255):n[i]=Ms(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},LA=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:LA++}),this.uuid=Ec(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(gg(s[r].image)):a.push(gg(s[r]))}else a=gg(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function gg(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?kh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var OA=0,vg=new z,Kn=class e extends Ts{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=pa,s=pa,a=Ai,r=Sa,o=pi,l=Ri,c=e.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OA++}),this.uuid=Ec(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vg).x}get height(){return this.source.getSize(vg).y}get depth(){return this.source.getSize(vg).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fh:t.x=t.x-Math.floor(t.x);break;case pa:t.x=t.x<0?0:1;break;case Hh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fh:t.y=t.y-Math.floor(t.y);break;case pa:t.y=t.y<0?0:1;break;case Hh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Kg;Kn.DEFAULT_ANISOTROPY=1;var Ne=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],v=l[9],x=l[2],g=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(p+1)/2,E=(u+1)/2,A=(h+f)/4,w=(d+x)/4,D=(v+g)/4;return _>y&&_>E?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=A/i,a=w/i):y>E?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=A/s,a=D/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=w/a,s=D/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-v)*(g-v)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(d-x)/m,this.z=(f-h)/m,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Qt(this.x,t.x,n.x),this.y=Qt(this.y,t.y,n.y),this.z=Qt(this.z,t.z,n.z),this.w=Qt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Qt(this.x,t,n),this.y=Qt(this.y,t,n),this.z=Qt(this.z,t,n),this.w=Qt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xh=class extends Ts{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ne(0,0,t,n),this.scissorTest=!1,this.viewport=new Ne(0,0,t,n);let s={width:t,height:n,depth:i.depth},a=new Kn(s);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Co(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends Xh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},ec=class extends Kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qh=class extends Kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class{constructor(t=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Mi):Mi.fromBufferAttribute(a,r),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_h.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_h.copy(i.boundingBox)),_h.applyMatrix4(t.matrixWorld),this.union(_h)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yl),yh.subVectors(this.max,Yl),po.subVectors(t.a,Yl),mo.subVectors(t.b,Yl),go.subVectors(t.c,Yl),oa.subVectors(mo,po),la.subVectors(go,mo),Ka.subVectors(po,go);let n=[0,-oa.z,oa.y,0,-la.z,la.y,0,-Ka.z,Ka.y,oa.z,0,-oa.x,la.z,0,-la.x,Ka.z,0,-Ka.x,-oa.y,oa.x,0,-la.y,la.x,0,-Ka.y,Ka.x,0];return!_g(n,po,mo,go,yh)||(n=[1,0,0,0,1,0,0,0,1],!_g(n,po,mo,go,yh))?!1:(xh.crossVectors(oa,la),n=[xh.x,xh.y,xh.z],_g(n,po,mo,go,yh))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new z,new z,new z,new z,new z,new z,new z,new z],Mi=new z,_h=new ga,po=new z,mo=new z,go=new z,oa=new z,la=new z,Ka=new z,Yl=new z,yh=new z,xh=new z,Qa=new z;function _g(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Qa.fromArray(e,a);let o=s.x*Math.abs(Qa.x)+s.y*Math.abs(Qa.y)+s.z*Math.abs(Qa.z),l=t.dot(Qa),c=n.dot(Qa),h=i.dot(Qa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var IA=new ga,Zl=new z,yg=new z,Ro=class{constructor(t=new z,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):IA.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zl.subVectors(t,this.center);let n=Zl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Zl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yg.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zl.copy(t.center).add(yg)),this.expandByPoint(Zl.copy(t.center).sub(yg))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vs=new z,xg=new z,Sh=new z,ca=new z,Sg=new z,Mh=new z,Mg=new z,Wh=class{constructor(t=new z,n=new z(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=vs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,n),vs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){xg.copy(t).add(n).multiplyScalar(.5),Sh.copy(n).sub(t).normalize(),ca.copy(this.origin).sub(xg);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Sh),o=ca.dot(this.direction),l=-ca.dot(Sh),c=ca.lengthSq(),h=Math.abs(1-r*r),d,f,p,v;if(h>0)if(d=r*l-o,f=r*o-l,v=a*h,d>=0)if(f>=-v)if(f<=v){let x=1/h;d*=x,f*=x,p=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xg).addScaledVector(Sh,f),p}intersectSphere(t,n){vs.subVectors(t.center,this.origin);let i=vs.dot(this.direction),s=vs.dot(vs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,n,i,s,a){Sg.subVectors(n,t),Mh.subVectors(i,t),Mg.crossVectors(Sg,Mh);let r=this.direction.dot(Mg),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;ca.subVectors(this.origin,t);let l=o*this.direction.dot(Mh.crossVectors(ca,Mh));if(l<0)return null;let c=o*this.direction.dot(Sg.cross(ca));if(c<0||l+c>r)return null;let h=-o*ca.dot(Mg);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class e{constructor(t,n,i,s,a,r,o,l,c,h,d,f,p,v,x,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,h,d,f,p,v,x,g)}set(t,n,i,s,a,r,o,l,c,h,d,f,p,v,x,g){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=v,u[11]=x,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/vo.setFromMatrixColumn(t,0).length(),a=1/vo.setFromMatrixColumn(t,1).length(),r=1/vo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let f=r*h,p=r*d,v=o*h,x=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=p+v*c,n[5]=f-x*c,n[9]=-o*l,n[2]=x-f*c,n[6]=v+p*c,n[10]=r*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,v=c*h,x=c*d;n[0]=f+x*o,n[4]=v*o-p,n[8]=r*c,n[1]=r*d,n[5]=r*h,n[9]=-o,n[2]=p*o-v,n[6]=x+f*o,n[10]=r*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,v=c*h,x=c*d;n[0]=f-x*o,n[4]=-r*d,n[8]=v+p*o,n[1]=p+v*o,n[5]=r*h,n[9]=x-f*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let f=r*h,p=r*d,v=o*h,x=o*d;n[0]=l*h,n[4]=v*c-p,n[8]=f*c+x,n[1]=l*d,n[5]=x*c+f,n[9]=p*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let f=r*l,p=r*c,v=o*l,x=o*c;n[0]=l*h,n[4]=x-f*d,n[8]=v*d+p,n[1]=d,n[5]=r*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*d+v,n[10]=f-x*d}else if(t.order==="XZY"){let f=r*l,p=r*c,v=o*l,x=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=f*d+x,n[5]=r*h,n[9]=p*d-v,n[2]=v*d-p,n[6]=o*h,n[10]=x*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(PA,t,zA)}lookAt(t,n,i){let s=this.elements;return Wn.subVectors(t,n),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ua.crossVectors(i,Wn),ua.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ua.crossVectors(i,Wn)),ua.normalize(),bh.crossVectors(Wn,ua),s[0]=ua.x,s[4]=bh.x,s[8]=Wn.x,s[1]=ua.y,s[5]=bh.y,s[9]=Wn.y,s[2]=ua.z,s[6]=bh.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],p=i[13],v=i[2],x=i[6],g=i[10],u=i[14],m=i[3],_=i[7],y=i[11],E=i[15],A=s[0],w=s[4],D=s[8],b=s[12],S=s[1],U=s[5],O=s[9],F=s[13],k=s[2],Z=s[6],X=s[10],$=s[14],G=s[3],at=s[7],dt=s[11],mt=s[15];return a[0]=r*A+o*S+l*k+c*G,a[4]=r*w+o*U+l*Z+c*at,a[8]=r*D+o*O+l*X+c*dt,a[12]=r*b+o*F+l*$+c*mt,a[1]=h*A+d*S+f*k+p*G,a[5]=h*w+d*U+f*Z+p*at,a[9]=h*D+d*O+f*X+p*dt,a[13]=h*b+d*F+f*$+p*mt,a[2]=v*A+x*S+g*k+u*G,a[6]=v*w+x*U+g*Z+u*at,a[10]=v*D+x*O+g*X+u*dt,a[14]=v*b+x*F+g*$+u*mt,a[3]=m*A+_*S+y*k+E*G,a[7]=m*w+_*U+y*Z+E*at,a[11]=m*D+_*O+y*X+E*dt,a[15]=m*b+_*F+y*$+E*mt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],v=t[3],x=t[7],g=t[11],u=t[15];return v*(+a*l*d-s*c*d-a*o*f+i*c*f+s*o*p-i*l*p)+x*(+n*l*p-n*c*f+a*r*f-s*r*p+s*c*h-a*l*h)+g*(+n*c*d-n*o*p-a*r*d+i*r*p+a*o*h-i*c*h)+u*(-s*o*h-n*l*d+n*o*f+s*r*d-i*r*f+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],v=t[12],x=t[13],g=t[14],u=t[15],m=d*g*c-x*f*c+x*l*p-o*g*p-d*l*u+o*f*u,_=v*f*c-h*g*c-v*l*p+r*g*p+h*l*u-r*f*u,y=h*x*c-v*d*c+v*o*p-r*x*p-h*o*u+r*d*u,E=v*d*l-h*x*l-v*o*f+r*x*f+h*o*g-r*d*g,A=n*m+i*_+s*y+a*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return t[0]=m*w,t[1]=(x*f*a-d*g*a-x*s*p+i*g*p+d*s*u-i*f*u)*w,t[2]=(o*g*a-x*l*a+x*s*c-i*g*c-o*s*u+i*l*u)*w,t[3]=(d*l*a-o*f*a-d*s*c+i*f*c+o*s*p-i*l*p)*w,t[4]=_*w,t[5]=(h*g*a-v*f*a+v*s*p-n*g*p-h*s*u+n*f*u)*w,t[6]=(v*l*a-r*g*a-v*s*c+n*g*c+r*s*u-n*l*u)*w,t[7]=(r*f*a-h*l*a+h*s*c-n*f*c-r*s*p+n*l*p)*w,t[8]=y*w,t[9]=(v*d*a-h*x*a-v*i*p+n*x*p+h*i*u-n*d*u)*w,t[10]=(r*x*a-v*o*a+v*i*c-n*x*c-r*i*u+n*o*u)*w,t[11]=(h*o*a-r*d*a-h*i*c+n*d*c+r*i*p-n*o*p)*w,t[12]=E*w,t[13]=(h*x*s-v*d*s+v*i*f-n*x*f-h*i*g+n*d*g)*w,t[14]=(v*o*s-r*x*s-v*i*l+n*x*l+r*i*g-n*o*g)*w,t[15]=(r*d*s-h*o*s+h*i*l-n*d*l-r*i*f+n*o*f)*w,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,h=r+r,d=o+o,f=a*c,p=a*h,v=a*d,x=r*h,g=r*d,u=o*d,m=l*c,_=l*h,y=l*d,E=i.x,A=i.y,w=i.z;return s[0]=(1-(x+u))*E,s[1]=(p+y)*E,s[2]=(v-_)*E,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+u))*A,s[6]=(g+m)*A,s[7]=0,s[8]=(v+_)*w,s[9]=(g-m)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,a=vo.set(s[0],s[1],s[2]).length(),r=vo.set(s[4],s[5],s[6]).length(),o=vo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);let c=1/a,h=1/r,d=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,n.setFromRotationMatrix(bi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,n,i,s,a,r,o=Ei,l=!1){let c=this.elements,h=2*a/(n-t),d=2*a/(i-s),f=(n+t)/(n-t),p=(i+s)/(i-s),v,x;if(l)v=a/(r-a),x=r*a/(r-a);else if(o===Ei)v=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===$l)v=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ei,l=!1){let c=this.elements,h=2/(n-t),d=2/(i-s),f=-(n+t)/(n-t),p=-(i+s)/(i-s),v,x;if(l)v=1/(r-a),x=r/(r-a);else if(o===Ei)v=-2/(r-a),x=-(r+a)/(r-a);else if(o===$l)v=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},vo=new z,bi=new Be,PA=new z(0,0,0),zA=new z(1,1,1),ua=new z,bh=new z,Wn=new z,dM=new Be,pM=new Es,wi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return dM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dM,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return pM.setFromEuler(this),this.setFromQuaternion(pM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var nc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},BA=0,mM=new z,_o=new Es,_s=new Be,Th=new z,Jl=new z,FA=new z,HA=new Es,gM=new z(1,0,0),vM=new z(0,1,0),_M=new z(0,0,1),yM={type:"added"},VA={type:"removed"},yo={type:"childadded",child:null},bg={type:"childremoved",child:null},pn=class e extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BA++}),this.uuid=Ec(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new wi,i=new Es,s=new z(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ft}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return _o.setFromAxisAngle(t,n),this.quaternion.multiply(_o),this}rotateOnWorldAxis(t,n){return _o.setFromAxisAngle(t,n),this.quaternion.premultiply(_o),this}rotateX(t){return this.rotateOnAxis(gM,t)}rotateY(t){return this.rotateOnAxis(vM,t)}rotateZ(t){return this.rotateOnAxis(_M,t)}translateOnAxis(t,n){return mM.copy(t).applyQuaternion(this.quaternion),this.position.add(mM.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(gM,t)}translateY(t){return this.translateOnAxis(vM,t)}translateZ(t){return this.translateOnAxis(_M,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Th.copy(t):Th.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Jl,Th,this.up):_s.lookAt(Th,Jl,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),_o.setFromRotationMatrix(_s),this.quaternion.premultiply(_o.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yM),yo.child=t,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(VA),bg.child=t,this.dispatchEvent(bg),bg.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yM),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,t,FA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jl,HA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),p=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new z(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new z,ys=new z,Tg=new z,xs=new z,xo=new z,So=new z,xM=new z,Eg=new z,Ag=new z,wg=new z,Cg=new Ne,Rg=new Ne,Dg=new Ne,da=class e{constructor(t=new z,n=new z,i=new z){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Ti.subVectors(t,n),s.cross(Ti);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Ti.subVectors(s,n),ys.subVectors(i,n),Tg.subVectors(t,n);let r=Ti.dot(Ti),o=Ti.dot(ys),l=Ti.dot(Tg),c=ys.dot(ys),h=ys.dot(Tg),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,v=(r*h-o*l)*f;return a.set(1-p-v,v,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,xs.x),l.addScaledVector(r,xs.y),l.addScaledVector(o,xs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Cg.setScalar(0),Rg.setScalar(0),Dg.setScalar(0),Cg.fromBufferAttribute(t,n),Rg.fromBufferAttribute(t,i),Dg.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Cg,a.x),r.addScaledVector(Rg,a.y),r.addScaledVector(Dg,a.z),r}static isFrontFacing(t,n,i,s){return Ti.subVectors(i,n),ys.subVectors(t,n),Ti.cross(ys).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Ti.cross(ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;xo.subVectors(s,i),So.subVectors(a,i),Eg.subVectors(t,i);let l=xo.dot(Eg),c=So.dot(Eg);if(l<=0&&c<=0)return n.copy(i);Ag.subVectors(t,s);let h=xo.dot(Ag),d=So.dot(Ag);if(h>=0&&d<=h)return n.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),n.copy(i).addScaledVector(xo,r);wg.subVectors(t,a);let p=xo.dot(wg),v=So.dot(wg);if(v>=0&&p<=v)return n.copy(a);let x=p*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(So,o);let g=h*v-p*d;if(g<=0&&d-h>=0&&p-v>=0)return xM.subVectors(a,s),o=(d-h)/(d-h+(p-v)),n.copy(s).addScaledVector(xM,o);let u=1/(g+x+f);return r=x*u,o=f*u,n.copy(i).addScaledVector(xo,r).addScaledVector(So,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ha={h:0,s:0,l:0},Eh={h:0,s:0,l:0};function Ng(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var jt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=te.workingColorSpace){return this.r=t,this.g=n,this.b=i,te.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=te.workingColorSpace){if(t=NA(t,1),n=Qt(n,0,1),i=Qt(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=Ng(r,a,t+1/3),this.g=Ng(r,a,t),this.b=Ng(r,a,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,n=Zn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Zn){let i=vb[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return te.workingToColorSpace(fn.copy(this),t),Math.round(Qt(fn.r*255,0,255))*65536+Math.round(Qt(fn.g*255,0,255))*256+Math.round(Qt(fn.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=te.workingColorSpace){te.workingToColorSpace(fn.copy(this),n);let i=fn.r,s=fn.g,a=fn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=te.workingColorSpace){return te.workingToColorSpace(fn.copy(this),n),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Zn){te.workingToColorSpace(fn.copy(this),t);let n=fn.r,i=fn.g,s=fn.b;return t!==Zn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ha),this.setHSL(ha.h+t,ha.s+n,ha.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ha),t.getHSL(Eh);let i=dg(ha.h,Eh.h,n),s=dg(ha.s,Eh.s,n),a=dg(ha.l,Eh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new jt;jt.NAMES=vb;var GA=0,va=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:GA++}),this.uuid=Ec(),this.name="",this.type="Material",this.blending=er,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Bh,this.blendEquation=ma,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(i.blending=this.blending),this.side!==bs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zh&&(i.blendSrc=this.blendSrc),this.blendDst!==Bh&&(i.blendDst=this.blendDst),this.blendEquation!==ma&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},sr=class extends va{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Jg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new z,Ah=new Kt,kA=0,Jn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kA++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Hg,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ah.fromBufferAttribute(this,n),Ah.applyMatrix3(t),this.setXY(n,Ah.x,Ah.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix3(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix4(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyNormalMatrix(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.transformDirection(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Wl(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Nn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Wl(n,this.array)),n}setX(t,n){return this.normalized&&(n=Nn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Wl(n,this.array)),n}setY(t,n){return this.normalized&&(n=Nn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Wl(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Nn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Wl(n,this.array)),n}setW(t,n){return this.normalized&&(n=Nn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Nn(n,this.array),i=Nn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Nn(n,this.array),i=Nn(i,this.array),s=Nn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=Nn(n,this.array),i=Nn(i,this.array),s=Nn(s,this.array),a=Nn(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hg&&(t.usage=this.usage),t}};var ic=class extends Jn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var sc=class extends Jn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Ie=class extends Jn{constructor(t,n,i){super(new Float32Array(t),n,i)}},XA=0,hi=new Be,Ug=new pn,Mo=new z,Yn=new ga,Kl=new ga,$e=new z,di=class e extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XA++}),this.uuid=Ec(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?sc:ic)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ft().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,n,i){return hi.makeTranslation(t,n,i),this.applyMatrix4(hi),this}scale(t,n,i){return hi.makeScale(t,n,i),this.applyMatrix4(hi),this}lookAt(t){return Ug.lookAt(t),Ug.updateMatrix(),this.applyMatrix4(Ug.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ga);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Yn.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ro);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Kl.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(Yn.min,Kl.min),Yn.expandByPoint($e),$e.addVectors(Yn.max,Kl.max),Yn.expandByPoint($e)):(Yn.expandByPoint(Kl.min),Yn.expandByPoint(Kl.max))}Yn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)$e.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared($e));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$e.fromBufferAttribute(o,c),l&&(Mo.fromBufferAttribute(t,c),$e.add(Mo)),s=Math.max(s,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new z,l[D]=new z;let c=new z,h=new z,d=new z,f=new Kt,p=new Kt,v=new Kt,x=new z,g=new z;function u(D,b,S){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),f.fromBufferAttribute(a,D),p.fromBufferAttribute(a,b),v.fromBufferAttribute(a,S),h.sub(c),d.sub(c),p.sub(f),v.sub(f);let U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(U),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(U),o[D].add(x),o[b].add(x),o[S].add(x),l[D].add(g),l[b].add(g),l[S].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let D=0,b=m.length;D<b;++D){let S=m[D],U=S.start,O=S.count;for(let F=U,k=U+O;F<k;F+=3)u(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new z,y=new z,E=new z,A=new z;function w(D){E.fromBufferAttribute(s,D),A.copy(E);let b=o[D];_.copy(b),_.sub(E.multiplyScalar(E.dot(b))).normalize(),y.crossVectors(A,b);let U=y.dot(l[D])<0?-1:1;r.setXYZW(D,_.x,_.y,_.z,U)}for(let D=0,b=m.length;D<b;++D){let S=m[D],U=S.start,O=S.count;for(let F=U,k=U+O;F<k;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new z,a=new z,r=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,x),r.fromBufferAttribute(n,g),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)$e.fromBufferAttribute(t,n),$e.normalize(),t.setXYZ(n,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,v=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let u=0;u<h;u++)f[v++]=c[p++]}return new Jn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},SM=new Be,ja=new Wh,wh=new Ro,MM=new z,Ch=new z,Rh=new z,Dh=new z,Lg=new z,Nh=new z,bM=new z,Uh=new z,Un=class extends pn{constructor(t=new di,n=new sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){Nh.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(Lg.fromBufferAttribute(d,t),r?Nh.addScaledVector(Lg,h):Nh.addScaledVector(Lg.sub(n),h))}n.add(Nh)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wh.copy(i.boundingSphere),wh.applyMatrix4(a),ja.copy(t.ray).recast(t.near),!(wh.containsPoint(ja.origin)===!1&&(ja.intersectSphere(wh,MM)===null||ja.origin.distanceToSquared(MM)>(t.far-t.near)**2))&&(SM.copy(a).invert(),ja.copy(t.ray).applyMatrix4(SM),!(i.boundingBox!==null&&ja.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ja)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){let g=f[v],u=r[g.materialIndex],m=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,E=_;y<E;y+=3){let A=o.getX(y),w=o.getX(y+1),D=o.getX(y+2);s=Lh(this,u,t,i,c,h,d,A,w,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=v,u=x;g<u;g+=3){let m=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=Lh(this,r,t,i,c,h,d,m,_,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,x=f.length;v<x;v++){let g=f[v],u=r[g.materialIndex],m=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,E=_;y<E;y+=3){let A=y,w=y+1,D=y+2;s=Lh(this,u,t,i,c,h,d,A,w,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=v,u=x;g<u;g+=3){let m=g,_=g+1,y=g+2;s=Lh(this,r,t,i,c,h,d,m,_,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function qA(e,t,n,i,s,a,r,o){let l;if(t.side===Mn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===bs,o),l===null)return null;Uh.copy(o),Uh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Uh);return c<n.near||c>n.far?null:{distance:c,point:Uh.clone(),object:e}}function Lh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,Ch),e.getVertexPosition(l,Rh),e.getVertexPosition(c,Dh);let h=qA(e,t,n,i,Ch,Rh,Dh,bM);if(h){let d=new z;da.getBarycoord(bM,Ch,Rh,Dh,d),s&&(h.uv=da.getInterpolatedAttribute(s,o,l,c,d,new Kt)),a&&(h.uv1=da.getInterpolatedAttribute(a,o,l,c,d,new Kt)),r&&(h.normal=da.getInterpolatedAttribute(r,o,l,c,d,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};da.getNormal(Ch,Rh,Dh,f.normal),h.face=f,h.barycoord=d}return h}var _a=class e extends di{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=0,p=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2));function v(x,g,u,m,_,y,E,A,w,D,b){let S=y/w,U=E/D,O=y/2,F=E/2,k=A/2,Z=w+1,X=D+1,$=0,G=0,at=new z;for(let dt=0;dt<X;dt++){let mt=dt*U-F;for(let Vt=0;Vt<Z;Vt++){let ae=Vt*S-O;at[x]=ae*m,at[g]=mt*_,at[u]=k,c.push(at.x,at.y,at.z),at[x]=0,at[g]=0,at[u]=A>0?1:-1,h.push(at.x,at.y,at.z),d.push(Vt/w),d.push(1-dt/D),$+=1}}for(let dt=0;dt<D;dt++)for(let mt=0;mt<w;mt++){let Vt=f+mt+Z*dt,ae=f+mt+Z*(dt+1),pe=f+(mt+1)+Z*(dt+1),$t=f+(mt+1)+Z*dt;l.push(Vt,ae,$t),l.push(ae,pe,$t),G+=6}o.addGroup(p,G,b),p+=G,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function mn(e){let t={};for(let n=0;n<e.length;n++){let i=lr(e[n]);for(let s in i)t[s]=i[s]}return t}function WA(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function c0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var _b={clone:lr,merge:mn},YA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends va{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YA,this.fragmentShader=ZA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=WA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},ac=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fa=new z,TM=new Kt,EM=new Kt,dn=class extends ac{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Gh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fg*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gh*2*Math.atan(Math.tan(fg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fa.x,fa.y).multiplyScalar(-t/fa.z),fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fa.x,fa.y).multiplyScalar(-t/fa.z)}getViewSize(t,n){return this.getViewBounds(t,TM,EM),n.subVectors(EM,TM)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(fg*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},bo=-90,To=1,Yh=class extends pn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(bo,To,t,n);s.layers=this.layers,this.add(s);let a=new dn(bo,To,t,n);a.layers=this.layers,this.add(a);let r=new dn(bo,To,t,n);r.layers=this.layers,this.add(r);let o=new dn(bo,To,t,n);o.layers=this.layers,this.add(o);let l=new dn(bo,To,t,n);l.layers=this.layers,this.add(l);let c=new dn(bo,To,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$l)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(d,f,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},rc=class extends Kn{constructor(t=[],n=rr,i,s,a,r,o,l,c,h){super(t,n,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zh=class extends Zi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new rc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _a(5,5,5),a=new Ci({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:As});a.uniforms.tEquirect.value=n;let r=new Un(s,a),o=n.minFilter;return n.minFilter===Sa&&(n.minFilter=Ai),new Yh(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Ss=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},JA={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let g=n.getJointPose(x,i),u=this._getHandJoint(c,x);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(JA)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Ss;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var oc=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Og=new z,KA=new z,QA=new Ft,Yi=class{constructor(t=new z(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Og.subVectors(i,n).cross(KA.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Og),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||QA.getNormalMatrix(t),s=this.coplanarPoint(Og).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$a=new Ro,jA=new Kt(.5,.5),Oh=new z,No=class{constructor(t=new Yi,n=new Yi,i=new Yi,s=new Yi,a=new Yi,r=new Yi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ei,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],f=a[6],p=a[7],v=a[8],x=a[9],g=a[10],u=a[11],m=a[12],_=a[13],y=a[14],E=a[15];if(s[0].setComponents(c-r,p-h,u-v,E-m).normalize(),s[1].setComponents(c+r,p+h,u+v,E+m).normalize(),s[2].setComponents(c+o,p+d,u+x,E+_).normalize(),s[3].setComponents(c-o,p-d,u-x,E-_).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,p-f,u-g,E-y).normalize();else if(s[4].setComponents(c-l,p-f,u-g,E-y).normalize(),n===Ei)s[5].setComponents(c+l,p+f,u+g,E+y).normalize();else if(n===$l)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$a.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($a)}intersectsSprite(t){$a.center.set(0,0,0);let n=jA.distanceTo(t.center);return $a.radius=.7071067811865476+n,$a.applyMatrix4(t.matrixWorld),this.intersectsSphere($a)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Oh.x=s.normal.x>0?t.max.x:t.min.x,Oh.y=s.normal.y>0?t.max.y:t.min.y,Oh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lc=class extends Kn{constructor(t,n,i=Ma,s,a,r,o=fi,l=fi,c,h=Ao,d=1){if(h!==Ao&&h!==zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:d};super(f,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},cc=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var uc=class e extends di{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],d=[],f=[],p=[],v=0,x=[],g=i/2,u=0;m(),r===!1&&(t>0&&_(!0),n>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(p,2));function m(){let y=new z,E=new z,A=0,w=(n-t)/i;for(let D=0;D<=a;D++){let b=[],S=D/a,U=S*(n-t)+t;for(let O=0;O<=s;O++){let F=O/s,k=F*l+o,Z=Math.sin(k),X=Math.cos(k);E.x=U*Z,E.y=-S*i+g,E.z=U*X,d.push(E.x,E.y,E.z),y.set(Z,w,X).normalize(),f.push(y.x,y.y,y.z),p.push(F,1-S),b.push(v++)}x.push(b)}for(let D=0;D<s;D++)for(let b=0;b<a;b++){let S=x[b][D],U=x[b+1][D],O=x[b+1][D+1],F=x[b][D+1];(t>0||b!==0)&&(h.push(S,U,F),A+=3),(n>0||b!==a-1)&&(h.push(U,O,F),A+=3)}c.addGroup(u,A,0),u+=A}function _(y){let E=v,A=new Kt,w=new z,D=0,b=y===!0?t:n,S=y===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*S,0),f.push(0,S,0),p.push(.5,.5),v++;let U=v;for(let O=0;O<=s;O++){let k=O/s*l+o,Z=Math.cos(k),X=Math.sin(k);w.x=b*X,w.y=g*S,w.z=b*Z,d.push(w.x,w.y,w.z),f.push(0,S,0),A.x=Z*.5+.5,A.y=X*.5*S+.5,p.push(A.x,A.y),v++}for(let O=0;O<s;O++){let F=E+O,k=U+O;y===!0?h.push(k,k+1,F):h.push(k+1,k,F),D+=3}c.addGroup(u,D,y===!0?1:2),u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Jh=class e extends di{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let a=[],r=[];o(s),c(i),h(),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(a.slice(),3)),this.setAttribute("uv",new Ie(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let _=new z,y=new z,E=new z;for(let A=0;A<n.length;A+=3)p(n[A+0],_),p(n[A+1],y),p(n[A+2],E),l(_,y,E,m)}function l(m,_,y,E){let A=E+1,w=[];for(let D=0;D<=A;D++){w[D]=[];let b=m.clone().lerp(y,D/A),S=_.clone().lerp(y,D/A),U=A-D;for(let O=0;O<=U;O++)O===0&&D===A?w[D][O]=b:w[D][O]=b.clone().lerp(S,O/U)}for(let D=0;D<A;D++)for(let b=0;b<2*(A-D)-1;b++){let S=Math.floor(b/2);b%2===0?(f(w[D][S+1]),f(w[D+1][S]),f(w[D][S])):(f(w[D][S+1]),f(w[D+1][S+1]),f(w[D+1][S]))}}function c(m){let _=new z;for(let y=0;y<a.length;y+=3)_.x=a[y+0],_.y=a[y+1],_.z=a[y+2],_.normalize().multiplyScalar(m),a[y+0]=_.x,a[y+1]=_.y,a[y+2]=_.z}function h(){let m=new z;for(let _=0;_<a.length;_+=3){m.x=a[_+0],m.y=a[_+1],m.z=a[_+2];let y=g(m)/2/Math.PI+.5,E=u(m)/Math.PI+.5;r.push(y,1-E)}v(),d()}function d(){for(let m=0;m<r.length;m+=6){let _=r[m+0],y=r[m+2],E=r[m+4],A=Math.max(_,y,E),w=Math.min(_,y,E);A>.9&&w<.1&&(_<.2&&(r[m+0]+=1),y<.2&&(r[m+2]+=1),E<.2&&(r[m+4]+=1))}}function f(m){a.push(m.x,m.y,m.z)}function p(m,_){let y=m*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function v(){let m=new z,_=new z,y=new z,E=new z,A=new Kt,w=new Kt,D=new Kt;for(let b=0,S=0;b<a.length;b+=9,S+=6){m.set(a[b+0],a[b+1],a[b+2]),_.set(a[b+3],a[b+4],a[b+5]),y.set(a[b+6],a[b+7],a[b+8]),A.set(r[S+0],r[S+1]),w.set(r[S+2],r[S+3]),D.set(r[S+4],r[S+5]),E.copy(m).add(_).add(y).divideScalar(3);let U=g(E);x(A,S+0,m,U),x(w,S+2,_,U),x(D,S+4,y,U)}}function x(m,_,y,E){E<0&&m.x===1&&(r[_]=m.x-1),y.x===0&&y.z===0&&(r[_]=E/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function u(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}};var hc=class e extends Jh{constructor(t=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},fc=class e extends di{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=n/l,p=[],v=[],x=[],g=[];for(let u=0;u<h;u++){let m=u*f-r;for(let _=0;_<c;_++){let y=_*d-a;v.push(y,-m,0),x.push(0,0,1),g.push(_/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<o;m++){let _=m+c*u,y=m+c*(u+1),E=m+1+c*(u+1),A=m+1+c*u;p.push(_,y,A),p.push(y,E,A)}this.setIndex(p),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var Uo=class e extends di{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,h=[],d=new z,f=new z,p=[],v=[],x=[],g=[];for(let u=0;u<=i;u++){let m=[],_=u/i,y=0;u===0&&r===0?y=.5/n:u===i&&l===Math.PI&&(y=-.5/n);for(let E=0;E<=n;E++){let A=E/n;d.x=-t*Math.cos(s+A*a)*Math.sin(r+_*o),d.y=t*Math.cos(r+_*o),d.z=t*Math.sin(s+A*a)*Math.sin(r+_*o),v.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(A+y,1-_),m.push(c++)}h.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){let _=h[u][m+1],y=h[u][m],E=h[u+1][m],A=h[u+1][m+1];(u!==0||r>0)&&p.push(_,y,A),(u!==i-1||l<Math.PI)&&p.push(y,E,A)}this.setIndex(p),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Lo=class e extends di{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);let r=[],o=[],l=[],c=[],h=new z,d=new z,f=new z;for(let p=0;p<=i;p++)for(let v=0;v<=s;v++){let x=v/s*a,g=p/i*Math.PI*2;d.x=(t+n*Math.cos(g))*Math.cos(x),d.y=(t+n*Math.cos(g))*Math.sin(x),d.z=n*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=s;v++){let x=(s+1)*p+v-1,g=(s+1)*(p-1)+v-1,u=(s+1)*(p-1)+v,m=(s+1)*p+v;r.push(x,g,m),r.push(g,u,m)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var dc=class extends va{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=a0,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kh=class extends va{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ab,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qh=class extends va{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ih(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function $A(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ar=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jh=class extends ar{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pg,endingEnd:Pg}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case zg:a=t,o=2*n-i;break;case Bg:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zg:r=t,l=2*i-n;break;case Bg:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(i-n)/(s-n),x=v*v,g=x*v,u=-f*g+2*f*x-f*v,m=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*v+1,_=(-1-p)*g+(1.5+p)*x+.5*v,y=p*g-p*x;for(let E=0;E!==o;++E)a[E]=u*r[h+E]+m*r[c+E]+_*r[l+E]+y*r[d+E];return a}},$h=class extends ar{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-n)/(s-n),d=1-h;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*h;return a}},tf=class extends ar{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ih(n,this.TimeBufferType),this.values=Ih(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Ih(t.times,Array),values:Ih(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Ql:n=this.InterpolantFactoryMethodDiscrete;break;case Vh:n=this.InterpolantFactoryMethodLinear;break;case Ph:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ql;case this.InterpolantFactoryMethodLinear:return Vh;case this.InterpolantFactoryMethodSmooth:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&$A(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ph,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let v=0;v!==i;++v){let x=n[d+v];if(x!==n[f+v]||x!==n[p+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let d=o*i,f=r*i;for(let p=0;p!==i;++p)n[f+p]=n[d+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Vh;var ya=class extends Qn{constructor(t,n,i){super(t,n,i)}};ya.prototype.ValueTypeName="bool";ya.prototype.ValueBufferType=Array;ya.prototype.DefaultInterpolation=Ql;ya.prototype.InterpolantFactoryMethodLinear=void 0;ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ef=class extends Qn{constructor(t,n,i,s){super(t,n,i,s)}};ef.prototype.ValueTypeName="color";var nf=class extends Qn{constructor(t,n,i,s){super(t,n,i,s)}};nf.prototype.ValueTypeName="number";var sf=class extends ar{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let h=c+o;c!==h;c+=4)Es.slerpFlat(a,0,r,c-o,r,c,l);return a}},pc=class extends Qn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new sf(this.times,this.values,this.getValueSize(),t)}};pc.prototype.ValueTypeName="quaternion";pc.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Qn{constructor(t,n,i){super(t,n,i)}};xa.prototype.ValueTypeName="string";xa.prototype.ValueBufferType=Array;xa.prototype.DefaultInterpolation=Ql;xa.prototype.InterpolantFactoryMethodLinear=void 0;xa.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends Qn{constructor(t,n,i,s){super(t,n,i,s)}};af.prototype.ValueTypeName="vector";var rf=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yb=new rf,of=class{constructor(t){this.manager=t!==void 0?t:yb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};of.DEFAULT_MATERIAL_NAME="__DEFAULT";var mc=class extends pn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},gc=class extends mc{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},Ig=new Be,AM=new z,wM=new z,Vg=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;AM.setFromMatrixPosition(t.matrixWorld),n.position.copy(AM),wM.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(wM),n.updateMatrixWorld(),Ig.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ig,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ig)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vc=class extends ac{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Gg=class extends Vg{constructor(){super(new vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_c=class extends mc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Gg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var lf=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var u0="\\[\\]\\.:\\/",tw=new RegExp("["+u0+"]","g"),h0="[^"+u0+"]",ew="[^"+u0.replace("\\.","")+"]",nw=/((?:WC+[\/:])*)/.source.replace("WC",h0),iw=/(WCOD+)?/.source.replace("WCOD",ew),sw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",h0),aw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",h0),rw=new RegExp("^"+nw+iw+sw+aw+"$"),ow=["material","materials","bones","map"],kg=class{constructor(t,n,i){let s=i||Te.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Te=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tw,"")}static parseTrackName(t){let n=rw.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);ow.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=kg;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aD=new Float32Array(1);function f0(e,t,n,i){let s=lw(i);switch(n){case e0:return e*t;case i0:return e*t/s.components*s.byteLength;case Mf:return e*t/s.components*s.byteLength;case s0:return e*t*2/s.components*s.byteLength;case bf:return e*t*2/s.components*s.byteLength;case n0:return e*t*3/s.components*s.byteLength;case pi:return e*t*4/s.components*s.byteLength;case Tf:return e*t*4/s.components*s.byteLength;case Sc:case Mc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bc:case Tc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Af:case Cf:return Math.max(e,16)*Math.max(t,8)/4;case Ef:case wf:return Math.max(e,8)*Math.max(t,8)/2;case Rf:case Df:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Nf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Uf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Lf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Of:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case If:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Pf:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case zf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Bf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ff:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Hf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Vf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Gf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case kf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Xf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case qf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Wf:case Yf:case Zf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Jf:case Kf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Qf:case jf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function lw(e){switch(e){case Ri:case Qg:return{byteLength:1,components:1};case Oo:case jg:case Io:return{byteLength:2,components:1};case xf:case Sf:return{byteLength:2,components:4};case Ma:case yf:case Qi:return{byteLength:4,components:1};case $g:case t0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function kb(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function uw(e){let t=new WeakMap;function n(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<d.length;p++){let v=d[f],x=d[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let x=d[p];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var hw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fw=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_w=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yw=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bw=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Tw=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ew=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Aw=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ww=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lw=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ow=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Iw=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ww=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$w=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eC=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nC=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,iC=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aC=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oC=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lC=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cC=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uC=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hC=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_C=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xC=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,SC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,TC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,EC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AC=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,RC=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,DC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,LC=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,OC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,PC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FC=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,HC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,VC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WC=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,YC=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ZC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,JC=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,KC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QC=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$C=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iR=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sR=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,aR=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hR=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dR=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vR=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_R=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yR=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MR=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bR=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ER=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AR=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CR=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,RR=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DR=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,NR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,UR=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OR=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,IR=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PR=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BR=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,FR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,HR=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VR=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,GR=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:hw,alphahash_pars_fragment:fw,alphamap_fragment:dw,alphamap_pars_fragment:pw,alphatest_fragment:mw,alphatest_pars_fragment:gw,aomap_fragment:vw,aomap_pars_fragment:_w,batching_pars_vertex:yw,batching_vertex:xw,begin_vertex:Sw,beginnormal_vertex:Mw,bsdfs:bw,iridescence_fragment:Tw,bumpmap_pars_fragment:Ew,clipping_planes_fragment:Aw,clipping_planes_pars_fragment:ww,clipping_planes_pars_vertex:Cw,clipping_planes_vertex:Rw,color_fragment:Dw,color_pars_fragment:Nw,color_pars_vertex:Uw,color_vertex:Lw,common:Ow,cube_uv_reflection_fragment:Iw,defaultnormal_vertex:Pw,displacementmap_pars_vertex:zw,displacementmap_vertex:Bw,emissivemap_fragment:Fw,emissivemap_pars_fragment:Hw,colorspace_fragment:Vw,colorspace_pars_fragment:Gw,envmap_fragment:kw,envmap_common_pars_fragment:Xw,envmap_pars_fragment:qw,envmap_pars_vertex:Ww,envmap_physical_pars_fragment:iC,envmap_vertex:Yw,fog_vertex:Zw,fog_pars_vertex:Jw,fog_fragment:Kw,fog_pars_fragment:Qw,gradientmap_pars_fragment:jw,lightmap_pars_fragment:$w,lights_lambert_fragment:tC,lights_lambert_pars_fragment:eC,lights_pars_begin:nC,lights_toon_fragment:sC,lights_toon_pars_fragment:aC,lights_phong_fragment:rC,lights_phong_pars_fragment:oC,lights_physical_fragment:lC,lights_physical_pars_fragment:cC,lights_fragment_begin:uC,lights_fragment_maps:hC,lights_fragment_end:fC,logdepthbuf_fragment:dC,logdepthbuf_pars_fragment:pC,logdepthbuf_pars_vertex:mC,logdepthbuf_vertex:gC,map_fragment:vC,map_pars_fragment:_C,map_particle_fragment:yC,map_particle_pars_fragment:xC,metalnessmap_fragment:SC,metalnessmap_pars_fragment:MC,morphinstance_vertex:bC,morphcolor_vertex:TC,morphnormal_vertex:EC,morphtarget_pars_vertex:AC,morphtarget_vertex:wC,normal_fragment_begin:CC,normal_fragment_maps:RC,normal_pars_fragment:DC,normal_pars_vertex:NC,normal_vertex:UC,normalmap_pars_fragment:LC,clearcoat_normal_fragment_begin:OC,clearcoat_normal_fragment_maps:IC,clearcoat_pars_fragment:PC,iridescence_pars_fragment:zC,opaque_fragment:BC,packing:FC,premultiplied_alpha_fragment:HC,project_vertex:VC,dithering_fragment:GC,dithering_pars_fragment:kC,roughnessmap_fragment:XC,roughnessmap_pars_fragment:qC,shadowmap_pars_fragment:WC,shadowmap_pars_vertex:YC,shadowmap_vertex:ZC,shadowmask_pars_fragment:JC,skinbase_vertex:KC,skinning_pars_vertex:QC,skinning_vertex:jC,skinnormal_vertex:$C,specularmap_fragment:tR,specularmap_pars_fragment:eR,tonemapping_fragment:nR,tonemapping_pars_fragment:iR,transmission_fragment:sR,transmission_pars_fragment:aR,uv_pars_fragment:rR,uv_pars_vertex:oR,uv_vertex:lR,worldpos_vertex:cR,background_vert:uR,background_frag:hR,backgroundCube_vert:fR,backgroundCube_frag:dR,cube_vert:pR,cube_frag:mR,depth_vert:gR,depth_frag:vR,distanceRGBA_vert:_R,distanceRGBA_frag:yR,equirect_vert:xR,equirect_frag:SR,linedashed_vert:MR,linedashed_frag:bR,meshbasic_vert:TR,meshbasic_frag:ER,meshlambert_vert:AR,meshlambert_frag:wR,meshmatcap_vert:CR,meshmatcap_frag:RR,meshnormal_vert:DR,meshnormal_frag:NR,meshphong_vert:UR,meshphong_frag:LR,meshphysical_vert:OR,meshphysical_frag:IR,meshtoon_vert:PR,meshtoon_frag:zR,points_vert:BR,points_frag:FR,shadow_vert:HR,shadow_frag:VR,sprite_vert:GR,sprite_frag:kR},ot={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},ji={basic:{uniforms:mn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:mn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new jt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:mn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:mn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:mn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new jt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:mn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:mn([ot.points,ot.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:mn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:mn([ot.common,ot.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:mn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:mn([ot.sprite,ot.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:mn([ot.common,ot.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:mn([ot.lights,ot.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};ji.physical={uniforms:mn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var $f={r:0,b:0,g:0},cr=new wi,XR=new Be;function qR(e,t,n,i,s,a,r){let o=new jt(0),l=a===!0?0:1,c,h,d=null,f=0,p=null;function v(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:t).get(y)),y}function x(_){let y=!1,E=v(_);E===null?u(o,l):E&&E.isColor&&(u(E,1),y=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(_,y){let E=v(y);E&&(E.isCubeTexture||E.mapping===yc)?(h===void 0&&(h=new Un(new _a(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:lr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cr.copy(y.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(XR.makeRotationFromEuler(cr)),h.material.toneMapped=te.getTransfer(E.colorSpace)!==he,(d!==E||f!==E.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,d=E,f=E.version,p=e.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Un(new fc(2,2),new Ci({name:"BackgroundMaterial",uniforms:lr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=te.getTransfer(E.colorSpace)!==he,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=E,f=E.version,p=e.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,y){_.getRGB($f,c0(e)),i.buffers.color.setClear($f.r,$f.g,$f.b,y,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(o,l)},render:x,addToRenderList:g,dispose:m}}function WR(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(S,U,O,F,k){let Z=!1,X=d(F,O,U);a!==X&&(a=X,c(a.object)),Z=p(S,F,O,k),Z&&v(S,F,O,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,y(S,U,O,F),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function h(S){return e.deleteVertexArray(S)}function d(S,U,O){let F=O.wireframe===!0,k=i[S.id];k===void 0&&(k={},i[S.id]=k);let Z=k[U.id];Z===void 0&&(Z={},k[U.id]=Z);let X=Z[F];return X===void 0&&(X=f(l()),Z[F]=X),X}function f(S){let U=[],O=[],F=[];for(let k=0;k<n;k++)U[k]=0,O[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:F,object:S,attributes:{},index:null}}function p(S,U,O,F){let k=a.attributes,Z=U.attributes,X=0,$=O.getAttributes();for(let G in $)if($[G].location>=0){let dt=k[G],mt=Z[G];if(mt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor)),dt===void 0||dt.attribute!==mt||mt&&dt.data!==mt.data)return!0;X++}return a.attributesNum!==X||a.index!==F}function v(S,U,O,F){let k={},Z=U.attributes,X=0,$=O.getAttributes();for(let G in $)if($[G].location>=0){let dt=Z[G];dt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor));let mt={};mt.attribute=dt,dt&&dt.data&&(mt.data=dt.data),k[G]=mt,X++}a.attributes=k,a.attributesNum=X,a.index=F}function x(){let S=a.newAttributes;for(let U=0,O=S.length;U<O;U++)S[U]=0}function g(S){u(S,0)}function u(S,U){let O=a.newAttributes,F=a.enabledAttributes,k=a.attributeDivisors;O[S]=1,F[S]===0&&(e.enableVertexAttribArray(S),F[S]=1),k[S]!==U&&(e.vertexAttribDivisor(S,U),k[S]=U)}function m(){let S=a.newAttributes,U=a.enabledAttributes;for(let O=0,F=U.length;O<F;O++)U[O]!==S[O]&&(e.disableVertexAttribArray(O),U[O]=0)}function _(S,U,O,F,k,Z,X){X===!0?e.vertexAttribIPointer(S,U,O,k,Z):e.vertexAttribPointer(S,U,O,F,k,Z)}function y(S,U,O,F){x();let k=F.attributes,Z=O.getAttributes(),X=U.defaultAttributeValues;for(let $ in Z){let G=Z[$];if(G.location>=0){let at=k[$];if(at===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),at!==void 0){let dt=at.normalized,mt=at.itemSize,Vt=t.get(at);if(Vt===void 0)continue;let ae=Vt.buffer,pe=Vt.type,$t=Vt.bytesPerElement,J=pe===e.INT||pe===e.UNSIGNED_INT||at.gpuType===yf;if(at.isInterleavedBufferAttribute){let Q=at.data,ut=Q.stride,Nt=at.offset;if(Q.isInstancedInterleavedBuffer){for(let Mt=0;Mt<G.locationSize;Mt++)u(G.location+Mt,Q.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)g(G.location+Mt);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Mt=0;Mt<G.locationSize;Mt++)_(G.location+Mt,mt/G.locationSize,pe,dt,ut*$t,(Nt+mt/G.locationSize*Mt)*$t,J)}else{if(at.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)u(G.location+Q,at.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Q=0;Q<G.locationSize;Q++)g(G.location+Q);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let Q=0;Q<G.locationSize;Q++)_(G.location+Q,mt/G.locationSize,pe,dt,mt*$t,mt/G.locationSize*Q*$t,J)}}else if(X!==void 0){let dt=X[$];if(dt!==void 0)switch(dt.length){case 2:e.vertexAttrib2fv(G.location,dt);break;case 3:e.vertexAttrib3fv(G.location,dt);break;case 4:e.vertexAttrib4fv(G.location,dt);break;default:e.vertexAttrib1fv(G.location,dt)}}}}m()}function E(){D();for(let S in i){let U=i[S];for(let O in U){let F=U[O];for(let k in F)h(F[k].object),delete F[k];delete U[O]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let U=i[S.id];for(let O in U){let F=U[O];for(let k in F)h(F[k].object),delete F[k];delete U[O]}delete i[S.id]}function w(S){for(let U in i){let O=i[U];if(O[S.id]===void 0)continue;let F=O[S.id];for(let k in F)h(F[k].object),delete F[k];delete O[S.id]}}function D(){b(),r=!0,a!==s&&(a=s,c(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:m}}function YR(e,t,n){let i;function s(c){i=c}function a(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function r(c,h,d){d!==0&&(e.drawArraysInstanced(i,c,h,d),n.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v];n.update(p,i,1)}function l(c,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)r(c[v],h[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let v=0;for(let x=0;x<d;x++)v+=h[x]*f[x];n.update(v,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ZR(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==pi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let D=w===Io&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ri&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Qi&&!D)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=v>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:E,maxSamples:A}}function JR(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Yi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){n=h(d,f,0)},this.setState=function(d,f,p){let v=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,u=e.get(d);if(!s||v===null||v.length===0||a&&!g)a?h(null):c();else{let m=a?0:i,_=m*4,y=u.clippingState||null;l.value=y,y=h(v,f,_,p);for(let E=0;E!==_;++E)y[E]=n[E];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,p,v){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,v!==!0||g===null){let u=p+x*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<u)&&(g=new Float32Array(u));for(let _=0,y=p;_!==x;++_,y+=4)r.copy(d[_]).applyMatrix4(m,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function KR(e){let t=new WeakMap;function n(r,o){return o===gf?r.mapping=rr:o===vf&&(r.mapping=or),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===gf||o===vf)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Zh(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",s),n(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Fo=4,xb=[.125,.215,.35,.446,.526,.582],fr=20,d0=new vc,Sb=new jt,p0=null,m0=0,g0=0,v0=!1,hr=(1+Math.sqrt(5))/2,Bo=1/hr,Mb=[new z(-hr,Bo,0),new z(hr,Bo,0),new z(-Bo,0,hr),new z(Bo,0,hr),new z(0,hr,-Bo),new z(0,hr,Bo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],QR=new z,nd=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=QR}=a;p0=this._renderer.getRenderTarget(),m0=this._renderer.getActiveCubeFace(),g0=this._renderer.getActiveMipmapLevel(),v0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eb(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tb(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(p0,m0,g0),this._renderer.xr.enabled=v0,t.scissorTest=!1,td(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),p0=this._renderer.getRenderTarget(),m0=this._renderer.getActiveCubeFace(),g0=this._renderer.getActiveMipmapLevel(),v0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:Io,format:pi,colorSpace:ir,depthBuffer:!1},s=bb(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bb(t,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jR(a)),this._blurMaterial=$R(a,t,n)}return s}_compileMaterial(t){let n=new Un(this._lodPlanes[0],t);this._renderer.compile(n,d0)}_sceneToCubeUV(t,n,i,s,a){let l=new dn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Sb),d.toneMapping=ws,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new sr({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new Un(new _a,x),u=!1,m=t.background;m?m.isColor&&(x.color.copy(m),t.background=null,u=!0):(x.color.copy(Sb),u=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[_],a.y,a.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[_],a.z)):(l.up.set(0,c[_],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[_]));let E=this._cubeSize;td(s,y*E,_>2?E:0,E,E),d.setRenderTarget(s),u&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=m}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eb()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tb());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new Un(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;td(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,d0)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Mb[(s-a-1)%Mb.length];this._blur(t,a-1,a,r,o)}n.autoClear=i}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Un(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*fr-1),x=a/v,g=isFinite(a)?1+Math.floor(h*x):fr;g>fr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fr}`);let u=[],m=0;for(let w=0;w<fr;++w){let D=w/x,b=Math.exp(-D*D/2);u.push(b),w===0?m+=b:w<g&&(m+=2*b)}for(let w=0;w<u.length;w++)u[w]=u[w]/m;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=u,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=v,f.mipInt.value=_-i;let y=this._sizeLods[s],E=3*y*(s>_-Fo?s-_+Fo:0),A=4*(this._cubeSize-y);td(n,E,A,3*y,2*y),l.setRenderTarget(n),l.render(d,d0)}};function jR(e){let t=[],n=[],i=[],s=e,a=e-Fo+1+xb.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);n.push(o);let l=1/o;r>e-Fo?l=xb[r-e+Fo-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,v=6,x=3,g=2,u=1,m=new Float32Array(x*v*p),_=new Float32Array(g*v*p),y=new Float32Array(u*v*p);for(let A=0;A<p;A++){let w=A%3*2/3-1,D=A>2?0:-1,b=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];m.set(b,x*v*A),_.set(f,g*v*A);let S=[A,A,A,A,A,A];y.set(S,u*v*A)}let E=new di;E.setAttribute("position",new Jn(m,x)),E.setAttribute("uv",new Jn(_,g)),E.setAttribute("faceIndex",new Jn(y,u)),t.push(E),s>Fo&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function bb(e,t,n){let i=new Zi(e,t,n);return i.texture.mapping=yc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function td(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function $R(e,t,n){let i=new Float32Array(fr),s=new z(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:w0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function Tb(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:w0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function Eb(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:w0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function w0(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function t2(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===gf||l===vf,h=l===rr||l===or;if(c||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new nd(e)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new nd(e)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function e2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&wo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function n2(e,t,n,i){let s={},a=new WeakMap;function r(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",r),delete s[f.id];let p=a.get(f);p&&(t.remove(p),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,n.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)t.update(f[p],e.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,v=d.attributes.position,x=0;if(p!==null){let m=p.array;x=p.version;for(let _=0,y=m.length;_<y;_+=3){let E=m[_+0],A=m[_+1],w=m[_+2];f.push(E,A,A,w,w,E)}}else if(v!==void 0){let m=v.array;x=v.version;for(let _=0,y=m.length/3-1;_<y;_+=3){let E=_+0,A=_+1,w=_+2;f.push(E,A,A,w,w,E)}}else return;let g=new(l0(f)?sc:ic)(f,1);g.version=x;let u=a.get(d);u&&t.remove(u),a.set(d,g)}function h(d){let f=a.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function i2(e,t,n){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,p){e.drawElements(i,p,a,f*r),n.update(p,i,1)}function c(f,p,v){v!==0&&(e.drawElementsInstanced(i,p,a,f*r,v),n.update(p,i,v))}function h(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,f,0,v);let g=0;for(let u=0;u<v;u++)g+=p[u];n.update(g,i,1)}function d(f,p,v,x){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<f.length;u++)c(f[u]/r,p[u],x[u]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,a,f,0,x,0,v);let u=0;for(let m=0;m<v;m++)u+=p[m]*x[m];n.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function s2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function a2(e,t,n){let i=new WeakMap,s=new Ne;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let b=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;p===!0&&(_=1),v===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*E*4*d),w=new ec(A,y,E,d);w.type=Qi,w.needsUpdate=!0;let D=_*4;for(let S=0;S<d;S++){let U=g[S],O=u[S],F=m[S],k=y*E*4*S;for(let Z=0;Z<U.count;Z++){let X=Z*D;p===!0&&(s.fromBufferAttribute(U,Z),A[k+X+0]=s.x,A[k+X+1]=s.y,A[k+X+2]=s.z,A[k+X+3]=0),v===!0&&(s.fromBufferAttribute(O,Z),A[k+X+4]=s.x,A[k+X+5]=s.y,A[k+X+6]=s.z,A[k+X+7]=0),x===!0&&(s.fromBufferAttribute(F,Z),A[k+X+8]=s.x,A[k+X+9]=s.y,A[k+X+10]=s.z,A[k+X+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new Kt(y,E)},i.set(o,f),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function r2(e,t,n,i){let s=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}var Xb=new Kn,Ab=new lc(1,1),qb=new ec,Wb=new qh,Yb=new rc,wb=[],Cb=[],Rb=new Float32Array(16),Db=new Float32Array(9),Nb=new Float32Array(4);function Vo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=wb[s];if(a===void 0&&(a=new Float32Array(s),wb[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function We(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ye(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function sd(e,t){let n=Cb[t];n===void 0&&(n=new Int32Array(t),Cb[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function o2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(We(n,t))return;e.uniform2fv(this.addr,t),Ye(n,t)}}function c2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(We(n,t))return;e.uniform3fv(this.addr,t),Ye(n,t)}}function u2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(We(n,t))return;e.uniform4fv(this.addr,t),Ye(n,t)}}function h2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(We(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ye(n,t)}else{if(We(n,i))return;Nb.set(i),e.uniformMatrix2fv(this.addr,!1,Nb),Ye(n,i)}}function f2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(We(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ye(n,t)}else{if(We(n,i))return;Db.set(i),e.uniformMatrix3fv(this.addr,!1,Db),Ye(n,i)}}function d2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(We(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ye(n,t)}else{if(We(n,i))return;Rb.set(i),e.uniformMatrix4fv(this.addr,!1,Rb),Ye(n,i)}}function p2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function m2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(We(n,t))return;e.uniform2iv(this.addr,t),Ye(n,t)}}function g2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(We(n,t))return;e.uniform3iv(this.addr,t),Ye(n,t)}}function v2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(We(n,t))return;e.uniform4iv(this.addr,t),Ye(n,t)}}function _2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(We(n,t))return;e.uniform2uiv(this.addr,t),Ye(n,t)}}function x2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(We(n,t))return;e.uniform3uiv(this.addr,t),Ye(n,t)}}function S2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(We(n,t))return;e.uniform4uiv(this.addr,t),Ye(n,t)}}function M2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(Ab.compareFunction=r0,a=Ab):a=Xb,n.setTexture2D(t||a,s)}function b2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Wb,s)}function T2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Yb,s)}function E2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||qb,s)}function A2(e){switch(e){case 5126:return o2;case 35664:return l2;case 35665:return c2;case 35666:return u2;case 35674:return h2;case 35675:return f2;case 35676:return d2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return v2;case 5125:return _2;case 36294:return y2;case 36295:return x2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return E2}}function w2(e,t){e.uniform1fv(this.addr,t)}function C2(e,t){let n=Vo(t,this.size,2);e.uniform2fv(this.addr,n)}function R2(e,t){let n=Vo(t,this.size,3);e.uniform3fv(this.addr,n)}function D2(e,t){let n=Vo(t,this.size,4);e.uniform4fv(this.addr,n)}function N2(e,t){let n=Vo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function U2(e,t){let n=Vo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function L2(e,t){let n=Vo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function O2(e,t){e.uniform1iv(this.addr,t)}function I2(e,t){e.uniform2iv(this.addr,t)}function P2(e,t){e.uniform3iv(this.addr,t)}function z2(e,t){e.uniform4iv(this.addr,t)}function B2(e,t){e.uniform1uiv(this.addr,t)}function F2(e,t){e.uniform2uiv(this.addr,t)}function H2(e,t){e.uniform3uiv(this.addr,t)}function V2(e,t){e.uniform4uiv(this.addr,t)}function G2(e,t,n){let i=this.cache,s=t.length,a=sd(n,s);We(i,a)||(e.uniform1iv(this.addr,a),Ye(i,a));for(let r=0;r!==s;++r)n.setTexture2D(t[r]||Xb,a[r])}function k2(e,t,n){let i=this.cache,s=t.length,a=sd(n,s);We(i,a)||(e.uniform1iv(this.addr,a),Ye(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||Wb,a[r])}function X2(e,t,n){let i=this.cache,s=t.length,a=sd(n,s);We(i,a)||(e.uniform1iv(this.addr,a),Ye(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||Yb,a[r])}function q2(e,t,n){let i=this.cache,s=t.length,a=sd(n,s);We(i,a)||(e.uniform1iv(this.addr,a),Ye(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||qb,a[r])}function W2(e){switch(e){case 5126:return w2;case 35664:return C2;case 35665:return R2;case 35666:return D2;case 35674:return N2;case 35675:return U2;case 35676:return L2;case 5124:case 35670:return O2;case 35667:case 35671:return I2;case 35668:case 35672:return P2;case 35669:case 35673:return z2;case 5125:return B2;case 36294:return F2;case 36295:return H2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}var y0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=A2(n.type)}},x0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=W2(n.type)}},S0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},_0=/(\w+)(\])?(\[|\.)?/g;function Ub(e,t){e.seq.push(t),e.map[t.id]=t}function Y2(e,t,n){let i=e.name,s=i.length;for(_0.lastIndex=0;;){let a=_0.exec(i),r=_0.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Ub(n,c===void 0?new y0(o,e,t):new x0(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new S0(o),Ub(n,d)),n=d}}}var Ho=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(n,s),r=t.getUniformLocation(n,a.name);Y2(a,r,this)}}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function Lb(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Z2=37297,J2=0;function K2(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var Ob=new Ft;function Q2(e){te._getMatrix(Ob,te.workingColorSpace,e);let t=`mat3( ${Ob.elements.map(n=>n.toFixed(4))} )`;switch(te.getTransfer(e)){case jl:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ib(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+K2(e.getShaderSource(t),o)}else return a}function j2(e,t){let n=Q2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function $2(e,t){let n;switch(t){case QM:n="Linear";break;case jM:n="Reinhard";break;case $M:n="Cineon";break;case tb:n="ACESFilmic";break;case nb:n="AgX";break;case ib:n="Neutral";break;case eb:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ed=new z;function t3(){te.getLuminanceCoefficients(ed);let e=ed.x.toFixed(4),t=ed.y.toFixed(4),n=ed.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ac).join(`
`)}function n3(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function i3(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Ac(e){return e!==""}function Pb(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zb(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s3=/^[ \t]*#include +<([\w\d./]+)>/gm;function M0(e){return e.replace(s3,r3)}var a3=new Map;function r3(e,t){let n=kt[t];if(n===void 0){let i=a3.get(t);if(i!==void 0)n=kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return M0(n)}var o3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bb(e){return e.replace(o3,l3)}function l3(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Fb(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function c3(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===qg?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===DM?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function u3(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case yc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h3(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case or:t="ENVMAP_MODE_REFRACTION";break}return t}function f3(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Jg:t="ENVMAP_BLENDING_MULTIPLY";break;case JM:t="ENVMAP_BLENDING_MIX";break;case KM:t="ENVMAP_BLENDING_ADD";break}return t}function d3(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function p3(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=c3(n),c=u3(n),h=h3(n),d=f3(n),f=d3(n),p=e3(n),v=n3(a),x=s.createProgram(),g,u,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ac).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ac).join(`
`),u.length>0&&(u+=`
`)):(g=[Fb(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ac).join(`
`),u=[Fb(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ws?"#define TONE_MAPPING":"",n.toneMapping!==ws?kt.tonemapping_pars_fragment:"",n.toneMapping!==ws?$2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,j2("linearToOutputTexel",n.outputColorSpace),t3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ac).join(`
`)),r=M0(r),r=Pb(r,n),r=zb(r,n),o=M0(o),o=Pb(o,n),o=zb(o,n),r=Bb(r),o=Bb(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",n.glslVersion===o0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===o0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=m+g+r,y=m+u+o,E=Lb(s,s.VERTEX_SHADER,_),A=Lb(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,A),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(U){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(A)||"",Z=O.trim(),X=F.trim(),$=k.trim(),G=!0,at=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,x,E,A);else{let dt=Ib(s,E,"vertex"),mt=Ib(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Z+`
`+dt+`
`+mt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||$==="")&&(at=!1);at&&(U.diagnostics={runnable:G,programLog:Z,vertexShader:{log:X,prefix:g},fragmentShader:{log:$,prefix:u}})}s.deleteShader(E),s.deleteShader(A),D=new Ho(s,x),b=i3(s,x)}let D;this.getUniforms=function(){return D===void 0&&w(this),D};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Z2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=J2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var m3=0,b0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new T0(t),n.set(t,i)),i}},T0=class{constructor(t){this.id=m3++,this.code=t,this.usedTimes=0}};function g3(e,t,n,i,s,a,r){let o=new nc,l=new b0,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,U,O,F){let k=O.fog,Z=F.geometry,X=b.isMeshStandardMaterial?O.environment:null,$=(b.isMeshStandardMaterial?n:t).get(b.envMap||X),G=$&&$.mapping===yc?$.image.height:null,at=v[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,mt=dt!==void 0?dt.length:0,Vt=0;Z.morphAttributes.position!==void 0&&(Vt=1),Z.morphAttributes.normal!==void 0&&(Vt=2),Z.morphAttributes.color!==void 0&&(Vt=3);let ae,pe,$t,J;if(at){let re=ji[at];ae=re.vertexShader,pe=re.fragmentShader}else ae=b.vertexShader,pe=b.fragmentShader,l.update(b),$t=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);let Q=e.getRenderTarget(),ut=e.state.buffers.depth.getReversed(),Nt=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,Yt=!!b.map,ft=!!b.matcap,N=!!$,zt=!!b.aoMap,Et=!!b.lightMap,Ct=!!b.bumpMap,gt=!!b.normalMap,Ee=!!b.displacementMap,xt=!!b.emissiveMap,Gt=!!b.metalnessMap,Ze=!!b.roughnessMap,Pe=b.anisotropy>0,R=b.clearcoat>0,M=b.dispersion>0,B=b.iridescence>0,Y=b.sheen>0,j=b.transmission>0,q=Pe&&!!b.anisotropyMap,At=R&&!!b.clearcoatMap,st=R&&!!b.clearcoatNormalMap,St=R&&!!b.clearcoatRoughnessMap,bt=B&&!!b.iridescenceMap,nt=B&&!!b.iridescenceThicknessMap,ht=Y&&!!b.sheenColorMap,Ut=Y&&!!b.sheenRoughnessMap,Tt=!!b.specularMap,lt=!!b.specularColorMap,Ht=!!b.specularIntensityMap,L=j&&!!b.transmissionMap,it=j&&!!b.thicknessMap,rt=!!b.gradientMap,vt=!!b.alphaMap,tt=b.alphaTest>0,K=!!b.alphaHash,yt=!!b.extensions,Pt=ws;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pt=e.toneMapping);let _e={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:ae,fragmentShader:pe,defines:b.defines,customVertexShaderID:$t,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&F.instanceColor!==null,instancingMorph:Nt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?e.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ir,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:ft,envMap:N,envMapMode:N&&$.mapping,envMapCubeUVHeight:G,aoMap:zt,lightMap:Et,bumpMap:Ct,normalMap:gt,displacementMap:f&&Ee,emissiveMap:xt,normalMapObjectSpace:gt&&b.normalMapType===ob,normalMapTangentSpace:gt&&b.normalMapType===a0,metalnessMap:Gt,roughnessMap:Ze,anisotropy:Pe,anisotropyMap:q,clearcoat:R,clearcoatMap:At,clearcoatNormalMap:st,clearcoatRoughnessMap:St,dispersion:M,iridescence:B,iridescenceMap:bt,iridescenceThicknessMap:nt,sheen:Y,sheenColorMap:ht,sheenRoughnessMap:Ut,specularMap:Tt,specularColorMap:lt,specularIntensityMap:Ht,transmission:j,transmissionMap:L,thicknessMap:it,gradientMap:rt,opaque:b.transparent===!1&&b.blending===er&&b.alphaToCoverage===!1,alphaMap:vt,alphaTest:tt,alphaHash:K,combine:b.combine,mapUv:Yt&&x(b.map.channel),aoMapUv:zt&&x(b.aoMap.channel),lightMapUv:Et&&x(b.lightMap.channel),bumpMapUv:Ct&&x(b.bumpMap.channel),normalMapUv:gt&&x(b.normalMap.channel),displacementMapUv:Ee&&x(b.displacementMap.channel),emissiveMapUv:xt&&x(b.emissiveMap.channel),metalnessMapUv:Gt&&x(b.metalnessMap.channel),roughnessMapUv:Ze&&x(b.roughnessMap.channel),anisotropyMapUv:q&&x(b.anisotropyMap.channel),clearcoatMapUv:At&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(b.sheenRoughnessMap.channel),specularMapUv:Tt&&x(b.specularMap.channel),specularColorMapUv:lt&&x(b.specularColorMap.channel),specularIntensityMapUv:Ht&&x(b.specularIntensityMap.channel),transmissionMapUv:L&&x(b.transmissionMap.channel),thicknessMapUv:it&&x(b.thicknessMap.channel),alphaMapUv:vt&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(gt||Pe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(Yt||vt),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Vt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&te.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:xt&&b.emissiveMap.isVideoTexture===!0&&te.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ki,flipSided:b.side===Mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:yt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&b.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function u(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let U in b.defines)S.push(U),S.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(m(S,b),_(S,b),S.push(e.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let S=v[b.type],U;if(S){let O=ji[S];U=_b.clone(O.uniforms)}else U=b.uniforms;return U}function E(b,S){let U;for(let O=0,F=h.length;O<F;O++){let k=h[O];if(k.cacheKey===S){U=k,++U.usedTimes;break}}return U===void 0&&(U=new p3(e,S,b,a),h.push(U)),U}function A(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:y,acquireProgram:E,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:D}}function v3(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function _3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Hb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Vb(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d,f,p,v,x,g){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:v,renderOrder:d.renderOrder,z:x,group:g},e[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=x,u.group=g),t++,u}function o(d,f,p,v,x,g){let u=r(d,f,p,v,x,g);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):n.push(u)}function l(d,f,p,v,x,g){let u=r(d,f,p,v,x,g);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):n.unshift(u)}function c(d,f){n.length>1&&n.sort(d||_3),i.length>1&&i.sort(f||Hb),s.length>1&&s.sort(f||Hb)}function h(){for(let d=t,f=e.length;d<f;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function y3(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new Vb,e.set(i,[r])):s>=a.length?(r=new Vb,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function x3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new z,color:new jt};break;case"SpotLight":n={position:new z,direction:new z,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":n={color:new jt,position:new z,halfWidth:new z,halfHeight:new z};break}return e[t.id]=n,n}}}function S3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var M3=0;function b3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function T3(e){let t=new x3,n=S3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,a=new Be,r=new Be;function o(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,v=0,x=0,g=0,u=0,m=0,_=0,y=0,E=0,A=0,w=0;c.sort(b3);for(let b=0,S=c.length;b<S;b++){let U=c[b],O=U.color,F=U.intensity,k=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=O.r*F,d+=O.g*F,f+=O.b*F;else if(U.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(U.sh.coefficients[X],F);w++}else if(U.isDirectionalLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,G=n.get(U);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=U.shadow.matrix,m++}i.directional[p]=X,p++}else if(U.isSpotLight){let X=t.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(O).multiplyScalar(F),X.distance=k,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,i.spot[x]=X;let $=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,$.updateMatrices(U),U.castShadow&&A++),i.spotLightMatrix[x]=$.matrix,U.castShadow){let G=n.get(U);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=Z,y++}x++}else if(U.isRectAreaLight){let X=t.get(U);X.color.copy(O).multiplyScalar(F),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=X,g++}else if(U.isPointLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),X.distance=U.distance,X.decay=U.decay,U.castShadow){let $=U.shadow,G=n.get(U);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=Z,i.pointShadowMatrix[v]=U.shadow.matrix,_++}i.point[v]=X,v++}else if(U.isHemisphereLight){let X=t.get(U);X.skyColor.copy(U.color).multiplyScalar(F),X.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[u]=X,u++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==p||D.pointLength!==v||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==u||D.numDirectionalShadows!==m||D.numPointShadows!==_||D.numSpotShadows!==y||D.numSpotMaps!==E||D.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,D.directionalLength=p,D.pointLength=v,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=u,D.numDirectionalShadows=m,D.numPointShadows=_,D.numSpotShadows=y,D.numSpotMaps=E,D.numLightProbes=w,i.version=M3++)}function l(c,h){let d=0,f=0,p=0,v=0,x=0,g=h.matrixWorldInverse;for(let u=0,m=c.length;u<m;u++){let _=c[u];if(_.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),r.identity(),a.copy(_.matrixWorld),a.premultiply(g),r.extractRotation(a),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Gb(e){let t=new T3(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function a(h){n.push(h)}function r(h){i.push(h)}function o(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function E3(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new Gb(e),t.set(s,[o])):a>=r.length?(o=new Gb(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var A3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function C3(e,t,n){let i=new No,s=new Kt,a=new Kt,r=new Ne,o=new Kh({depthPacking:rb}),l=new Qh,c={},h=n.maxTextureSize,d={[bs]:Mn,[Mn]:bs,[Ki]:Ki},f=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:A3,fragmentShader:w3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new di;v.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Un(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qg;let u=this.type;this.render=function(A,w,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let b=e.getRenderTarget(),S=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),O=e.state;O.setBlending(As),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=u!==Ji&&this.type===Ji,k=u===Ji&&this.type!==Ji;for(let Z=0,X=A.length;Z<X;Z++){let $=A[Z],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let at=G.getFrameExtents();if(s.multiply(at),a.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/at.x),s.x=a.x*at.x,G.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/at.y),s.y=a.y*at.y,G.mapSize.y=a.y)),G.map===null||F===!0||k===!0){let mt=this.type!==Ji?{minFilter:fi,magFilter:fi}:{};G.map!==null&&G.map.dispose(),G.map=new Zi(s.x,s.y,mt),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();let dt=G.getViewportCount();for(let mt=0;mt<dt;mt++){let Vt=G.getViewport(mt);r.set(a.x*Vt.x,a.y*Vt.y,a.x*Vt.z,a.y*Vt.w),O.viewport(r),G.updateMatrices($,mt),i=G.getFrustum(),y(w,D,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Ji&&m(G,D),G.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(b,S,U)};function m(A,w){let D=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Zi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(w,null,D,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(w,null,D,p,x,null)}function _(A,w,D,b){let S=null,U=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)S=U;else if(S=D.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=S.uuid,F=w.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let Z=k[F];Z===void 0&&(Z=S.clone(),k[F]=Z,w.addEventListener("dispose",E)),S=Z}if(S.visible=w.visible,S.wireframe=w.wireframe,b===Ji?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:d[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=e.properties.get(S);O.light=D}return S}function y(A,w,D,b,S){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Ji)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let F=t.update(A),k=A.material;if(Array.isArray(k)){let Z=F.groups;for(let X=0,$=Z.length;X<$;X++){let G=Z[X],at=k[G.materialIndex];if(at&&at.visible){let dt=_(A,at,b,S);A.onBeforeShadow(e,A,w,D,F,dt,G),e.renderBufferDirect(D,null,F,dt,A,G),A.onAfterShadow(e,A,w,D,F,dt,G)}}}else if(k.visible){let Z=_(A,k,b,S);A.onBeforeShadow(e,A,w,D,F,Z,null),e.renderBufferDirect(D,null,F,Z,A,null),A.onAfterShadow(e,A,w,D,F,Z,null)}}let O=A.children;for(let F=0,k=O.length;F<k;F++)y(O[F],w,D,b,S)}function E(A){A.target.removeEventListener("dispose",E);for(let D in c){let b=c[D],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var R3={[cf]:uf,[hf]:pf,[ff]:mf,[nr]:df,[uf]:cf,[pf]:hf,[mf]:ff,[df]:nr};function D3(e,t){function n(){let L=!1,it=new Ne,rt=null,vt=new Ne(0,0,0,0);return{setMask:function(tt){rt!==tt&&!L&&(e.colorMask(tt,tt,tt,tt),rt=tt)},setLocked:function(tt){L=tt},setClear:function(tt,K,yt,Pt,_e){_e===!0&&(tt*=Pt,K*=Pt,yt*=Pt),it.set(tt,K,yt,Pt),vt.equals(it)===!1&&(e.clearColor(tt,K,yt,Pt),vt.copy(it))},reset:function(){L=!1,rt=null,vt.set(-1,0,0,0)}}}function i(){let L=!1,it=!1,rt=null,vt=null,tt=null;return{setReversed:function(K){if(it!==K){let yt=t.get("EXT_clip_control");K?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),it=K;let Pt=tt;tt=null,this.setClear(Pt)}},getReversed:function(){return it},setTest:function(K){K?Q(e.DEPTH_TEST):ut(e.DEPTH_TEST)},setMask:function(K){rt!==K&&!L&&(e.depthMask(K),rt=K)},setFunc:function(K){if(it&&(K=R3[K]),vt!==K){switch(K){case cf:e.depthFunc(e.NEVER);break;case uf:e.depthFunc(e.ALWAYS);break;case hf:e.depthFunc(e.LESS);break;case nr:e.depthFunc(e.LEQUAL);break;case ff:e.depthFunc(e.EQUAL);break;case df:e.depthFunc(e.GEQUAL);break;case pf:e.depthFunc(e.GREATER);break;case mf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}vt=K}},setLocked:function(K){L=K},setClear:function(K){tt!==K&&(it&&(K=1-K),e.clearDepth(K),tt=K)},reset:function(){L=!1,rt=null,vt=null,tt=null,it=!1}}}function s(){let L=!1,it=null,rt=null,vt=null,tt=null,K=null,yt=null,Pt=null,_e=null;return{setTest:function(re){L||(re?Q(e.STENCIL_TEST):ut(e.STENCIL_TEST))},setMask:function(re){it!==re&&!L&&(e.stencilMask(re),it=re)},setFunc:function(re,$i,Ni){(rt!==re||vt!==$i||tt!==Ni)&&(e.stencilFunc(re,$i,Ni),rt=re,vt=$i,tt=Ni)},setOp:function(re,$i,Ni){(K!==re||yt!==$i||Pt!==Ni)&&(e.stencilOp(re,$i,Ni),K=re,yt=$i,Pt=Ni)},setLocked:function(re){L=re},setClear:function(re){_e!==re&&(e.clearStencil(re),_e=re)},reset:function(){L=!1,it=null,rt=null,vt=null,tt=null,K=null,yt=null,Pt=null,_e=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],v=null,x=!1,g=null,u=null,m=null,_=null,y=null,E=null,A=null,w=new jt(0,0,0),D=0,b=!1,S=null,U=null,O=null,F=null,k=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,$=0,G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=$>=2);let at=null,dt={},mt=e.getParameter(e.SCISSOR_BOX),Vt=e.getParameter(e.VIEWPORT),ae=new Ne().fromArray(mt),pe=new Ne().fromArray(Vt);function $t(L,it,rt,vt){let tt=new Uint8Array(4),K=e.createTexture();e.bindTexture(L,K),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let yt=0;yt<rt;yt++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(it,0,e.RGBA,1,1,vt,0,e.RGBA,e.UNSIGNED_BYTE,tt):e.texImage2D(it+yt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,tt);return K}let J={};J[e.TEXTURE_2D]=$t(e.TEXTURE_2D,e.TEXTURE_2D,1),J[e.TEXTURE_CUBE_MAP]=$t(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[e.TEXTURE_2D_ARRAY]=$t(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),J[e.TEXTURE_3D]=$t(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(e.DEPTH_TEST),r.setFunc(nr),Ct(!1),gt(Xg),Q(e.CULL_FACE),zt(As);function Q(L){h[L]!==!0&&(e.enable(L),h[L]=!0)}function ut(L){h[L]!==!1&&(e.disable(L),h[L]=!1)}function Nt(L,it){return d[L]!==it?(e.bindFramebuffer(L,it),d[L]=it,L===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=it),L===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=it),!0):!1}function Mt(L,it){let rt=p,vt=!1;if(L){rt=f.get(it),rt===void 0&&(rt=[],f.set(it,rt));let tt=L.textures;if(rt.length!==tt.length||rt[0]!==e.COLOR_ATTACHMENT0){for(let K=0,yt=tt.length;K<yt;K++)rt[K]=e.COLOR_ATTACHMENT0+K;rt.length=tt.length,vt=!0}}else rt[0]!==e.BACK&&(rt[0]=e.BACK,vt=!0);vt&&e.drawBuffers(rt)}function Yt(L){return v!==L?(e.useProgram(L),v=L,!0):!1}let ft={[ma]:e.FUNC_ADD,[UM]:e.FUNC_SUBTRACT,[LM]:e.FUNC_REVERSE_SUBTRACT};ft[OM]=e.MIN,ft[IM]=e.MAX;let N={[PM]:e.ZERO,[zM]:e.ONE,[BM]:e.SRC_COLOR,[zh]:e.SRC_ALPHA,[XM]:e.SRC_ALPHA_SATURATE,[GM]:e.DST_COLOR,[HM]:e.DST_ALPHA,[FM]:e.ONE_MINUS_SRC_COLOR,[Bh]:e.ONE_MINUS_SRC_ALPHA,[kM]:e.ONE_MINUS_DST_COLOR,[VM]:e.ONE_MINUS_DST_ALPHA,[qM]:e.CONSTANT_COLOR,[WM]:e.ONE_MINUS_CONSTANT_COLOR,[YM]:e.CONSTANT_ALPHA,[ZM]:e.ONE_MINUS_CONSTANT_ALPHA};function zt(L,it,rt,vt,tt,K,yt,Pt,_e,re){if(L===As){x===!0&&(ut(e.BLEND),x=!1);return}if(x===!1&&(Q(e.BLEND),x=!0),L!==NM){if(L!==g||re!==b){if((u!==ma||y!==ma)&&(e.blendEquation(e.FUNC_ADD),u=ma,y=ma),re)switch(L){case er:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wg:e.blendFunc(e.ONE,e.ONE);break;case Yg:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Zg:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case er:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wg:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Yg:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zg:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}m=null,_=null,E=null,A=null,w.set(0,0,0),D=0,g=L,b=re}return}tt=tt||it,K=K||rt,yt=yt||vt,(it!==u||tt!==y)&&(e.blendEquationSeparate(ft[it],ft[tt]),u=it,y=tt),(rt!==m||vt!==_||K!==E||yt!==A)&&(e.blendFuncSeparate(N[rt],N[vt],N[K],N[yt]),m=rt,_=vt,E=K,A=yt),(Pt.equals(w)===!1||_e!==D)&&(e.blendColor(Pt.r,Pt.g,Pt.b,_e),w.copy(Pt),D=_e),g=L,b=!1}function Et(L,it){L.side===Ki?ut(e.CULL_FACE):Q(e.CULL_FACE);let rt=L.side===Mn;it&&(rt=!rt),Ct(rt),L.blending===er&&L.transparent===!1?zt(As):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);let vt=L.stencilWrite;o.setTest(vt),vt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),xt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Q(e.SAMPLE_ALPHA_TO_COVERAGE):ut(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(L){S!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),S=L)}function gt(L){L!==CM?(Q(e.CULL_FACE),L!==U&&(L===Xg?e.cullFace(e.BACK):L===RM?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ut(e.CULL_FACE),U=L}function Ee(L){L!==O&&(X&&e.lineWidth(L),O=L)}function xt(L,it,rt){L?(Q(e.POLYGON_OFFSET_FILL),(F!==it||k!==rt)&&(e.polygonOffset(it,rt),F=it,k=rt)):ut(e.POLYGON_OFFSET_FILL)}function Gt(L){L?Q(e.SCISSOR_TEST):ut(e.SCISSOR_TEST)}function Ze(L){L===void 0&&(L=e.TEXTURE0+Z-1),at!==L&&(e.activeTexture(L),at=L)}function Pe(L,it,rt){rt===void 0&&(at===null?rt=e.TEXTURE0+Z-1:rt=at);let vt=dt[rt];vt===void 0&&(vt={type:void 0,texture:void 0},dt[rt]=vt),(vt.type!==L||vt.texture!==it)&&(at!==rt&&(e.activeTexture(rt),at=rt),e.bindTexture(L,it||J[L]),vt.type=L,vt.texture=it)}function R(){let L=dt[at];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function M(){try{e.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function B(){try{e.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{e.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{e.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{e.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{e.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{e.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{e.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{e.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(L){ae.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function Ut(L){pe.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),pe.copy(L))}function Tt(L,it){let rt=c.get(it);rt===void 0&&(rt=new WeakMap,c.set(it,rt));let vt=rt.get(L);vt===void 0&&(vt=e.getUniformBlockIndex(it,L.name),rt.set(L,vt))}function lt(L,it){let vt=c.get(it).get(L);l.get(it)!==vt&&(e.uniformBlockBinding(it,vt,L.__bindingPointIndex),l.set(it,vt))}function Ht(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},at=null,dt={},d={},f=new WeakMap,p=[],v=null,x=!1,g=null,u=null,m=null,_=null,y=null,E=null,A=null,w=new jt(0,0,0),D=0,b=!1,S=null,U=null,O=null,F=null,k=null,ae.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Q,disable:ut,bindFramebuffer:Nt,drawBuffers:Mt,useProgram:Yt,setBlending:zt,setMaterial:Et,setFlipSided:Ct,setCullFace:gt,setLineWidth:Ee,setPolygonOffset:xt,setScissorTest:Gt,activeTexture:Ze,bindTexture:Pe,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:B,texImage2D:bt,texImage3D:nt,updateUBOMapping:Tt,uniformBlockBinding:lt,texStorage2D:st,texStorage3D:St,texSubImage2D:Y,texSubImage3D:j,compressedTexSubImage2D:q,compressedTexSubImage3D:At,scissor:ht,viewport:Ut,reset:Ht}}function N3(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,M){return p?new OffscreenCanvas(R,M):tc("canvas")}function x(R,M,B){let Y=1,j=Pe(R);if((j.width>B||j.height>B)&&(Y=B/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(Y*j.width),At=Math.floor(Y*j.height);d===void 0&&(d=v(q,At));let st=M?v(q,At):d;return st.width=q,st.height=At,st.getContext("2d").drawImage(R,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+At+")."),st}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function g(R){return R.generateMipmaps}function u(R){e.generateMipmap(R)}function m(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(R,M,B,Y,j=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=M;if(M===e.RED&&(B===e.FLOAT&&(q=e.R32F),B===e.HALF_FLOAT&&(q=e.R16F),B===e.UNSIGNED_BYTE&&(q=e.R8)),M===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(q=e.R8UI),B===e.UNSIGNED_SHORT&&(q=e.R16UI),B===e.UNSIGNED_INT&&(q=e.R32UI),B===e.BYTE&&(q=e.R8I),B===e.SHORT&&(q=e.R16I),B===e.INT&&(q=e.R32I)),M===e.RG&&(B===e.FLOAT&&(q=e.RG32F),B===e.HALF_FLOAT&&(q=e.RG16F),B===e.UNSIGNED_BYTE&&(q=e.RG8)),M===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(q=e.RG8UI),B===e.UNSIGNED_SHORT&&(q=e.RG16UI),B===e.UNSIGNED_INT&&(q=e.RG32UI),B===e.BYTE&&(q=e.RG8I),B===e.SHORT&&(q=e.RG16I),B===e.INT&&(q=e.RG32I)),M===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(q=e.RGB8UI),B===e.UNSIGNED_SHORT&&(q=e.RGB16UI),B===e.UNSIGNED_INT&&(q=e.RGB32UI),B===e.BYTE&&(q=e.RGB8I),B===e.SHORT&&(q=e.RGB16I),B===e.INT&&(q=e.RGB32I)),M===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),B===e.UNSIGNED_INT&&(q=e.RGBA32UI),B===e.BYTE&&(q=e.RGBA8I),B===e.SHORT&&(q=e.RGBA16I),B===e.INT&&(q=e.RGBA32I)),M===e.RGB&&(B===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(q=e.R11F_G11F_B10F)),M===e.RGBA){let At=j?jl:te.getTransfer(Y);B===e.FLOAT&&(q=e.RGBA32F),B===e.HALF_FLOAT&&(q=e.RGBA16F),B===e.UNSIGNED_BYTE&&(q=At===he?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(R,M){let B;return R?M===null||M===Ma||M===Po?B=e.DEPTH24_STENCIL8:M===Qi?B=e.DEPTH32F_STENCIL8:M===Oo&&(B=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ma||M===Po?B=e.DEPTH_COMPONENT24:M===Qi?B=e.DEPTH_COMPONENT32F:M===Oo&&(B=e.DEPTH_COMPONENT16),B}function E(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==fi&&R.minFilter!==Ai?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),D(M),M.isVideoTexture&&h.delete(M)}function w(R){let M=R.target;M.removeEventListener("dispose",w),S(M)}function D(R){let M=i.get(R);if(M.__webglInit===void 0)return;let B=R.source,Y=f.get(B);if(Y){let j=Y[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(R),Object.keys(Y).length===0&&f.delete(B)}i.remove(R)}function b(R){let M=i.get(R);e.deleteTexture(M.__webglTexture);let B=R.source,Y=f.get(B);delete Y[M.__cacheKey],r.memory.textures--}function S(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let j=0;j<M.__webglFramebuffer[Y].length;j++)e.deleteFramebuffer(M.__webglFramebuffer[Y][j]);else e.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)e.deleteFramebuffer(M.__webglFramebuffer[Y]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=R.textures;for(let Y=0,j=B.length;Y<j;Y++){let q=i.get(B[Y]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),r.memory.textures--),i.remove(B[Y])}i.remove(R)}let U=0;function O(){U=0}function F(){let R=U;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function k(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Z(R,M){let B=i.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,R,M);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+M)}function X(R,M){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){J(B,R,M);return}n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+M)}function $(R,M){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){J(B,R,M);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+M)}function G(R,M){let B=i.get(R);if(R.version>0&&B.__version!==R.version){Q(B,R,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+M)}let at={[Fh]:e.REPEAT,[pa]:e.CLAMP_TO_EDGE,[Hh]:e.MIRRORED_REPEAT},dt={[fi]:e.NEAREST,[sb]:e.NEAREST_MIPMAP_NEAREST,[xc]:e.NEAREST_MIPMAP_LINEAR,[Ai]:e.LINEAR,[_f]:e.LINEAR_MIPMAP_NEAREST,[Sa]:e.LINEAR_MIPMAP_LINEAR},mt={[lb]:e.NEVER,[pb]:e.ALWAYS,[cb]:e.LESS,[r0]:e.LEQUAL,[ub]:e.EQUAL,[db]:e.GEQUAL,[hb]:e.GREATER,[fb]:e.NOTEQUAL};function Vt(R,M){if(M.type===Qi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ai||M.magFilter===_f||M.magFilter===xc||M.magFilter===Sa||M.minFilter===Ai||M.minFilter===_f||M.minFilter===xc||M.minFilter===Sa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,at[M.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,at[M.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,at[M.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,dt[M.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,dt[M.minFilter]),M.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,mt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===fi||M.minFilter!==xc&&M.minFilter!==Sa||M.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ae(R,M){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let Y=M.source,j=f.get(Y);j===void 0&&(j={},f.set(Y,j));let q=k(M);if(q!==R.__cacheKey){j[q]===void 0&&(j[q]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,B=!0),j[q].usedTimes++;let At=j[R.__cacheKey];At!==void 0&&(j[R.__cacheKey].usedTimes--,At.usedTimes===0&&b(M)),R.__cacheKey=q,R.__webglTexture=j[q].texture}return B}function pe(R,M,B){return Math.floor(Math.floor(R/B)/M)}function $t(R,M,B,Y){let q=R.updateRanges;if(q.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,B,Y,M.data);else{q.sort((nt,ht)=>nt.start-ht.start);let At=0;for(let nt=1;nt<q.length;nt++){let ht=q[At],Ut=q[nt],Tt=ht.start+ht.count,lt=pe(Ut.start,M.width,4),Ht=pe(ht.start,M.width,4);Ut.start<=Tt+1&&lt===Ht&&pe(Ut.start+Ut.count-1,M.width,4)===lt?ht.count=Math.max(ht.count,Ut.start+Ut.count-ht.start):(++At,q[At]=Ut)}q.length=At+1;let st=e.getParameter(e.UNPACK_ROW_LENGTH),St=e.getParameter(e.UNPACK_SKIP_PIXELS),bt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let nt=0,ht=q.length;nt<ht;nt++){let Ut=q[nt],Tt=Math.floor(Ut.start/4),lt=Math.ceil(Ut.count/4),Ht=Tt%M.width,L=Math.floor(Tt/M.width),it=lt,rt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(e.UNPACK_SKIP_ROWS,L),n.texSubImage2D(e.TEXTURE_2D,0,Ht,L,it,rt,B,Y,M.data)}R.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,st),e.pixelStorei(e.UNPACK_SKIP_PIXELS,St),e.pixelStorei(e.UNPACK_SKIP_ROWS,bt)}}function J(R,M,B){let Y=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=e.TEXTURE_3D);let j=ae(R,M),q=M.source;n.bindTexture(Y,R.__webglTexture,e.TEXTURE0+B);let At=i.get(q);if(q.version!==At.__version||j===!0){n.activeTexture(e.TEXTURE0+B);let st=te.getPrimaries(te.workingColorSpace),St=M.colorSpace===Cs?null:te.getPrimaries(M.colorSpace),bt=M.colorSpace===Cs||st===St?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let nt=x(M.image,!1,s.maxTextureSize);nt=Ze(M,nt);let ht=a.convert(M.format,M.colorSpace),Ut=a.convert(M.type),Tt=_(M.internalFormat,ht,Ut,M.colorSpace,M.isVideoTexture);Vt(Y,M);let lt,Ht=M.mipmaps,L=M.isVideoTexture!==!0,it=At.__version===void 0||j===!0,rt=q.dataReady,vt=E(M,nt);if(M.isDepthTexture)Tt=y(M.format===zo,M.type),it&&(L?n.texStorage2D(e.TEXTURE_2D,1,Tt,nt.width,nt.height):n.texImage2D(e.TEXTURE_2D,0,Tt,nt.width,nt.height,0,ht,Ut,null));else if(M.isDataTexture)if(Ht.length>0){L&&it&&n.texStorage2D(e.TEXTURE_2D,vt,Tt,Ht[0].width,Ht[0].height);for(let tt=0,K=Ht.length;tt<K;tt++)lt=Ht[tt],L?rt&&n.texSubImage2D(e.TEXTURE_2D,tt,0,0,lt.width,lt.height,ht,Ut,lt.data):n.texImage2D(e.TEXTURE_2D,tt,Tt,lt.width,lt.height,0,ht,Ut,lt.data);M.generateMipmaps=!1}else L?(it&&n.texStorage2D(e.TEXTURE_2D,vt,Tt,nt.width,nt.height),rt&&$t(M,nt,ht,Ut)):n.texImage2D(e.TEXTURE_2D,0,Tt,nt.width,nt.height,0,ht,Ut,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){L&&it&&n.texStorage3D(e.TEXTURE_2D_ARRAY,vt,Tt,Ht[0].width,Ht[0].height,nt.depth);for(let tt=0,K=Ht.length;tt<K;tt++)if(lt=Ht[tt],M.format!==pi)if(ht!==null)if(L){if(rt)if(M.layerUpdates.size>0){let yt=f0(lt.width,lt.height,M.format,M.type);for(let Pt of M.layerUpdates){let _e=lt.data.subarray(Pt*yt/lt.data.BYTES_PER_ELEMENT,(Pt+1)*yt/lt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,tt,0,0,Pt,lt.width,lt.height,1,ht,_e)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,tt,0,0,0,lt.width,lt.height,nt.depth,ht,lt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,tt,Tt,lt.width,lt.height,nt.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?rt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,tt,0,0,0,lt.width,lt.height,nt.depth,ht,Ut,lt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,tt,Tt,lt.width,lt.height,nt.depth,0,ht,Ut,lt.data)}else{L&&it&&n.texStorage2D(e.TEXTURE_2D,vt,Tt,Ht[0].width,Ht[0].height);for(let tt=0,K=Ht.length;tt<K;tt++)lt=Ht[tt],M.format!==pi?ht!==null?L?rt&&n.compressedTexSubImage2D(e.TEXTURE_2D,tt,0,0,lt.width,lt.height,ht,lt.data):n.compressedTexImage2D(e.TEXTURE_2D,tt,Tt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?rt&&n.texSubImage2D(e.TEXTURE_2D,tt,0,0,lt.width,lt.height,ht,Ut,lt.data):n.texImage2D(e.TEXTURE_2D,tt,Tt,lt.width,lt.height,0,ht,Ut,lt.data)}else if(M.isDataArrayTexture)if(L){if(it&&n.texStorage3D(e.TEXTURE_2D_ARRAY,vt,Tt,nt.width,nt.height,nt.depth),rt)if(M.layerUpdates.size>0){let tt=f0(nt.width,nt.height,M.format,M.type);for(let K of M.layerUpdates){let yt=nt.data.subarray(K*tt/nt.data.BYTES_PER_ELEMENT,(K+1)*tt/nt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,ht,Ut,yt)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ut,nt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Tt,nt.width,nt.height,nt.depth,0,ht,Ut,nt.data);else if(M.isData3DTexture)L?(it&&n.texStorage3D(e.TEXTURE_3D,vt,Tt,nt.width,nt.height,nt.depth),rt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Ut,nt.data)):n.texImage3D(e.TEXTURE_3D,0,Tt,nt.width,nt.height,nt.depth,0,ht,Ut,nt.data);else if(M.isFramebufferTexture){if(it)if(L)n.texStorage2D(e.TEXTURE_2D,vt,Tt,nt.width,nt.height);else{let tt=nt.width,K=nt.height;for(let yt=0;yt<vt;yt++)n.texImage2D(e.TEXTURE_2D,yt,Tt,tt,K,0,ht,Ut,null),tt>>=1,K>>=1}}else if(Ht.length>0){if(L&&it){let tt=Pe(Ht[0]);n.texStorage2D(e.TEXTURE_2D,vt,Tt,tt.width,tt.height)}for(let tt=0,K=Ht.length;tt<K;tt++)lt=Ht[tt],L?rt&&n.texSubImage2D(e.TEXTURE_2D,tt,0,0,ht,Ut,lt):n.texImage2D(e.TEXTURE_2D,tt,Tt,ht,Ut,lt);M.generateMipmaps=!1}else if(L){if(it){let tt=Pe(nt);n.texStorage2D(e.TEXTURE_2D,vt,Tt,tt.width,tt.height)}rt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ht,Ut,nt)}else n.texImage2D(e.TEXTURE_2D,0,Tt,ht,Ut,nt);g(M)&&u(Y),At.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Q(R,M,B){if(M.image.length!==6)return;let Y=ae(R,M),j=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+B);let q=i.get(j);if(j.version!==q.__version||Y===!0){n.activeTexture(e.TEXTURE0+B);let At=te.getPrimaries(te.workingColorSpace),st=M.colorSpace===Cs?null:te.getPrimaries(M.colorSpace),St=M.colorSpace===Cs||At===st?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let bt=M.isCompressedTexture||M.image[0].isCompressedTexture,nt=M.image[0]&&M.image[0].isDataTexture,ht=[];for(let K=0;K<6;K++)!bt&&!nt?ht[K]=x(M.image[K],!0,s.maxCubemapSize):ht[K]=nt?M.image[K].image:M.image[K],ht[K]=Ze(M,ht[K]);let Ut=ht[0],Tt=a.convert(M.format,M.colorSpace),lt=a.convert(M.type),Ht=_(M.internalFormat,Tt,lt,M.colorSpace),L=M.isVideoTexture!==!0,it=q.__version===void 0||Y===!0,rt=j.dataReady,vt=E(M,Ut);Vt(e.TEXTURE_CUBE_MAP,M);let tt;if(bt){L&&it&&n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,Ht,Ut.width,Ut.height);for(let K=0;K<6;K++){tt=ht[K].mipmaps;for(let yt=0;yt<tt.length;yt++){let Pt=tt[yt];M.format!==pi?Tt!==null?L?rt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,0,0,Pt.width,Pt.height,Tt,Pt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,Ht,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,0,0,Pt.width,Pt.height,Tt,lt,Pt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,Ht,Pt.width,Pt.height,0,Tt,lt,Pt.data)}}}else{if(tt=M.mipmaps,L&&it){tt.length>0&&vt++;let K=Pe(ht[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,Ht,K.width,K.height)}for(let K=0;K<6;K++)if(nt){L?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ht[K].width,ht[K].height,Tt,lt,ht[K].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,ht[K].width,ht[K].height,0,Tt,lt,ht[K].data);for(let yt=0;yt<tt.length;yt++){let _e=tt[yt].image[K].image;L?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,0,0,_e.width,_e.height,Tt,lt,_e.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,Ht,_e.width,_e.height,0,Tt,lt,_e.data)}}else{L?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Tt,lt,ht[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,Tt,lt,ht[K]);for(let yt=0;yt<tt.length;yt++){let Pt=tt[yt];L?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,0,0,Tt,lt,Pt.image[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,Ht,Tt,lt,Pt.image[K])}}}g(M)&&u(e.TEXTURE_CUBE_MAP),q.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ut(R,M,B,Y,j,q){let At=a.convert(B.format,B.colorSpace),st=a.convert(B.type),St=_(B.internalFormat,At,st,B.colorSpace),bt=i.get(M),nt=i.get(B);if(nt.__renderTarget=M,!bt.__hasExternalTextures){let ht=Math.max(1,M.width>>q),Ut=Math.max(1,M.height>>q);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,q,St,ht,Ut,M.depth,0,At,st,null):n.texImage2D(j,q,St,ht,Ut,0,At,st,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),xt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,j,nt.__webglTexture,0,Ee(M)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,j,nt.__webglTexture,q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Nt(R,M,B){if(e.bindRenderbuffer(e.RENDERBUFFER,R),M.depthBuffer){let Y=M.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,q=y(M.stencilBuffer,j),At=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=Ee(M);xt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,st,q,M.width,M.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,st,q,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,q,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,At,e.RENDERBUFFER,R)}else{let Y=M.textures;for(let j=0;j<Y.length;j++){let q=Y[j],At=a.convert(q.format,q.colorSpace),st=a.convert(q.type),St=_(q.internalFormat,At,st,q.colorSpace),bt=Ee(M);B&&xt(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,bt,St,M.width,M.height):xt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,bt,St,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,St,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Mt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let j=Y.__webglTexture,q=Ee(M);if(M.depthTexture.format===Ao)xt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(M.depthTexture.format===zo)xt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Yt(R){let M=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=Y}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=R.texture.mipmaps;Y&&Y.length>0?Mt(M.__webglFramebuffer[0],R):Mt(M.__webglFramebuffer,R)}else if(B){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=e.createRenderbuffer(),Nt(M.__webglDepthbuffer[Y],R,!1);else{let j=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,q)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Nt(M.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,q)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ft(R,M,B){let Y=i.get(R);M!==void 0&&ut(Y.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&Yt(R)}function N(R){let M=R.texture,B=i.get(R),Y=i.get(M);R.addEventListener("dispose",w);let j=R.textures,q=R.isWebGLCubeRenderTarget===!0,At=j.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=M.version,r.memory.textures++),q){B.__webglFramebuffer=[];for(let st=0;st<6;st++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[st]=[];for(let St=0;St<M.mipmaps.length;St++)B.__webglFramebuffer[st][St]=e.createFramebuffer()}else B.__webglFramebuffer[st]=e.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let st=0;st<M.mipmaps.length;st++)B.__webglFramebuffer[st]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(At)for(let st=0,St=j.length;st<St;st++){let bt=i.get(j[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=e.createTexture(),r.memory.textures++)}if(R.samples>0&&xt(R)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let st=0;st<j.length;st++){let St=j[st];B.__webglColorRenderbuffer[st]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[st]);let bt=a.convert(St.format,St.colorSpace),nt=a.convert(St.type),ht=_(St.internalFormat,bt,nt,St.colorSpace,R.isXRRenderTarget===!0),Ut=Ee(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ut,ht,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+st,e.RENDERBUFFER,B.__webglColorRenderbuffer[st])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),Nt(B.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){n.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),Vt(e.TEXTURE_CUBE_MAP,M);for(let st=0;st<6;st++)if(M.mipmaps&&M.mipmaps.length>0)for(let St=0;St<M.mipmaps.length;St++)ut(B.__webglFramebuffer[st][St],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+st,St);else ut(B.__webglFramebuffer[st],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(M)&&u(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(At){for(let st=0,St=j.length;st<St;st++){let bt=j[st],nt=i.get(bt),ht=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ht,nt.__webglTexture),Vt(ht,bt),ut(B.__webglFramebuffer,R,bt,e.COLOR_ATTACHMENT0+st,ht,0),g(bt)&&u(ht)}n.unbindTexture()}else{let st=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(st,Y.__webglTexture),Vt(st,M),M.mipmaps&&M.mipmaps.length>0)for(let St=0;St<M.mipmaps.length;St++)ut(B.__webglFramebuffer[St],R,M,e.COLOR_ATTACHMENT0,st,St);else ut(B.__webglFramebuffer,R,M,e.COLOR_ATTACHMENT0,st,0);g(M)&&u(st),n.unbindTexture()}R.depthBuffer&&Yt(R)}function zt(R){let M=R.textures;for(let B=0,Y=M.length;B<Y;B++){let j=M[B];if(g(j)){let q=m(R),At=i.get(j).__webglTexture;n.bindTexture(q,At),u(q),n.unbindTexture()}}}let Et=[],Ct=[];function gt(R){if(R.samples>0){if(xt(R)===!1){let M=R.textures,B=R.width,Y=R.height,j=e.COLOR_BUFFER_BIT,q=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,At=i.get(R),st=M.length>1;if(st)for(let bt=0;bt<M.length;bt++)n.bindFramebuffer(e.FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+bt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,At.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+bt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let St=R.texture.mipmaps;St&&St.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let bt=0;bt<M.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),st){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);let nt=i.get(M[bt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,nt,0)}e.blitFramebuffer(0,0,B,Y,0,0,B,Y,j,e.NEAREST),l===!0&&(Et.length=0,Ct.length=0,Et.push(e.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Et.push(q),Ct.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ct)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Et))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<M.length;bt++){n.bindFramebuffer(e.FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+bt,e.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);let nt=i.get(M[bt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,At.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+bt,e.TEXTURE_2D,nt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Ee(R){return Math.min(s.maxSamples,R.samples)}function xt(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(R){let M=r.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ze(R,M){let B=R.colorSpace,Y=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==ir&&B!==Cs&&(te.getTransfer(B)===he?(Y!==pi||j!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=ft,this.setupRenderTarget=N,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=xt}function U3(e,t){function n(i,s=Cs){let a,r=te.getTransfer(s);if(i===Ri)return e.UNSIGNED_BYTE;if(i===xf)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Sf)return e.UNSIGNED_SHORT_5_5_5_1;if(i===$g)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===t0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qg)return e.BYTE;if(i===jg)return e.SHORT;if(i===Oo)return e.UNSIGNED_SHORT;if(i===yf)return e.INT;if(i===Ma)return e.UNSIGNED_INT;if(i===Qi)return e.FLOAT;if(i===Io)return e.HALF_FLOAT;if(i===e0)return e.ALPHA;if(i===n0)return e.RGB;if(i===pi)return e.RGBA;if(i===Ao)return e.DEPTH_COMPONENT;if(i===zo)return e.DEPTH_STENCIL;if(i===i0)return e.RED;if(i===Mf)return e.RED_INTEGER;if(i===s0)return e.RG;if(i===bf)return e.RG_INTEGER;if(i===Tf)return e.RGBA_INTEGER;if(i===Sc||i===Mc||i===bc||i===Tc)if(r===he)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Sc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Sc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ef||i===Af||i===wf||i===Cf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ef)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Af)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rf||i===Df||i===Nf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Rf||i===Df)return r===he?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Nf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uf||i===Lf||i===Of||i===If||i===Pf||i===zf||i===Bf||i===Ff||i===Hf||i===Vf||i===Gf||i===kf||i===Xf||i===qf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Uf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Of)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===If)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ff)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qf)return r===he?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wf||i===Yf||i===Zf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Wf)return r===he?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jf||i===Kf||i===Qf||i===jf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Jf)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Kf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Po?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var L3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,E0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new cc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Ci({vertexShader:L3,fragmentShader:O3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Un(new fc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},A0=class extends Ts{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,v=null,x=typeof XRWebGLBinding<"u",g=new E0,u={},m=n.getContextAttributes(),_=null,y=null,E=[],A=[],w=new Kt,D=null,b=new dn;b.viewport=new Ne;let S=new dn;S.viewport=new Ne;let U=[b,S],O=new lf,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=E[J];return Q===void 0&&(Q=new Do,E[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=E[J];return Q===void 0&&(Q=new Do,E[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=E[J];return Q===void 0&&(Q=new Do,E[J]=Q),Q.getHandSpace()};function Z(J){let Q=A.indexOf(J.inputSource);if(Q===-1)return;let ut=E[Q];ut!==void 0&&(ut.update(J.inputSource,J.frame,c||r),ut.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",$);for(let J=0;J<E.length;J++){let Q=A[J];Q!==null&&(A[J]=null,E[J].disconnect(Q))}F=null,k=null,g.reset();for(let J in u)delete u[J];t.setRenderTarget(_),p=null,f=null,d=null,s=null,y=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await n.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Nt=null,Mt=null;m.depth&&(Mt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ut=m.stencil?zo:Ao,Nt=m.stencil?Po:Ma);let Yt={colorFormat:n.RGBA8,depthFormat:Mt,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Zi(f.textureWidth,f.textureHeight,{format:pi,type:Ri,depthTexture:new lc(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Zi(p.framebufferWidth,p.framebufferHeight,{format:pi,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(J){for(let Q=0;Q<J.removed.length;Q++){let ut=J.removed[Q],Nt=A.indexOf(ut);Nt>=0&&(A[Nt]=null,E[Nt].disconnect(ut))}for(let Q=0;Q<J.added.length;Q++){let ut=J.added[Q],Nt=A.indexOf(ut);if(Nt===-1){for(let Yt=0;Yt<E.length;Yt++)if(Yt>=A.length){A.push(ut),Nt=Yt;break}else if(A[Yt]===null){A[Yt]=ut,Nt=Yt;break}if(Nt===-1)break}let Mt=E[Nt];Mt&&Mt.connect(ut)}}let G=new z,at=new z;function dt(J,Q,ut){G.setFromMatrixPosition(Q.matrixWorld),at.setFromMatrixPosition(ut.matrixWorld);let Nt=G.distanceTo(at),Mt=Q.projectionMatrix.elements,Yt=ut.projectionMatrix.elements,ft=Mt[14]/(Mt[10]-1),N=Mt[14]/(Mt[10]+1),zt=(Mt[9]+1)/Mt[5],Et=(Mt[9]-1)/Mt[5],Ct=(Mt[8]-1)/Mt[0],gt=(Yt[8]+1)/Yt[0],Ee=ft*Ct,xt=ft*gt,Gt=Nt/(-Ct+gt),Ze=Gt*-Ct;if(Q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ze),J.translateZ(Gt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Mt[10]===-1)J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Pe=ft+Gt,R=N+Gt,M=Ee-Ze,B=xt+(Nt-Ze),Y=zt*N/R*Pe,j=Et*N/R*Pe;J.projectionMatrix.makePerspective(M,B,Y,j,Pe,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function mt(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Q=J.near,ut=J.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),O.near=S.near=b.near=Q,O.far=S.far=b.far=ut,(F!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,k=O.far),O.layers.mask=J.layers.mask|6,b.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;let Nt=J.parent,Mt=O.cameras;mt(O,Nt);for(let Yt=0;Yt<Mt.length;Yt++)mt(Mt[Yt],Nt);Mt.length===2?dt(O,b,S):O.projectionMatrix.copy(b.projectionMatrix),Vt(J,O,Nt)};function Vt(J,Q,ut){ut===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(ut.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Gh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(J){return u[J]};let ae=null;function pe(J,Q){if(h=Q.getViewerPose(c||r),v=Q,h!==null){let ut=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Nt=!1;ut.length!==O.cameras.length&&(O.cameras.length=0,Nt=!0);for(let N=0;N<ut.length;N++){let zt=ut[N],Et=null;if(p!==null)Et=p.getViewport(zt);else{let gt=d.getViewSubImage(f,zt);Et=gt.viewport,N===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let Ct=U[N];Ct===void 0&&(Ct=new dn,Ct.layers.enable(N),Ct.viewport=new Ne,U[N]=Ct),Ct.matrix.fromArray(zt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(zt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Et.x,Et.y,Et.width,Et.height),N===0&&(O.matrix.copy(Ct.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Nt===!0&&O.cameras.push(Ct)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let N=d.getDepthInformation(ut[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let N=0;N<ut.length;N++){let zt=ut[N].camera;if(zt){let Et=u[zt];Et||(Et=new cc,u[zt]=Et);let Ct=d.getCameraImage(zt);Et.sourceTexture=Ct}}}}for(let ut=0;ut<E.length;ut++){let Nt=A[ut],Mt=E[ut];Nt!==null&&Mt!==void 0&&Mt.update(Nt,Q,c||r)}ae&&ae(J,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),v=null}let $t=new kb;$t.setAnimationLoop(pe),this.setAnimationLoop=function(J){ae=J},this.dispose=function(){}}},ur=new wi,I3=new Be;function P3(e,t){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,c0(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,m,_,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),d(g,u)):u.isMeshPhongMaterial?(a(g,u),h(g,u)):u.isMeshStandardMaterial?(a(g,u),f(g,u),u.isMeshPhysicalMaterial&&p(g,u,y)):u.isMeshMatcapMaterial?(a(g,u),v(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),x(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,m,_):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Mn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Mn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let m=t.get(u),_=m.envMap,y=m.envMapRotation;_&&(g.envMap.value=_,ur.copy(y),ur.x*=-1,ur.y*=-1,ur.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),g.envMapRotation.value.setFromMatrix4(I3.makeRotationFromEuler(ur)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,m,_){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*m,g.scale.value=_*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,m){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Mn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function x(g,u){let m=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z3(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,_){let y=_.program;i.uniformBlockBinding(m,y)}function c(m,_){let y=s[m.id];y===void 0&&(v(m),y=h(m),s[m.id]=y,m.addEventListener("dispose",g));let E=_.program;i.updateUBOMapping(m,E);let A=t.render.frame;a[m.id]!==A&&(f(m),a[m.id]=A)}function h(m){let _=d();m.__bindingPointIndex=_;let y=e.createBuffer(),E=m.__size,A=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,E,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,y),y}function d(){for(let m=0;m<o;m++)if(r.indexOf(m)===-1)return r.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(m){let _=s[m.id],y=m.uniforms,E=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let A=0,w=y.length;A<w;A++){let D=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,S=D.length;b<S;b++){let U=D[b];if(p(U,A,b,E)===!0){let O=U.__offset,F=Array.isArray(U.value)?U.value:[U.value],k=0;for(let Z=0;Z<F.length;Z++){let X=F[Z],$=x(X);typeof X=="number"||typeof X=="boolean"?(U.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,O+k,U.__data)):X.isMatrix3?(U.__data[0]=X.elements[0],U.__data[1]=X.elements[1],U.__data[2]=X.elements[2],U.__data[3]=0,U.__data[4]=X.elements[3],U.__data[5]=X.elements[4],U.__data[6]=X.elements[5],U.__data[7]=0,U.__data[8]=X.elements[6],U.__data[9]=X.elements[7],U.__data[10]=X.elements[8],U.__data[11]=0):(X.toArray(U.__data,k),k+=$.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,U.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(m,_,y,E){let A=m.value,w=_+"_"+y;if(E[w]===void 0)return typeof A=="number"||typeof A=="boolean"?E[w]=A:E[w]=A.clone(),!0;{let D=E[w];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return E[w]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function v(m){let _=m.uniforms,y=0,E=16;for(let w=0,D=_.length;w<D;w++){let b=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,U=b.length;S<U;S++){let O=b[S],F=Array.isArray(O.value)?O.value:[O.value];for(let k=0,Z=F.length;k<Z;k++){let X=F[k],$=x(X),G=y%E,at=G%$.boundary,dt=G+at;y+=at,dt!==0&&E-dt<$.storage&&(y+=E-dt),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=$.storage}}}let A=y%E;return A>0&&(y+=E-A),m.__size=y,m.__cache={},this}function x(m){let _={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(_.boundary=4,_.storage=4):m.isVector2?(_.boundary=8,_.storage=8):m.isVector3||m.isColor?(_.boundary=16,_.storage=12):m.isVector4?(_.boundary=16,_.storage=16):m.isMatrix3?(_.boundary=48,_.storage=48):m.isMatrix4?(_.boundary=64,_.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),_}function g(m){let _=m.target;_.removeEventListener("dispose",g);let y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),e.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function u(){for(let m in s)e.deleteBuffer(s[m]);r=[],s={},a={}}return{bind:l,update:c,dispose:u}}var id=class{constructor(t={}){let{canvas:n=mb(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let v=new Uint32Array(4),x=new Int32Array(4),g=null,u=null,m=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Zn;let A=0,w=0,D=null,b=-1,S=null,U=new Ne,O=new Ne,F=null,k=new jt(0),Z=0,X=n.width,$=n.height,G=1,at=null,dt=null,mt=new Ne(0,0,X,$),Vt=new Ne(0,0,X,$),ae=!1,pe=new No,$t=!1,J=!1,Q=new Be,ut=new z,Nt=new Ne,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function ft(){return D===null?G:1}let N=i;function zt(T,I){return n.getContext(T,I)}try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",rt,!1),n.addEventListener("webglcontextrestored",vt,!1),n.addEventListener("webglcontextcreationerror",tt,!1),N===null){let I="webgl2";if(N=zt(I,T),N===null)throw zt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Et,Ct,gt,Ee,xt,Gt,Ze,Pe,R,M,B,Y,j,q,At,st,St,bt,nt,ht,Ut,Tt,lt,Ht;function L(){Et=new e2(N),Et.init(),Tt=new U3(N,Et),Ct=new ZR(N,Et,t,Tt),gt=new D3(N,Et),Ct.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),Ee=new s2(N),xt=new v3,Gt=new N3(N,Et,gt,xt,Ct,Tt,Ee),Ze=new KR(y),Pe=new t2(y),R=new uw(N),lt=new WR(N,R),M=new n2(N,R,Ee,lt),B=new r2(N,M,R,Ee),nt=new a2(N,Ct,Gt),st=new JR(xt),Y=new g3(y,Ze,Pe,Et,Ct,lt,st),j=new P3(y,xt),q=new y3,At=new E3(Et),bt=new qR(y,Ze,Pe,gt,B,p,l),St=new C3(y,B,Ct),Ht=new z3(N,Ee,Ct,gt),ht=new YR(N,Et,Ee),Ut=new i2(N,Et,Ee),Ee.programs=Y.programs,y.capabilities=Ct,y.extensions=Et,y.properties=xt,y.renderLists=q,y.shadowMap=St,y.state=gt,y.info=Ee}L();let it=new A0(y,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=Et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(X,$,!1))},this.getSize=function(T){return T.set(X,$)},this.setSize=function(T,I,H=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,$=I,n.width=Math.floor(T*G),n.height=Math.floor(I*G),H===!0&&(n.style.width=T+"px",n.style.height=I+"px"),this.setViewport(0,0,T,I)},this.getDrawingBufferSize=function(T){return T.set(X*G,$*G).floor()},this.setDrawingBufferSize=function(T,I,H){X=T,$=I,G=H,n.width=Math.floor(T*H),n.height=Math.floor(I*H),this.setViewport(0,0,T,I)},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(mt)},this.setViewport=function(T,I,H,V){T.isVector4?mt.set(T.x,T.y,T.z,T.w):mt.set(T,I,H,V),gt.viewport(U.copy(mt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Vt)},this.setScissor=function(T,I,H,V){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,I,H,V),gt.scissor(O.copy(Vt).multiplyScalar(G).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(T){gt.setScissorTest(ae=T)},this.setOpaqueSort=function(T){at=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(T=!0,I=!0,H=!0){let V=0;if(T){let P=!1;if(D!==null){let et=D.texture.format;P=et===Tf||et===bf||et===Mf}if(P){let et=D.texture.type,ct=et===Ri||et===Ma||et===Oo||et===Po||et===xf||et===Sf,_t=bt.getClearColor(),pt=bt.getClearAlpha(),Dt=_t.r,Ot=_t.g,wt=_t.b;ct?(v[0]=Dt,v[1]=Ot,v[2]=wt,v[3]=pt,N.clearBufferuiv(N.COLOR,0,v)):(x[0]=Dt,x[1]=Ot,x[2]=wt,x[3]=pt,N.clearBufferiv(N.COLOR,0,x))}else V|=N.COLOR_BUFFER_BIT}I&&(V|=N.DEPTH_BUFFER_BIT),H&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",vt,!1),n.removeEventListener("webglcontextcreationerror",tt,!1),bt.dispose(),q.dispose(),At.dispose(),xt.dispose(),Ze.dispose(),Pe.dispose(),B.dispose(),lt.dispose(),Ht.dispose(),Y.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ni),it.removeEventListener("sessionend",C0),ba.stop()};function rt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Ee.autoReset,I=St.enabled,H=St.autoUpdate,V=St.needsUpdate,P=St.type;L(),Ee.autoReset=T,St.enabled=I,St.autoUpdate=H,St.needsUpdate=V,St.type=P}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){let I=T.target;I.removeEventListener("dispose",K),yt(I)}function yt(T){Pt(T),xt.remove(T)}function Pt(T){let I=xt.get(T).programs;I!==void 0&&(I.forEach(function(H){Y.releaseProgram(H)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,I,H,V,P,et){I===null&&(I=Mt);let ct=P.isMesh&&P.matrixWorld.determinant()<0,_t=Jb(T,I,H,V,P);gt.setMaterial(V,ct);let pt=H.index,Dt=1;if(V.wireframe===!0){if(pt=M.getWireframeAttribute(H),pt===void 0)return;Dt=2}let Ot=H.drawRange,wt=H.attributes.position,Zt=Ot.start*Dt,fe=(Ot.start+Ot.count)*Dt;et!==null&&(Zt=Math.max(Zt,et.start*Dt),fe=Math.min(fe,(et.start+et.count)*Dt)),pt!==null?(Zt=Math.max(Zt,0),fe=Math.min(fe,pt.count)):wt!=null&&(Zt=Math.max(Zt,0),fe=Math.min(fe,wt.count));let Ue=fe-Zt;if(Ue<0||Ue===1/0)return;lt.setup(P,V,_t,H,pt);let be,me=ht;if(pt!==null&&(be=R.get(pt),me=Ut,me.setIndex(be)),P.isMesh)V.wireframe===!0?(gt.setLineWidth(V.wireframeLinewidth*ft()),me.setMode(N.LINES)):me.setMode(N.TRIANGLES);else if(P.isLine){let Rt=V.linewidth;Rt===void 0&&(Rt=1),gt.setLineWidth(Rt*ft()),P.isLineSegments?me.setMode(N.LINES):P.isLineLoop?me.setMode(N.LINE_LOOP):me.setMode(N.LINE_STRIP)}else P.isPoints?me.setMode(N.POINTS):P.isSprite&&me.setMode(N.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))me.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let Rt=P._multiDrawStarts,Ce=P._multiDrawCounts,ee=P._multiDrawCount,Ln=pt?R.get(pt).bytesPerElement:1,dr=xt.get(V).currentProgram.getUniforms();for(let On=0;On<ee;On++)dr.setValue(N,"_gl_DrawID",On),me.render(Rt[On]/Ln,Ce[On])}else if(P.isInstancedMesh)me.renderInstances(Zt,Ue,P.count);else if(H.isInstancedBufferGeometry){let Rt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ce=Math.min(H.instanceCount,Rt);me.renderInstances(Zt,Ue,Ce)}else me.render(Zt,Ue)};function _e(T,I,H){T.transparent===!0&&T.side===Ki&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Dc(T,I,H),T.side=bs,T.needsUpdate=!0,Dc(T,I,H),T.side=Ki):Dc(T,I,H)}this.compile=function(T,I,H=null){H===null&&(H=T),u=At.get(H),u.init(I),_.push(u),H.traverseVisible(function(P){P.isLight&&P.layers.test(I.layers)&&(u.pushLight(P),P.castShadow&&u.pushShadow(P))}),T!==H&&T.traverseVisible(function(P){P.isLight&&P.layers.test(I.layers)&&(u.pushLight(P),P.castShadow&&u.pushShadow(P))}),u.setupLights();let V=new Set;return T.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let et=P.material;if(et)if(Array.isArray(et))for(let ct=0;ct<et.length;ct++){let _t=et[ct];_e(_t,H,P),V.add(_t)}else _e(et,H,P),V.add(et)}),u=_.pop(),V},this.compileAsync=function(T,I,H=null){let V=this.compile(T,I,H);return new Promise(P=>{function et(){if(V.forEach(function(ct){xt.get(ct).currentProgram.isReady()&&V.delete(ct)}),V.size===0){P(T);return}setTimeout(et,10)}Et.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let re=null;function $i(T){re&&re(T)}function Ni(){ba.stop()}function C0(){ba.start()}let ba=new kb;ba.setAnimationLoop($i),typeof self<"u"&&ba.setContext(self),this.setAnimationLoop=function(T){re=T,it.setAnimationLoop(T),T===null?ba.stop():ba.start()},it.addEventListener("sessionstart",Ni),it.addEventListener("sessionend",C0),this.render=function(T,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,I,D),u=At.get(T,_.length),u.init(I),_.push(u),Q.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),pe.setFromProjectionMatrix(Q,Ei,I.reversedDepth),J=this.localClippingEnabled,$t=st.init(this.clippingPlanes,J),g=q.get(T,m.length),g.init(),m.push(g),it.enabled===!0&&it.isPresenting===!0){let et=y.xr.getDepthSensingMesh();et!==null&&rd(et,I,-1/0,y.sortObjects)}rd(T,I,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(at,dt),Yt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Yt&&bt.addToRenderList(g,T),this.info.render.frame++,$t===!0&&st.beginShadows();let H=u.state.shadowsArray;St.render(H,T,I),$t===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,P=g.transmissive;if(u.setupLights(),I.isArrayCamera){let et=I.cameras;if(P.length>0)for(let ct=0,_t=et.length;ct<_t;ct++){let pt=et[ct];D0(V,P,T,pt)}Yt&&bt.render(T);for(let ct=0,_t=et.length;ct<_t;ct++){let pt=et[ct];R0(g,T,pt,pt.viewport)}}else P.length>0&&D0(V,P,T,I),Yt&&bt.render(T),R0(g,T,I);D!==null&&w===0&&(Gt.updateMultisampleRenderTarget(D),Gt.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(y,T,I),lt.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(u=_[_.length-1],$t===!0&&st.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function rd(T,I,H,V){if(T.visible===!1)return;if(T.layers.test(I.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(I);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||pe.intersectsSprite(T)){V&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);let ct=B.update(T),_t=T.material;_t.visible&&g.push(T,ct,_t,H,Nt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||pe.intersectsObject(T))){let ct=B.update(T),_t=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Nt.copy(ct.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(_t)){let pt=ct.groups;for(let Dt=0,Ot=pt.length;Dt<Ot;Dt++){let wt=pt[Dt],Zt=_t[wt.materialIndex];Zt&&Zt.visible&&g.push(T,ct,Zt,H,Nt.z,wt)}}else _t.visible&&g.push(T,ct,_t,H,Nt.z,null)}}let et=T.children;for(let ct=0,_t=et.length;ct<_t;ct++)rd(et[ct],I,H,V)}function R0(T,I,H,V){let P=T.opaque,et=T.transmissive,ct=T.transparent;u.setupLightsView(H),$t===!0&&st.setGlobalState(y.clippingPlanes,H),V&&gt.viewport(U.copy(V)),P.length>0&&Rc(P,I,H),et.length>0&&Rc(et,I,H),ct.length>0&&Rc(ct,I,H),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function D0(T,I,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[V.id]===void 0&&(u.state.transmissionRenderTarget[V.id]=new Zi(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?Io:Ri,minFilter:Sa,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let et=u.state.transmissionRenderTarget[V.id],ct=V.viewport||U;et.setSize(ct.z*y.transmissionResolutionScale,ct.w*y.transmissionResolutionScale);let _t=y.getRenderTarget(),pt=y.getActiveCubeFace(),Dt=y.getActiveMipmapLevel();y.setRenderTarget(et),y.getClearColor(k),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&bt.render(H);let Ot=y.toneMapping;y.toneMapping=ws;let wt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),u.setupLightsView(V),$t===!0&&st.setGlobalState(y.clippingPlanes,V),Rc(T,H,V),Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let fe=0,Ue=I.length;fe<Ue;fe++){let be=I[fe],me=be.object,Rt=be.geometry,Ce=be.material,ee=be.group;if(Ce.side===Ki&&me.layers.test(V.layers)){let Ln=Ce.side;Ce.side=Mn,Ce.needsUpdate=!0,N0(me,H,V,Rt,Ce,ee),Ce.side=Ln,Ce.needsUpdate=!0,Zt=!0}}Zt===!0&&(Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et))}y.setRenderTarget(_t,pt,Dt),y.setClearColor(k,Z),wt!==void 0&&(V.viewport=wt),y.toneMapping=Ot}function Rc(T,I,H){let V=I.isScene===!0?I.overrideMaterial:null;for(let P=0,et=T.length;P<et;P++){let ct=T[P],_t=ct.object,pt=ct.geometry,Dt=ct.group,Ot=ct.material;Ot.allowOverride===!0&&V!==null&&(Ot=V),_t.layers.test(H.layers)&&N0(_t,I,H,pt,Ot,Dt)}}function N0(T,I,H,V,P,et){T.onBeforeRender(y,I,H,V,P,et),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),P.onBeforeRender(y,I,H,V,T,et),P.transparent===!0&&P.side===Ki&&P.forceSinglePass===!1?(P.side=Mn,P.needsUpdate=!0,y.renderBufferDirect(H,I,V,P,T,et),P.side=bs,P.needsUpdate=!0,y.renderBufferDirect(H,I,V,P,T,et),P.side=Ki):y.renderBufferDirect(H,I,V,P,T,et),T.onAfterRender(y,I,H,V,P,et)}function Dc(T,I,H){I.isScene!==!0&&(I=Mt);let V=xt.get(T),P=u.state.lights,et=u.state.shadowsArray,ct=P.state.version,_t=Y.getParameters(T,P.state,et,I,H),pt=Y.getProgramCacheKey(_t),Dt=V.programs;V.environment=T.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(T.isMeshStandardMaterial?Pe:Ze).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?I.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",K),Dt=new Map,V.programs=Dt);let Ot=Dt.get(pt);if(Ot!==void 0){if(V.currentProgram===Ot&&V.lightsStateVersion===ct)return L0(T,_t),Ot}else _t.uniforms=Y.getUniforms(T),T.onBeforeCompile(_t,y),Ot=Y.acquireProgram(_t,pt),Dt.set(pt,Ot),V.uniforms=_t.uniforms;let wt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(wt.clippingPlanes=st.uniform),L0(T,_t),V.needsLights=Qb(T),V.lightsStateVersion=ct,V.needsLights&&(wt.ambientLightColor.value=P.state.ambient,wt.lightProbe.value=P.state.probe,wt.directionalLights.value=P.state.directional,wt.directionalLightShadows.value=P.state.directionalShadow,wt.spotLights.value=P.state.spot,wt.spotLightShadows.value=P.state.spotShadow,wt.rectAreaLights.value=P.state.rectArea,wt.ltc_1.value=P.state.rectAreaLTC1,wt.ltc_2.value=P.state.rectAreaLTC2,wt.pointLights.value=P.state.point,wt.pointLightShadows.value=P.state.pointShadow,wt.hemisphereLights.value=P.state.hemi,wt.directionalShadowMap.value=P.state.directionalShadowMap,wt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,wt.spotShadowMap.value=P.state.spotShadowMap,wt.spotLightMatrix.value=P.state.spotLightMatrix,wt.spotLightMap.value=P.state.spotLightMap,wt.pointShadowMap.value=P.state.pointShadowMap,wt.pointShadowMatrix.value=P.state.pointShadowMatrix),V.currentProgram=Ot,V.uniformsList=null,Ot}function U0(T){if(T.uniformsList===null){let I=T.currentProgram.getUniforms();T.uniformsList=Ho.seqWithValue(I.seq,T.uniforms)}return T.uniformsList}function L0(T,I){let H=xt.get(T);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function Jb(T,I,H,V,P){I.isScene!==!0&&(I=Mt),Gt.resetTextureUnits();let et=I.fog,ct=V.isMeshStandardMaterial?I.environment:null,_t=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ir,pt=(V.isMeshStandardMaterial?Pe:Ze).get(V.envMap||ct),Dt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ot=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),wt=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,fe=!!H.morphAttributes.color,Ue=ws;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ue=y.toneMapping);let be=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=be!==void 0?be.length:0,Rt=xt.get(V),Ce=u.state.lights;if($t===!0&&(J===!0||T!==S)){let gn=T===S&&V.id===b;st.setState(V,T,gn)}let ee=!1;V.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Ce.state.version||Rt.outputColorSpace!==_t||P.isBatchedMesh&&Rt.batching===!1||!P.isBatchedMesh&&Rt.batching===!0||P.isBatchedMesh&&Rt.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&Rt.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&Rt.instancing===!1||!P.isInstancedMesh&&Rt.instancing===!0||P.isSkinnedMesh&&Rt.skinning===!1||!P.isSkinnedMesh&&Rt.skinning===!0||P.isInstancedMesh&&Rt.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Rt.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Rt.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Rt.instancingMorph===!1&&P.morphTexture!==null||Rt.envMap!==pt||V.fog===!0&&Rt.fog!==et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==st.numPlanes||Rt.numIntersection!==st.numIntersection)||Rt.vertexAlphas!==Dt||Rt.vertexTangents!==Ot||Rt.morphTargets!==wt||Rt.morphNormals!==Zt||Rt.morphColors!==fe||Rt.toneMapping!==Ue||Rt.morphTargetsCount!==me)&&(ee=!0):(ee=!0,Rt.__version=V.version);let Ln=Rt.currentProgram;ee===!0&&(Ln=Dc(V,I,P));let dr=!1,On=!1,Go=!1,Re=Ln.getUniforms(),$n=Rt.uniforms;if(gt.useProgram(Ln.program)&&(dr=!0,On=!0,Go=!0),V.id!==b&&(b=V.id,On=!0),dr||S!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Re.setValue(N,"projectionMatrix",T.projectionMatrix),Re.setValue(N,"viewMatrix",T.matrixWorldInverse);let bn=Re.map.cameraPosition;bn!==void 0&&bn.setValue(N,ut.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&Re.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Re.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,On=!0,Go=!0)}if(P.isSkinnedMesh){Re.setOptional(N,P,"bindMatrix"),Re.setOptional(N,P,"bindMatrixInverse");let gn=P.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Re.setValue(N,"boneTexture",gn.boneTexture,Gt))}P.isBatchedMesh&&(Re.setOptional(N,P,"batchingTexture"),Re.setValue(N,"batchingTexture",P._matricesTexture,Gt),Re.setOptional(N,P,"batchingIdTexture"),Re.setValue(N,"batchingIdTexture",P._indirectTexture,Gt),Re.setOptional(N,P,"batchingColorTexture"),P._colorsTexture!==null&&Re.setValue(N,"batchingColorTexture",P._colorsTexture,Gt));let ti=H.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&nt.update(P,H,Ln),(On||Rt.receiveShadow!==P.receiveShadow)&&(Rt.receiveShadow=P.receiveShadow,Re.setValue(N,"receiveShadow",P.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&($n.envMap.value=pt,$n.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&($n.envMapIntensity.value=I.environmentIntensity),On&&(Re.setValue(N,"toneMappingExposure",y.toneMappingExposure),Rt.needsLights&&Kb($n,Go),et&&V.fog===!0&&j.refreshFogUniforms($n,et),j.refreshMaterialUniforms($n,V,G,$,u.state.transmissionRenderTarget[T.id]),Ho.upload(N,U0(Rt),$n,Gt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ho.upload(N,U0(Rt),$n,Gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Re.setValue(N,"center",P.center),Re.setValue(N,"modelViewMatrix",P.modelViewMatrix),Re.setValue(N,"normalMatrix",P.normalMatrix),Re.setValue(N,"modelMatrix",P.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let gn=V.uniformsGroups;for(let bn=0,od=gn.length;bn<od;bn++){let Ta=gn[bn];Ht.update(Ta,Ln),Ht.bind(Ta,Ln)}}return Ln}function Kb(T,I){T.ambientLightColor.needsUpdate=I,T.lightProbe.needsUpdate=I,T.directionalLights.needsUpdate=I,T.directionalLightShadows.needsUpdate=I,T.pointLights.needsUpdate=I,T.pointLightShadows.needsUpdate=I,T.spotLights.needsUpdate=I,T.spotLightShadows.needsUpdate=I,T.rectAreaLights.needsUpdate=I,T.hemisphereLights.needsUpdate=I}function Qb(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,I,H){let V=xt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),xt.get(T.texture).__webglTexture=I,xt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,I){let H=xt.get(T);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0};let jb=N.createFramebuffer();this.setRenderTarget=function(T,I=0,H=0){D=T,A=I,w=H;let V=!0,P=null,et=!1,ct=!1;if(T){let pt=xt.get(T);if(pt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(T);else if(pt.__hasExternalTextures)Gt.rebindTextures(T,xt.get(T.texture).__webglTexture,xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let wt=T.depthTexture;if(pt.__boundDepthTexture!==wt){if(wt!==null&&xt.has(wt)&&(T.width!==wt.image.width||T.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ct=!0);let Ot=xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[I])?P=Ot[I][H]:P=Ot[I],et=!0):T.samples>0&&Gt.useMultisampledRTT(T)===!1?P=xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?P=Ot[H]:P=Ot,U.copy(T.viewport),O.copy(T.scissor),F=T.scissorTest}else U.copy(mt).multiplyScalar(G).floor(),O.copy(Vt).multiplyScalar(G).floor(),F=ae;if(H!==0&&(P=jb),gt.bindFramebuffer(N.FRAMEBUFFER,P)&&V&&gt.drawBuffers(T,P),gt.viewport(U),gt.scissor(O),gt.setScissorTest(F),et){let pt=xt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,H)}else if(ct){let pt=I;for(let Dt=0;Dt<T.textures.length;Dt++){let Ot=xt.get(T.textures[Dt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Dt,Ot.__webglTexture,H,pt)}}else if(T!==null&&H!==0){let pt=xt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,H)}b=-1},this.readRenderTargetPixels=function(T,I,H,V,P,et,ct,_t=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(pt=pt[ct]),pt){gt.bindFramebuffer(N.FRAMEBUFFER,pt);try{let Dt=T.textures[_t],Ot=Dt.format,wt=Dt.type;if(!Ct.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=T.width-V&&H>=0&&H<=T.height-P&&(T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_t),N.readPixels(I,H,V,P,Tt.convert(Ot),Tt.convert(wt),et))}finally{let Dt=D!==null?xt.get(D).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,I,H,V,P,et,ct,_t=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(pt=pt[ct]),pt)if(I>=0&&I<=T.width-V&&H>=0&&H<=T.height-P){gt.bindFramebuffer(N.FRAMEBUFFER,pt);let Dt=T.textures[_t],Ot=Dt.format,wt=Dt.type;if(!Ct.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.bufferData(N.PIXEL_PACK_BUFFER,et.byteLength,N.STREAM_READ),T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_t),N.readPixels(I,H,V,P,Tt.convert(Ot),Tt.convert(wt),0);let fe=D!==null?xt.get(D).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,fe);let Ue=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gb(N,Ue,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,et),N.deleteBuffer(Zt),N.deleteSync(Ue),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,I=null,H=0){let V=Math.pow(2,-H),P=Math.floor(T.image.width*V),et=Math.floor(T.image.height*V),ct=I!==null?I.x:0,_t=I!==null?I.y:0;Gt.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,ct,_t,P,et),gt.unbindTexture()};let $b=N.createFramebuffer(),t1=N.createFramebuffer();this.copyTextureToTexture=function(T,I,H=null,V=null,P=0,et=null){et===null&&(P!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=P,P=0):et=0);let ct,_t,pt,Dt,Ot,wt,Zt,fe,Ue,be=T.isCompressedTexture?T.mipmaps[et]:T.image;if(H!==null)ct=H.max.x-H.min.x,_t=H.max.y-H.min.y,pt=H.isBox3?H.max.z-H.min.z:1,Dt=H.min.x,Ot=H.min.y,wt=H.isBox3?H.min.z:0;else{let ti=Math.pow(2,-P);ct=Math.floor(be.width*ti),_t=Math.floor(be.height*ti),T.isDataArrayTexture?pt=be.depth:T.isData3DTexture?pt=Math.floor(be.depth*ti):pt=1,Dt=0,Ot=0,wt=0}V!==null?(Zt=V.x,fe=V.y,Ue=V.z):(Zt=0,fe=0,Ue=0);let me=Tt.convert(I.format),Rt=Tt.convert(I.type),Ce;I.isData3DTexture?(Gt.setTexture3D(I,0),Ce=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Gt.setTexture2DArray(I,0),Ce=N.TEXTURE_2D_ARRAY):(Gt.setTexture2D(I,0),Ce=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let ee=N.getParameter(N.UNPACK_ROW_LENGTH),Ln=N.getParameter(N.UNPACK_IMAGE_HEIGHT),dr=N.getParameter(N.UNPACK_SKIP_PIXELS),On=N.getParameter(N.UNPACK_SKIP_ROWS),Go=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Dt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ot),N.pixelStorei(N.UNPACK_SKIP_IMAGES,wt);let Re=T.isDataArrayTexture||T.isData3DTexture,$n=I.isDataArrayTexture||I.isData3DTexture;if(T.isDepthTexture){let ti=xt.get(T),gn=xt.get(I),bn=xt.get(ti.__renderTarget),od=xt.get(gn.__renderTarget);gt.bindFramebuffer(N.READ_FRAMEBUFFER,bn.__webglFramebuffer),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,od.__webglFramebuffer);for(let Ta=0;Ta<pt;Ta++)Re&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.get(T).__webglTexture,P,wt+Ta),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.get(I).__webglTexture,et,Ue+Ta)),N.blitFramebuffer(Dt,Ot,ct,_t,Zt,fe,ct,_t,N.DEPTH_BUFFER_BIT,N.NEAREST);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(P!==0||T.isRenderTargetTexture||xt.has(T)){let ti=xt.get(T),gn=xt.get(I);gt.bindFramebuffer(N.READ_FRAMEBUFFER,$b),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,t1);for(let bn=0;bn<pt;bn++)Re?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ti.__webglTexture,P,wt+bn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ti.__webglTexture,P),$n?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gn.__webglTexture,et,Ue+bn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gn.__webglTexture,et),P!==0?N.blitFramebuffer(Dt,Ot,ct,_t,Zt,fe,ct,_t,N.COLOR_BUFFER_BIT,N.NEAREST):$n?N.copyTexSubImage3D(Ce,et,Zt,fe,Ue+bn,Dt,Ot,ct,_t):N.copyTexSubImage2D(Ce,et,Zt,fe,Dt,Ot,ct,_t);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else $n?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ce,et,Zt,fe,Ue,ct,_t,pt,me,Rt,be.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,et,Zt,fe,Ue,ct,_t,pt,me,be.data):N.texSubImage3D(Ce,et,Zt,fe,Ue,ct,_t,pt,me,Rt,be):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,et,Zt,fe,ct,_t,me,Rt,be.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,et,Zt,fe,be.width,be.height,me,be.data):N.texSubImage2D(N.TEXTURE_2D,et,Zt,fe,ct,_t,me,Rt,be);N.pixelStorei(N.UNPACK_ROW_LENGTH,ee),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ln),N.pixelStorei(N.UNPACK_SKIP_PIXELS,dr),N.pixelStorei(N.UNPACK_SKIP_ROWS,On),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Go),et===0&&I.generateMipmaps&&N.generateMipmap(Ce),gt.unbindTexture()},this.initRenderTarget=function(T){xt.get(T).__webglFramebuffer===void 0&&Gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Gt.setTextureCube(T,0):T.isData3DTexture?Gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Gt.setTexture2DArray(T,0):Gt.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){A=0,w=0,D=null,gt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),n.unpackColorSpace=te._getUnpackColorSpace()}};var wc=new z;function mi(e,t,n,i,s,a){let r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;wc.copy(t),wc[i]=0,wc.normalize();let c=.5*r/(r+o),h=1-wc.angleTo(e)/l;return Math.sign(wc[n])===1?h*c:o/(r+o)+c+c*(1-h)}var ad=class e extends _a{constructor(t=1,n=1,i=1,s=2,a=.1){let r=s*2+1;if(a=Math.min(t/2,n/2,i/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:s,radius:a},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,h=new z(t,n,i).divideScalar(2).subScalar(a),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,v=d.length/6,x=new z,g=.5/r;for(let u=0,m=0;u<d.length;u+=3,m+=2)switch(l.fromArray(d,u),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[u+0]=h.x*Math.sign(l.x)+c.x*a,d[u+1]=h.y*Math.sign(l.y)+c.y*a,d[u+2]=h.z*Math.sign(l.z)+c.z*a,f[u+0]=c.x,f[u+1]=c.y,f[u+2]=c.z,Math.floor(u/v)){case 0:x.set(1,0,0),p[m+0]=mi(x,c,"z","y",a,i),p[m+1]=1-mi(x,c,"y","z",a,n);break;case 1:x.set(-1,0,0),p[m+0]=1-mi(x,c,"z","y",a,i),p[m+1]=1-mi(x,c,"y","z",a,n);break;case 2:x.set(0,1,0),p[m+0]=1-mi(x,c,"x","z",a,t),p[m+1]=mi(x,c,"z","x",a,i);break;case 3:x.set(0,-1,0),p[m+0]=1-mi(x,c,"x","z",a,t),p[m+1]=1-mi(x,c,"z","x",a,i);break;case 4:x.set(0,0,1),p[m+0]=1-mi(x,c,"x","y",a,t),p[m+1]=1-mi(x,c,"y","x",a,n);break;case 5:x.set(0,0,-1),p[m+0]=mi(x,c,"x","y",a,t),p[m+1]=1-mi(x,c,"y","x",a,n);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Cc({mode:e,meter:t}){let n=(0,jn.useRef)(null),i=(0,jn.useRef)(e),[s,a]=(0,jn.useState)(!1);return i.current=e,(0,jn.useEffect)(()=>{let r=n.current,o;try{o=new id({alpha:!0,antialias:!0})}catch{a(!0);return}o.setPixelRatio(Math.min(devicePixelRatio,1.75)),r.append(o.domElement);let l=new oc,c=new dn(36,1,.1,30);c.position.z=7;let h=new Ss;l.add(h);function d(A,w,D,b,S,U=h,O=!1){let F=O?new sr({color:w}):new dc({color:w,roughness:.26,metalness:.18}),k=new Un(A,F);return U.add(k),k.position.set(D,b,S),k}let f=(A,w,D,b)=>new ad(A,w,D,6,b);d(f(2.35,1.74,1.48,.64),15988223,0,0,0),d(f(2.02,1.32,.52,.26),1578037,0,0,.58);let p=[];for(let A of[-1,1])d(f(.36,.8,.73,.17),7689467,A*1.15,0,0),d(new Uo(.14,24,20),11141084,A*1.31,0,0),p.push(d(f(.16,.39,.09,.045),8977115,A*.4,.07,.86,h,!0));let v=d(new Lo(.15,.026,10,36,Math.PI),12779506,0,-.15,.87,h,!0);v.rotation.z=Math.PI,d(new uc(.034,.05,.45),5325716,0,1,0),d(new Uo(.14),8674303,0,1.26,0),d(new Lo(1.67,.025,12,100),12958463,0,-.78,0,l).rotation.set(1.24,.15,-.2);let g=Array.from({length:9},(A,w)=>d(new hc(.055+w%3*.025),w%2?9730810:6678481,0,0,0,l));l.add(new gc(16777215,9863935,2));for(let[A,w,D,b]of[[3,4,4,16777215],[-3,1,1,11001599],[-1,3,-3,16041215]]){let S=new _c(b,2.1);S.position.set(A,w,D),l.add(S)}let u=matchMedia("(prefers-reduced-motion: reduce)"),m;function _(A){let w=u.matches?0:A/1e3;h.position.y=Math.sin(w*1.8)*.105,h.rotation.set(.06*Math.cos(w*2),-.24+.19*Math.sin(w),i.current==="Listening"?.15:.055*Math.sin(w*1.5)),p.forEach(D=>D.scale.y=w%4>3.85?.12:1),v.scale.y=i.current==="Speaking"?.15+1.55*(t?.current||0):.68,v.scale.x=i.current==="Speaking"?1-.22*(t?.current||0):1,g.forEach((D,b)=>{let S=b*2.4+w*.28;D.position.set(1.85*Math.cos(S),1.65*Math.sin(S),-.6+Math.sin(b)),D.rotation.y=w+b}),o.render(l,c),u.matches||(m=requestAnimationFrame(_))}function y(){cancelAnimationFrame(m);let{clientWidth:A,clientHeight:w}=r;!A||!w||(c.aspect=A/w,c.position.z=7/Math.min(1,A/w),c.updateProjectionMatrix(),o.setSize(A,w),_(performance.now()))}let E=new ResizeObserver(y);return E.observe(r),u.addEventListener("change",y),()=>{E.disconnect(),u.removeEventListener("change",y),cancelAnimationFrame(m),l.traverse(A=>{A.isMesh&&(A.material.dispose(),A.geometry.dispose())}),o.dispose(),o.domElement.remove()}},[]),jn.default.createElement("div",{className:"stage"},jn.default.createElement("div",{ref:n,className:"space","aria-hidden":"true"},s&&jn.default.createElement("div",{className:"face"},"\u25CF\u203F\u25CF")),jn.default.createElement("span",{className:"status"},jn.default.createElement("i",null)," ",e||"Ready to practice"))}async function Di(e,t,n){let i=t instanceof FormData,s=await fetch("/api/"+e,{method:n||(t?"POST":"GET"),headers:{"X-Hirenza":"1",...i?{}:{"Content-Type":"application/json"}},body:i?t:JSON.stringify(t)});if(s.status===204)return;let a=await s.json();if(!s.ok)throw Object.assign(new Error(a.detail),{status:s.status});return a}function F3(){let[e,t]=(0,C.useState)(()=>localStorage.hirTheme==="dark");(0,C.useEffect)(()=>{document.body.classList.toggle("dark",e),localStorage.hirTheme=e?"dark":"light"},[e]);let[n,i]=(0,C.useState)(),[s,a]=(0,C.useState)(null),[r,o]=(0,C.useState)(""),[l,c]=(0,C.useState)(!1);async function h(p){if(!l){o(""),c(!0);try{await p()}catch(v){v.status===401&&i(null),o(v.message)}finally{c(!1)}}}async function d(){let p=await Di("dashboard");i(p),a(null)}(0,C.useEffect)(()=>{d().catch(p=>{i(null),p.status!==401&&o(p.message)})},[]);let f={user:n,session:s,run:h,home:d,setSession:a,busy:l};return C.default.createElement(C.default.Fragment,null,C.default.createElement("header",null,C.default.createElement("strong",null,C.default.createElement("b",null,"H")," Hirenza"),C.default.createElement("button",{className:"link theme",onClick:()=>t(!e)},e?"\u2600 Light":"\u263E Dark"),n&&C.default.createElement("nav",null,C.default.createElement("button",{disabled:l,className:"link",onClick:()=>h(d)},"Dashboard"),C.default.createElement("button",{className:"quiet",disabled:l,onClick:()=>h(async()=>{await Di("logout",{}),i(null),a(null)})},"Sign out"))),r&&C.default.createElement("div",{role:"alert"},r),l&&C.default.createElement("div",{className:"loading",role:"status"},"Working\u2026"),C.default.createElement("main",null,n===void 0?"Loading\u2026":n?s?s.report?C.default.createElement(X3,{...f}):C.default.createElement(G3,{key:s.id,...f}):C.default.createElement(V3,{...f}):C.default.createElement(H3,{...f})))}function H3({run:e,home:t,busy:n}){let[i,s]=(0,C.useState)(!1),[a,r]=(0,C.useState)(""),[o,l]=(0,C.useState)(!0),[c,h]=(0,C.useState)(!1);return(0,C.useEffect)(()=>{Di("config").then(d=>h(d.invite)).catch(()=>h(!0))},[]),C.default.createElement("div",{className:"columns"},C.default.createElement("div",null,C.default.createElement(Cc,null),C.default.createElement("small",null,"INTERVIEW STUDIO"),C.default.createElement("h1",null,"Find your words.",C.default.createElement("br",null),C.default.createElement("em",null,"Own the interview.")),C.default.createElement("p",null,"Practice out loud, tackle a coding problem and leave with a plan for your next round.")),C.default.createElement("form",{onSubmit:d=>{d.preventDefault();let f=Object.fromEntries(new FormData(d.target));e(async()=>{if(i){await Di("recover",f),s(!1),l(!1),r("Password reset. Sign in with your new password.");return}await Di(o?"register":"login",f),await t()})}},C.default.createElement("small",null,"YOUR WORKSPACE"),a&&C.default.createElement("aside",null,a),C.default.createElement("h2",null,i?"Reset password":o?"Create your account":"Welcome back"),C.default.createElement("label",null,"Username",C.default.createElement("input",{name:"name",autoComplete:"username",required:!0,pattern:"[A-Za-z0-9_\\-]{3,32}",placeholder:"3\u201332 letters, digits, _ or -"})),C.default.createElement("label",null,i?"New password":"Password",C.default.createElement("input",{name:"password",type:"password",autoComplete:o?"new-password":"current-password",minLength:"10",maxLength:"128",required:!0,placeholder:"At least 10 characters"})),i&&C.default.createElement("label",null,"One-time recovery code",C.default.createElement("input",{name:"code",required:!0,type:"password",autoComplete:"off"})),o&&!i&&c&&C.default.createElement("label",null,"Signup code",C.default.createElement("input",{name:"invite",type:"password",required:!0,maxLength:128})),C.default.createElement("button",{disabled:n},i?"Reset password":o?"Create account":"Sign in"," \u2192"),C.default.createElement("button",{type:"button",className:"link",onClick:()=>{s(!1),l(!o),r("")}},o?"Already registered? Sign in":"Create an account"),!o&&C.default.createElement("button",{type:"button",className:"link",onClick:()=>{s(!i),r("")}},i?"Back to sign in":"Recover with a code")))}function V3({user:e,run:t,setSession:n,busy:i,home:s,setUser:a}){let[r,o]=(0,C.useState)(""),[l,c]=(0,C.useState)(""),[h,d]=(0,C.useState)(!1),[f,p]=(0,C.useState)(!1),v=e.history.filter(x=>x.report).length;return C.default.createElement(C.default.Fragment,null,C.default.createElement("div",{className:"columns"},C.default.createElement("div",null,C.default.createElement("small",null,"YOUR DASHBOARD"),C.default.createElement("h1",null,"Hi, ",e.name,".",C.default.createElement("br",null),C.default.createElement("em",null,"Ready to practice?")),C.default.createElement("p",null,v," completed \xB7 ",e.history.length-v," in progress"),C.default.createElement(Cc,null)),C.default.createElement("form",{onSubmit:x=>{x.preventDefault();let g=x.target.roleField.value,u=x.target.level.value,m=x.target.focusTopic.value;localStorage.hirNarrate=x.target.narrate.checked?"yes":"no",t(async()=>n(await Di("interviews",{role:g,ai:f,resume:r,level:u,focus:m})))}},C.default.createElement("small",null,"5 QUESTIONS \xB7 SELF-PACED"),C.default.createElement("h2",null,"Set up an interview"),C.default.createElement("label",null,"Target role",C.default.createElement("select",{name:"roleField"},e.roles.map(x=>C.default.createElement("option",{key:x},x)))),C.default.createElement("label",null,"Experience",C.default.createElement("select",{name:"level",defaultValue:"Mid-level"},C.default.createElement("option",null,"Junior"),C.default.createElement("option",null,"Mid-level"),C.default.createElement("option",null,"Senior"))),C.default.createElement("label",null,"Job focus (optional)",C.default.createElement("input",{name:"focusTopic",maxLength:180,placeholder:"e.g. REST API design and caching"})),C.default.createElement("label",null,C.default.createElement("input",{name:"narrate",type:"checkbox",defaultChecked:localStorage.hirNarrate!=="no"})," ","Read every question aloud"," ",e.voice?"via Groq (shares prompts)":""),C.default.createElement("div",{className:"resume-box"},C.default.createElement("label",null,"Upload resume ",C.default.createElement("span",null,"\xB7 optional"),C.default.createElement("input",{type:"file",disabled:i,accept:".pdf,.docx,.txt",onChange:x=>{let g=x.target.files[0];g&&(x.target.value="",o(""),c(""),d(!0),t(async()=>{if(g.size>2e6)throw Error("Choose a file up to 2 MB.");let u=new FormData;u.append("file",g);let m=await Di("resume",u);o(m.text),c(g.name+(m.truncated?" \xB7 Shortened. Review the excerpt below.":" \xB7 Text extracted"))}))}})),C.default.createElement("p",null,"PDF, DOCX or TXT \xB7 2 MB \xB7 First 4 PDF pages"),h?C.default.createElement(C.default.Fragment,null,C.default.createElement("div",{role:"status"},l),C.default.createElement("textarea",{"aria-label":"Resume",value:r,disabled:i,maxLength:6e3,onChange:x=>o(x.target.value),placeholder:"Paste relevant projects, skills and experience."}),C.default.createElement("div",{className:"row"},C.default.createElement("span",null,r.length," / 6000"),C.default.createElement("button",{type:"button",disabled:i,className:"quiet",onClick:()=>{o(""),c(""),d(!1)}},"Remove")),C.default.createElement("p",null,"Remove contact details before starting. Questions can quote your resume and are saved with your answers.")):C.default.createElement("button",{className:"quiet",type:"button",onClick:()=>d(!0)},"Paste experience"),r.trim()&&C.default.createElement("strong",null,"Resume interview \xB7 4 tailored questions + 1 follow-up")),C.default.createElement("label",null,C.default.createElement("input",{type:"checkbox",checked:f,disabled:!e.ai,onChange:x=>p(x.target.checked)})," ","AI coaching ",e.ai?"":"\xB7 unavailable"),C.default.createElement("p",null,f?"Job focus, resume text and answers will be sent to the configured AI provider for questions and feedback.":"Guided practice scores answer structure with a checklist. Enable AI coaching for a review of correctness and relevance."," ","Submitted answers are saved in your account."),C.default.createElement("button",{disabled:i},"Start interview \u2192"))),C.default.createElement(W3,{history:e.history}),C.default.createElement(q3,{busy:i,run:t,setUser:a}),C.default.createElement("h2",null,"Recent interviews"),!e.history.length&&C.default.createElement("section",null,"Your first saved session will appear here."),e.history.map(x=>C.default.createElement("section",{className:"row",key:x.id},C.default.createElement("div",null,C.default.createElement("strong",null,x.role),C.default.createElement("p",null,new Date(x.created).toLocaleString()," \xB7 ",x.ai?"AI":"Guided",x.report?.points!=null&&` \xB7 ${x.report.points}/100 \xB7 \u2605 ${x.report.rating}/5`)),C.default.createElement("nav",null,C.default.createElement("button",{disabled:i,onClick:()=>t(async()=>n(await Di("interviews/"+x.id)))},x.report?"Report":"Resume"),C.default.createElement("button",{disabled:i,className:"quiet",onClick:()=>{confirm("Permanently delete this interview and its answers?")&&t(async()=>{await Di("interviews/"+x.id,void 0,"DELETE"),await s()})}},"Delete")))))}function G3(e){let[t,n]=(0,C.useState)(localStorage.hirNarrate!=="no"),[i,s]=(0,C.useState)(Number(localStorage.hirRate)||1),a=C.default.createElement(Y3,null);return C.default.createElement("div",{className:"studio"},C.default.createElement("div",{className:"toolbar"},C.default.createElement("small",null,"\u25CF Interview room"),C.default.createElement("label",null,C.default.createElement("input",{type:"checkbox",checked:t,onChange:r=>{let o=r.target.checked;localStorage.hirNarrate=o?"yes":"no",n(o)}})," ","Auto-read"),C.default.createElement("label",null,"Speed"," ",C.default.createElement("select",{"aria-label":"Voice speed",value:i,onChange:r=>{localStorage.hirRate=r.target.value,s(Number(r.target.value))}},[.8,1,1.2,1.5].map(r=>C.default.createElement("option",{key:r,value:r},r,"\xD7")))),C.default.createElement(Z3,{key:e.session.answers.length})),C.default.createElement(k3,{...e,auto:t,speed:i}),a)}function k3({session:e,run:t,busy:n,setSession:i,auto:s,speed:a,user:r}){let[o,l]=(0,C.useState)(""),[c,h]=(0,C.useState)(""),[d,f]=(0,C.useState)(""),p=(0,C.useRef)(null),v=(0,C.useRef)(null),x=(0,C.useRef)(null),g=e.answers.length,u=e.questions[g],m=window.SpeechRecognition||window.webkitSpeechRecognition,[_,y]=(0,C.useState)("hannah"),[E,A]=(0,C.useState)(!1),[w,D]=(0,C.useState)(""),b=(0,C.useRef)(!1),S=(0,C.useRef)(null),U=(0,C.useRef)(null),O=(0,C.useRef)(0),F=(0,C.useRef)(null),k=(0,C.useRef)(new Map),Z=(0,C.useRef)(o);Z.current=o;let X="/api/interviews/"+e.id,$=r.voice&&_!=="device",G=(0,C.useRef)(null);(0,C.useEffect)(()=>{if(!G.current)return;let ft=G.current,N=setInterval(()=>{ft.style.setProperty("--level",O.current)},60);return()=>clearInterval(N)},[]);function at(ft){b.current=ft,A(ft)}function dt(){S.current?.abort(),S.current=null,F.current=null,O.current=0}function mt(){at(!1),ut()}function Vt(){ut(),f("");let ft=new AbortController;return S.current=ft,ft.signal}function ae(){return U.current||(U.current=new AudioContext),U.current}function pe(ft){ut(),t(async()=>{try{i(await Di("interviews/"+e.id+"/answers",{index:g,answer:ft}))}catch(N){throw at(!1),N}})}function $t(){h(""),b.current&&!Z.current&&!document.hidden&&(v.current=setTimeout(()=>Q(!0),450))}async function J(){let ft=Vt();if(!$){Nt();return}try{await B0({url:X,index:g,voice:_,ctx:ae(),speed:a,signal:ft,meter:O,mode:h,cache:k.current}),ft.aborted||$t()}catch(N){if(ft.aborted)return;D(N.message+" Trying backup narration.");try{await F0({prompt:u.prompt,ctx:ae(),signal:ft,meter:O,mode:h,speed:a}),ft.aborted||(D("Using built-in neural narration."),$t())}catch{ft.aborted||Nt()}}}async function Q(ft=!1){let N=Vt();ft||at(!1);try{let zt=await V0({url:X,index:g,ctx:ae(),signal:N,meter:O,mode:h,finish:F});if(N.aborted)return;let Et=(Z.current+" "+zt).trim();if(l(Et),h(""),Et.length>12e3){at(!1),f("Shorten this answer to 12,000 characters before submitting.");return}if(!ft||!b.current)return;let Ct=5,gt=()=>{if(!(N.aborted||!b.current)){if(document.hidden){mt();return}if(Ct===0){pe(Et);return}h("Sending in "+Ct--+"s"),v.current=setTimeout(gt,1e3)}};gt()}catch(zt){if(N.aborted)return;mt(),f(zt.name==="NotAllowedError"?"Allow microphone access in browser settings or type instead.":zt.message+" You can type or use device dictation.")}}(0,C.useEffect)(()=>{function ft(){document.hidden&&mt()}function N(zt){zt.key==="Escape"&&mt()}return document.addEventListener("visibilitychange",ft),document.addEventListener("keydown",N),()=>{document.removeEventListener("visibilitychange",ft),document.removeEventListener("keydown",N),U.current?.close()}},[]);function ut(){dt(),clearTimeout(v.current),p.current&&(p.current.onend=p.current.onerror=null,p.current=null,window.speechSynthesis?.cancel());let ft=x.current;ft&&(ft.onresult=ft.onend=ft.onerror=null,ft.abort(),x.current=null),h("")}(0,C.useEffect)(()=>(l(""),Z.current="",f(""),D(""),k.current.clear(),(s||b.current)&&J(),()=>ut()),[g]),(0,C.useEffect)(()=>{!s&&!b.current&&["Speaking","Preparing voice"].includes(c)&&ut()},[s]);function Nt(){if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){mt(),f("Speech playback unavailable. Read the prompt on screen.");return}let ft=new SpeechSynthesisUtterance(u.prompt);p.current=ft,ft.rate=a;let N=window.speechSynthesis.getVoices(),zt=N.find(Et=>Et.lang==="en-IN")||N.find(Et=>Et.lang.startsWith("en"));zt&&(ft.voice=zt),ft.lang=zt?.lang||"en-US",ft.onboundary=()=>{O.current=.85,clearTimeout(v.current),v.current=setTimeout(()=>O.current=.08,110)},ft.onend=()=>{p.current=null,clearTimeout(v.current),O.current=0,$t()},ft.onerror=()=>{at(!1),h(""),f("Audio unavailable. Check your device\u2019s English speech voices or read the prompt on screen.")},h("Speaking");try{speechSynthesis.speak(ft)}catch{ft.onerror()}}function Mt(){if(F.current){F.current();return}if(!x.current){mt();return}let ft=x.current;if(!ft){ut();return}h("Finishing"),v.current=setTimeout(()=>{ut(),f("Dictation timed out. Review the last words before submitting.")},8e3);try{ft.stop()}catch{ut(),f("Dictation stopped. Review your answer.")}}function Yt(){mt(),f("");let ft=x.current=new m;ft.lang="en-IN",ft.continuous=!0,ft.onresult=zt=>{for(let Et=zt.resultIndex;Et<zt.results.length;Et++){let Ct=zt.results[Et][0].transcript;zt.results[Et].isFinal&&l(gt=>(gt+" "+Ct).trim().slice(0,12e3))}};let N=()=>{clearTimeout(v.current),x.current=null,h("")};ft.onerror=zt=>{f({"not-allowed":"Microphone access blocked. Allow it in browser settings or type instead.","audio-capture":"No microphone detected. Connect one or type instead.","no-speech":"No speech detected. Try dictating again or type instead.",network:"The browser speech service is unavailable. Try again or type instead."}[zt.error]||"Dictation unavailable. Try another browser or type instead."),ft.onend=null,N()},ft.onend=N;try{ft.start(),h("Listening")}catch{ut(),f("Please type your answer.")}}return C.default.createElement("div",{className:"columns"},C.default.createElement("div",null,C.default.createElement("div",{className:"host"},C.default.createElement("small",null,"HIRA \xB7 VIRTUAL INTERVIEWER"),C.default.createElement(Cc,{mode:c,meter:O}),C.default.createElement("div",{className:"soundbars","aria-hidden":"true",ref:G})),r.voice&&C.default.createElement("div",{className:"voice-options"},C.default.createElement("label",null,"Interviewer voice",C.default.createElement("select",{value:_,disabled:!!c||n||E,onChange:ft=>{y(ft.target.value),D("")}},C.default.createElement("option",{value:"hannah"},"Hannah \xB7 Groq"),C.default.createElement("option",{value:"troy"},"Troy \xB7 Groq"),C.default.createElement("option",{value:"device"},"Device voice"))),$&&C.default.createElement("p",null,"Groq receives question text for speech and your recorded answers for Whisper. Hirenza saves only submitted text. Hands-free submits after 2.3 seconds of silence and a 5-second review. Use headphones."),$&&C.default.createElement("button",{disabled:n||!E&&!!o.trim(),onClick:()=>{if(E){mt();return}at(!0),J()}},E?"Pause hands-free":"Start hands-free")),C.default.createElement("nav",{className:"controls"},c?C.default.createElement("button",{className:"quiet",disabled:c==="Finishing",onClick:Mt},c.startsWith("Sending")?"Keep editing":c==="Finishing"?"Finishing transcript\u2026":c==="Listening"&&$?"Finish answer":"Stop audio"):C.default.createElement(C.default.Fragment,null,C.default.createElement("button",{disabled:n,className:"quiet",onClick:J},"\u25B6 Read aloud"),($||m)&&C.default.createElement("button",{disabled:n,className:"quiet",onClick:()=>$?Q(!1):Yt()},"\u25CF Dictate"))),C.default.createElement("p",{role:"status"},w," ",d||(c==="Listening"&&$?"Listening for up to 2 minutes. Press Escape to cancel.":c.startsWith("Sending")?c+" \xB7 Type to cancel.":$?"Dictate to review manually, or start hands-free for automatic turns.":m?"Your browser may send speech to its voice service. Review the transcript before submitting.":"Dictation unavailable in this browser."))),C.default.createElement("section",{key:g},C.default.createElement("small",null,e.level," \xB7 ",e.role," \xB7 ",g+1," / 5"),C.default.createElement("progress",{value:g+1,max:"5"}),C.default.createElement("h2",null,u.prompt),u.code&&C.default.createElement("p",null,"Code editor \xB7 Write your solution and tests. Code is reviewed as text."),C.default.createElement("textarea",{className:u.code?"code":"answer",spellCheck:!u.code,"aria-label":"Answer",maxLength:12e3,value:o,onChange:ft=>{(E||S.current)&&mt(),l(ft.target.value)},placeholder:u.code?"// Write your solution":"Your answer\u2026"}),C.default.createElement("p",null,o.trim()?o.trim().split(/\s+/).length:0," words \xB7 Only submitted answers are saved."),C.default.createElement("button",{disabled:!o.trim()||o.length>12e3||n||["Listening","Opening mic","Finishing","Transcribing"].includes(c),onClick:()=>pe(o)},g===4?"Finish & review":"Submit answer"," \u2192")))}function X3({session:e,run:t,home:n}){let i=e.report;return C.default.createElement(C.default.Fragment,null,C.default.createElement("small",null,e.role," \xB7 ",e.ai?"AI COACHING":"GUIDED PRACTICE"),C.default.createElement("h1",null,"Interview complete."),i.reviews&&C.default.createElement("section",{className:"result-card"},C.default.createElement("div",{className:"result-top"},C.default.createElement("div",null,C.default.createElement("strong",null,i.points,"/100")," points"),C.default.createElement("div",null,"\u2605 ",i.rating,"/5 rating")),C.default.createElement("p",null,e.ai?"AI evaluation of relevance, correctness, clarity and evidence.":"Guided checklist \xB7 5 points per detected marker. This cannot verify accuracy or run code."," ","Each answer is worth 20 points."),C.default.createElement("div",{className:"breakdown"},i.reviews.map((s,a)=>C.default.createElement("a",{key:a,href:`#answer-${a}`},"Q",a+1,C.default.createElement("br",null),s.points,"/20")))),C.default.createElement("section",null,e.ai?C.default.createElement(C.default.Fragment,null,C.default.createElement("div",{className:"scores"},["technical","clarity","evidence"].map(s=>C.default.createElement("div",{key:s},s,C.default.createElement("h2",null,i[s],"/10"),C.default.createElement("progress",{value:i[s],max:"10"})))),C.default.createElement("h3",null,"Strength"),i.strength,C.default.createElement("h3",null,"Improve"),i.improvement,C.default.createElement("p",null,"AI estimates for practice only.")):C.default.createElement("strong",null,"5 answers \xB7 ",i.words," words"),C.default.createElement("h3",null,"Next practice"),i.practice),C.default.createElement("nav",null,C.default.createElement("button",{className:"quiet",onClick:()=>{let s=document.createElement("a");s.href=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:"application/json"})),s.download="hirenza-report.json",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3)}},"Export JSON"),C.default.createElement("button",{onClick:()=>t(n)},"Dashboard"),C.default.createElement("button",{className:"quiet",onClick:()=>window.print()},"Print / Save PDF")),e.questions.map((s,a)=>C.default.createElement("section",{key:a,id:`answer-${a}`},C.default.createElement("small",null,"QUESTION 0",a+1,i.reviews&&` \xB7 ${i.reviews[a].points}/20 points`),C.default.createElement("h2",null,s.prompt),C.default.createElement("article",null,e.answers[a]),i.reviews?C.default.createElement("aside",null,C.default.createElement("strong",null,"Answer feedback"),C.default.createElement("p",null,i.reviews[a].feedback),C.default.createElement("strong",null,"Try next"),C.default.createElement("div",null,i.reviews[a].next_step)):C.default.createElement("aside",null,s.tip))))}(0,Zb.createRoot)(document.getElementById("root")).render(C.default.createElement(F3,null));function q3({busy:e,run:t,setUser:n}){let[i,s]=(0,C.useState)("recovery"),[a,r]=(0,C.useState)("");return C.default.createElement("details",{className:"security"},C.default.createElement("summary",null,"Account security"),C.default.createElement("form",{onSubmit:o=>{o.preventDefault();let l=o.currentTarget,c=Object.fromEntries(new FormData(l));i==="delete"&&!confirm("Permanently delete your account and all interview history?")||(r(""),t(async()=>{let h=await Di("account",{...c,action:i});l.reset(),h.code?r("Save this one-time recovery code privately. It replaces your previous code. "+h.code):i==="revoke"?r("Other sessions signed out."):n(null)}))}},C.default.createElement("label",null,"Action",C.default.createElement("select",{value:i,onChange:o=>{s(o.target.value),r("")},disabled:e},C.default.createElement("option",{value:"recovery"},"Generate recovery code"),C.default.createElement("option",{value:"change"},"Change password"),C.default.createElement("option",{value:"revoke"},"Sign out other devices"),C.default.createElement("option",{value:"delete"},"Delete my account and interviews"))),C.default.createElement("label",null,"Current password",C.default.createElement("input",{name:"password",type:"password",required:!0,autoComplete:"current-password"})),i==="change"&&C.default.createElement("label",null,"New password",C.default.createElement("input",{name:"replacement",type:"password",minLength:10,maxLength:128,required:!0,autoComplete:"new-password"}),"Changing your password invalidates your recovery code and signs you out."),C.default.createElement("button",{disabled:e},"Confirm action"),a&&C.default.createElement("aside",{role:"status"},a)))}function W3({history:e}){let t=e.filter(i=>i.ai&&i.report).slice(0,8).reverse(),n=e.filter(i=>i.report);return C.default.createElement("section",{className:"progressCard"},C.default.createElement("small",null,"Practice history"),C.default.createElement("div",{className:"metrics"},C.default.createElement("div",null,C.default.createElement("strong",null,n.length),"Completed"),C.default.createElement("div",null,C.default.createElement("strong",null,n.length*5),"Answers reviewed"),C.default.createElement("div",null,C.default.createElement("strong",null,new Set(n.map(i=>i.role)).size),"Roles practiced")),t.length>0&&C.default.createElement(C.default.Fragment,null,C.default.createElement("p",null,"Recent AI averages \xB7 oldest to newest"),C.default.createElement("div",{className:"bars"},t.map(i=>{let s=(i.report.technical+i.report.clarity+i.report.evidence)/3;return C.default.createElement("div",{key:i.id,title:i.role+" "+new Date(i.created).toLocaleDateString()},s.toFixed(1),C.default.createElement("div",{style:{height:s*8+2}}))}))))}function Y3(){let[e,t]=(0,C.useState)(!1),[n,i]=(0,C.useState)(""),s=(0,C.useRef)(null);return(0,C.useEffect)(()=>{if(!e)return;let a=!0,r;async function o(){try{let l=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:480}},audio:!1});if(!a){l.getTracks().forEach(c=>c.stop());return}r=l,s.current.srcObject=l}catch{a&&(t(!1),i("Camera unavailable. Check permissions or continue without it."))}}return o(),()=>{a=!1,r?.getTracks().forEach(l=>l.stop())}},[e]),C.default.createElement("div",{className:"camera"},e&&C.default.createElement("video",{ref:s,autoPlay:!0,muted:!0,playsInline:!0,"aria-label":"Local camera preview"}),C.default.createElement("button",{className:"quiet",onClick:()=>{i(""),t(!e)}},e?"Turn camera off":"Preview my camera"),C.default.createElement("p",null,n||"Private preview \xB7 No video recorded or uploaded"))}function Z3(){let[e,t]=(0,C.useState)(0);return(0,C.useEffect)(()=>{let n=Date.now(),i=setInterval(()=>t(Math.floor((Date.now()-n)/1e3)),1e3);return()=>clearInterval(i)},[]),C.default.createElement("span",{className:"clock",title:"Time on this question"},String(Math.floor(e/60)).padStart(2,"0"),":",String(e%60).padStart(2,"0"))}})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
