var ce={exports:{}},d={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fe;function be(){if(fe)return d;fe=1;var M=Symbol.for("react.transitional.element"),y=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),E=Symbol.for("react.consumer"),z=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),P=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),B=Symbol.for("react.activity"),te=Symbol.for("react.view_transition"),G=Symbol.iterator;function re(e){return e===null||typeof e!="object"?null:(e=G&&e[G]||e["@@iterator"],typeof e=="function"?e:null)}var K={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},k=Object.assign,X={};function S(e,n,o){this.props=e,this.context=n,this.refs=X,this.updater=o||K}S.prototype.isReactComponent={},S.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")},S.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function H(){}H.prototype=S.prototype;function F(e,n,o){this.props=e,this.context=n,this.refs=X,this.updater=o||K}var U=F.prototype=new H;U.constructor=F,k(U,S.prototype),U.isPureReactComponent=!0;var J=Array.isArray;function V(){}var m={H:null,A:null,T:null,S:null},Q=Object.prototype.hasOwnProperty;function D(e,n,o){var a=o.ref;return{$$typeof:M,type:e,key:n,ref:a!==void 0?a:null,props:o}}function ne(e,n){return D(e.type,n,e.props)}function Y(e){return typeof e=="object"&&e!==null&&e.$$typeof===M}function ae(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(o){return n[o]})}var W=/\/+/g;function j(e,n){return typeof e=="object"&&e!==null&&e.key!=null?ae(""+e.key):n.toString(36)}function ee(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(V,V):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function $(e,n,o,a,s){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case M:case y:u=!0;break;case N:return u=e._init,$(u(e._payload),n,o,a,s)}}if(u)return s=s(e),u=a===""?"."+j(e,0):a,J(s)?(o="",u!=null&&(o=u.replace(W,"$&/")+"/"),$(s,n,o,"",function(_){return _})):s!=null&&(Y(s)&&(s=ne(s,o+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(W,"$&/")+"/")+u)),n.push(s)),1;u=0;var p=a===""?".":a+":";if(J(e))for(var f=0;f<e.length;f++)a=e[f],i=p+j(a,f),u+=$(a,n,o,i,s);else if(f=re(e),typeof f=="function")for(e=f.call(e),f=0;!(a=e.next()).done;)a=a.value,i=p+j(a,f++),u+=$(a,n,o,i,s);else if(i==="object"){if(typeof e.then=="function")return $(ee(e),n,o,a,s);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return u}function q(e,n,o){if(e==null)return e;var a=[],s=0;return $(e,a,"","",function(i){return n.call(o,i,s++)}),a}function oe(e){if(e._status===-1){var n=e._result,o=n();o.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,o.status===void 0&&(o.status="fulfilled",o.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,o.status===void 0&&(o.status="rejected",o.reason=a))}),e._status===-1&&(e._status=0,e._result=o)}if(e._status===1)return e._result.default;throw e._result}var r=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function t(e){var n=m.T,o={};o.types=n!==null?n.types:null,m.T=o;try{var a=e(),s=m.S;s!==null&&s(o,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(V,r)}catch(i){r(i)}finally{n!==null&&o.types!==null&&(n.types=o.types),m.T=n}}function c(e){var n=m.T;if(n!==null){var o=n.types;o===null?n.types=[e]:o.indexOf(e)===-1&&o.push(e)}else t(c.bind(null,e))}var l={map:q,forEach:function(e,n,o){q(e,function(){n.apply(this,arguments)},o)},count:function(e){var n=0;return q(e,function(){n++}),n},toArray:function(e){return q(e,function(n){return n})||[]},only:function(e){if(!Y(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};return d.Activity=B,d.Children=l,d.Component=S,d.Fragment=g,d.Profiler=x,d.PureComponent=F,d.StrictMode=C,d.Suspense=O,d.ViewTransition=te,d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=m,d.__COMPILER_RUNTIME={__proto__:null,c:function(e){return m.H.useMemoCache(e)}},d.addTransitionType=c,d.cache=function(e){return function(){return e.apply(null,arguments)}},d.cacheSignal=function(){return null},d.cloneElement=function(e,n,o){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=k({},e.props),s=e.key;if(n!=null)for(i in n.key!==void 0&&(s=""+n.key),n)!Q.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=o;else if(1<i){for(var u=Array(i),p=0;p<i;p++)u[p]=arguments[p+2];a.children=u}return D(e.type,s,a)},d.createContext=function(e){return e={$$typeof:z,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:E,_context:e},e},d.createElement=function(e,n,o){var a,s={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)Q.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(s[a]=n[a]);var u=arguments.length-2;if(u===1)s.children=o;else if(1<u){for(var p=Array(u),f=0;f<u;f++)p[f]=arguments[f+2];s.children=p}if(e&&e.defaultProps)for(a in u=e.defaultProps,u)s[a]===void 0&&(s[a]=u[a]);return D(e,i,s)},d.createRef=function(){return{current:null}},d.forwardRef=function(e){return{$$typeof:L,render:e}},d.isValidElement=Y,d.lazy=function(e){return{$$typeof:N,_payload:{_status:-1,_result:e},_init:oe}},d.memo=function(e,n){return{$$typeof:P,type:e,compare:n===void 0?null:n}},d.startTransition=t,d.unstable_useCacheRefresh=function(){return m.H.useCacheRefresh()},d.use=function(e){return m.H.use(e)},d.useActionState=function(e,n,o){return m.H.useActionState(e,n,o)},d.useCallback=function(e,n){return m.H.useCallback(e,n)},d.useContext=function(e){return m.H.useContext(e)},d.useDebugValue=function(){},d.useDeferredValue=function(e,n){return m.H.useDeferredValue(e,n)},d.useEffect=function(e,n){return m.H.useEffect(e,n)},d.useEffectEvent=function(e){return m.H.useEffectEvent(e)},d.useId=function(){return m.H.useId()},d.useImperativeHandle=function(e,n,o){return m.H.useImperativeHandle(e,n,o)},d.useInsertionEffect=function(e,n){return m.H.useInsertionEffect(e,n)},d.useLayoutEffect=function(e,n){return m.H.useLayoutEffect(e,n)},d.useMemo=function(e,n){return m.H.useMemo(e,n)},d.useOptimistic=function(e,n){return m.H.useOptimistic(e,n)},d.useReducer=function(e,n,o){return m.H.useReducer(e,n,o)},d.useRef=function(e){return m.H.useRef(e)},d.useState=function(e){return m.H.useState(e)},d.useSyncExternalStore=function(e,n,o){return m.H.useSyncExternalStore(e,n,o)},d.useTransition=function(){return m.H.useTransition()},d.version="19.3.1",d}var pe;function Te(){return pe||(pe=1,ce.exports=be()),ce.exports}var Z=Te();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=M=>M.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Re=M=>M.replace(/^([A-Z])|[\s-_]+(\w)/g,(y,g,C)=>C?C.toUpperCase():g.toLowerCase()),ye=M=>{const y=Re(M);return y.charAt(0).toUpperCase()+y.slice(1)},ve=(...M)=>M.filter((y,g,C)=>!!y&&y.trim()!==""&&C.indexOf(y)===g).join(" ").trim(),Ae=M=>{for(const y in M)if(y.startsWith("aria-")||y==="role"||y==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ne={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se=Z.forwardRef(({color:M="currentColor",size:y=24,strokeWidth:g=2,absoluteStrokeWidth:C,className:x="",children:E,iconNode:z,...L},O)=>Z.createElement("svg",{ref:O,...Ne,width:y,height:y,stroke:M,strokeWidth:C?Number(g)*24/Number(y):g,className:ve("lucide",x),...!E&&!Ae(L)&&{"aria-hidden":"true"},...L},[...z.map(([P,N])=>Z.createElement(P,N)),...Array.isArray(E)?E:[E]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=(M,y)=>{const g=Z.forwardRef(({className:C,...x},E)=>Z.createElement(Se,{ref:E,iconNode:y,className:ve(`lucide-${xe(ye(M))}`,`lucide-${M}`,C),...x}));return g.displayName=ye(M),g};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],bt=h("arrow-left",$e);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pe=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Tt=h("arrow-right",Pe);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],xt=h("award",je);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m4.9 4.9 14.2 14.2",key:"1m5liu"}]],Rt=h("ban",Ie);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ze=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],At=h("book-open",ze);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Nt=h("check",Le);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],St=h("chevron-left",Oe);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],$t=h("chevron-right",He);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Pt=h("circle-check",qe);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],jt=h("circle-help",Be);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],It=h("circle-x",Fe);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue=[["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128",key:"dpwdj0"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z",key:"s09mg5"}]],zt=h("cloud-sun",Ue);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ve=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Lt=h("compass",Ve);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const De=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]],Ot=h("droplets",De);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Ht=h("eye-off",Ye);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],qt=h("eye",We);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],Bt=h("gamepad-2",Ze);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",key:"1fvzgz"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",key:"1kc0my"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",key:"10h0bg"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]],Ft=h("hand",Ge);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],Ut=h("house",Ke);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Vt=h("layers",Xe);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Dt=h("lock",Je);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],Yt=h("map",Qe);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const et=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],Wt=h("microscope",et);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt=[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],Zt=h("music",tt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt=[["path",{d:"M13 2a9 9 0 0 1 9 9",key:"1itnx2"}],["path",{d:"M13 6a5 5 0 0 1 5 5",key:"11nki7"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],Gt=h("phone-call",rt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Kt=h("play",nt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at=[["path",{d:"M2 3h20",key:"91anmk"}],["path",{d:"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3",key:"2k9sn8"}],["path",{d:"m7 21 5-5 5 5",key:"bip4we"}]],Xt=h("presentation",at);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot=[["path",{d:"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",key:"w46dr5"}]],Jt=h("puzzle",ot);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Qt=h("rotate-ccw",st);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],er=h("rotate-cw",ct);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]],tr=h("ruler",it);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],rr=h("search",ut);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],nr=h("shield-alert",lt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ht=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ar=h("shield-check",ht);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt=[["path",{d:"m15 11-1 9",key:"5wnq3a"}],["path",{d:"m19 11-4-7",key:"cnml18"}],["path",{d:"M2 11h20",key:"3eubbj"}],["path",{d:"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4",key:"yiazzp"}],["path",{d:"M4.5 15.5h15",key:"13mye1"}],["path",{d:"m5 11 4-7",key:"116ra9"}],["path",{d:"m9 11 1 9",key:"1ojof7"}]],or=h("shopping-basket",dt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ft=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],sr=h("sparkles",ft);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=[["path",{d:"M7 20h10",key:"e6iznv"}],["path",{d:"M10 20c5.5-2.5.8-6.4 3-10",key:"161w41"}],["path",{d:"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z",key:"9gtqwd"}],["path",{d:"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",key:"bkxnd2"}]],cr=h("sprout",pt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yt=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],ir=h("square",yt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],ur=h("star",vt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],lr=h("sun",mt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z",key:"17jzev"}]],hr=h("thermometer",kt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],dr=h("triangle-alert",Mt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],fr=h("trophy",_t);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],pr=h("volume-2",gt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wt=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],yr=h("volume-x",wt);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],vr=h("x",Ct);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],mr=h("zoom-in",Et);var ie={};(function M(y,g,C,x){var E=!!(y.Worker&&y.Blob&&y.Promise&&y.OffscreenCanvas&&y.OffscreenCanvasRenderingContext2D&&y.HTMLCanvasElement&&y.HTMLCanvasElement.prototype.transferControlToOffscreen&&y.URL&&y.URL.createObjectURL),z=typeof Path2D=="function"&&typeof DOMMatrix=="function",L=(function(){if(!y.OffscreenCanvas)return!1;try{var r=new OffscreenCanvas(1,1),t=r.getContext("2d");t.fillRect(0,0,1,1);var c=r.transferToImageBitmap();t.createPattern(c,"no-repeat")}catch{return!1}return!0})();function O(){}function P(r){var t=g.exports.Promise,c=t!==void 0?t:y.Promise;return typeof c=="function"?new c(r):(r(O,O),null)}var N=(function(r,t){return{transform:function(c){if(r)return c;if(t.has(c))return t.get(c);var l=new OffscreenCanvas(c.width,c.height),e=l.getContext("2d");return e.drawImage(c,0,0),t.set(c,l),l},clear:function(){t.clear()}}})(L,new Map),B=(function(){var r=Math.floor(16.666666666666668),t,c,l={},e=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(t=function(n){var o=Math.random();return l[o]=requestAnimationFrame(function a(s){e===s||e+r-1<s?(e=s,delete l[o],n()):l[o]=requestAnimationFrame(a)}),o},c=function(n){l[n]&&cancelAnimationFrame(l[n])}):(t=function(n){return setTimeout(n,r)},c=function(n){return clearTimeout(n)}),{frame:t,cancel:c}})(),te=(function(){var r,t,c={};function l(e){function n(o,a){e.postMessage({options:o||{},callback:a})}e.init=function(a){var s=a.transferControlToOffscreen();e.postMessage({canvas:s},[s])},e.fire=function(a,s,i){if(t)return n(a,null),t;var u=Math.random().toString(36).slice(2);return t=P(function(p){function f(_){_.data.callback===u&&(delete c[u],e.removeEventListener("message",f),t=null,N.clear(),i(),p())}e.addEventListener("message",f),n(a,u),c[u]=f.bind(null,{data:{callback:u}})}),t},e.reset=function(){e.postMessage({reset:!0});for(var a in c)c[a](),delete c[a]}}return function(){if(r)return r;if(!C&&E){var e=["var CONFETTI, SIZE = {}, module = {};","("+M.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{r=new Worker(URL.createObjectURL(new Blob([e])))}catch(n){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",n),null}l(r)}return r}})(),G={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function re(r,t){return t?t(r):r}function K(r){return r!=null}function k(r,t,c){return re(r&&K(r[t])?r[t]:G[t],c)}function X(r){return r<0?0:Math.floor(r)}function S(r,t){return Math.floor(Math.random()*(t-r))+r}function H(r){return parseInt(r,16)}function F(r){return r.map(U)}function U(r){var t=String(r).replace(/[^0-9a-f]/gi,"");return t.length<6&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]),{r:H(t.substring(0,2)),g:H(t.substring(2,4)),b:H(t.substring(4,6))}}function J(r){var t=k(r,"origin",Object);return t.x=k(t,"x",Number),t.y=k(t,"y",Number),t}function V(r){r.width=document.documentElement.clientWidth,r.height=document.documentElement.clientHeight}function m(r){var t=r.getBoundingClientRect();r.width=t.width,r.height=t.height}function Q(r){var t=document.createElement("canvas");return t.style.position="fixed",t.style.top="0px",t.style.left="0px",t.style.pointerEvents="none",t.style.zIndex=r,t}function D(r,t,c,l,e,n,o,a,s){r.save(),r.translate(t,c),r.rotate(n),r.scale(l,e),r.arc(0,0,1,o,a,s),r.restore()}function ne(r){var t=r.angle*(Math.PI/180),c=r.spread*(Math.PI/180);return{x:r.x,y:r.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:r.startVelocity*.5+Math.random()*r.startVelocity,angle2D:-t+(.5*c-Math.random()*c),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:r.color,shape:r.shape,tick:0,totalTicks:r.ticks,decay:r.decay,drift:r.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:r.gravity*3,ovalScalar:.6,scalar:r.scalar,flat:r.flat}}function Y(r,t){t.x+=Math.cos(t.angle2D)*t.velocity+t.drift,t.y+=Math.sin(t.angle2D)*t.velocity+t.gravity,t.velocity*=t.decay,t.flat?(t.wobble=0,t.wobbleX=t.x+10*t.scalar,t.wobbleY=t.y+10*t.scalar,t.tiltSin=0,t.tiltCos=0,t.random=1):(t.wobble+=t.wobbleSpeed,t.wobbleX=t.x+10*t.scalar*Math.cos(t.wobble),t.wobbleY=t.y+10*t.scalar*Math.sin(t.wobble),t.tiltAngle+=.1,t.tiltSin=Math.sin(t.tiltAngle),t.tiltCos=Math.cos(t.tiltAngle),t.random=Math.random()+2);var c=t.tick++/t.totalTicks,l=t.x+t.random*t.tiltCos,e=t.y+t.random*t.tiltSin,n=t.wobbleX+t.random*t.tiltCos,o=t.wobbleY+t.random*t.tiltSin;if(r.fillStyle="rgba("+t.color.r+", "+t.color.g+", "+t.color.b+", "+(1-c)+")",r.beginPath(),z&&t.shape.type==="path"&&typeof t.shape.path=="string"&&Array.isArray(t.shape.matrix))r.fill($(t.shape.path,t.shape.matrix,t.x,t.y,Math.abs(n-l)*.1,Math.abs(o-e)*.1,Math.PI/10*t.wobble));else if(t.shape.type==="bitmap"){var a=Math.PI/10*t.wobble,s=Math.abs(n-l)*.1,i=Math.abs(o-e)*.1,u=t.shape.bitmap.width*t.scalar,p=t.shape.bitmap.height*t.scalar,f=new DOMMatrix([Math.cos(a)*s,Math.sin(a)*s,-Math.sin(a)*i,Math.cos(a)*i,t.x,t.y]);f.multiplySelf(new DOMMatrix(t.shape.matrix));var _=r.createPattern(N.transform(t.shape.bitmap),"no-repeat");_.setTransform(f),r.globalAlpha=1-c,r.fillStyle=_,r.fillRect(t.x-u/2,t.y-p/2,u,p),r.globalAlpha=1}else if(t.shape==="circle")r.ellipse?r.ellipse(t.x,t.y,Math.abs(n-l)*t.ovalScalar,Math.abs(o-e)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI):D(r,t.x,t.y,Math.abs(n-l)*t.ovalScalar,Math.abs(o-e)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI);else if(t.shape==="star")for(var v=Math.PI/2*3,w=4*t.scalar,b=8*t.scalar,T=t.x,A=t.y,I=5,R=Math.PI/I;I--;)T=t.x+Math.cos(v)*b,A=t.y+Math.sin(v)*b,r.lineTo(T,A),v+=R,T=t.x+Math.cos(v)*w,A=t.y+Math.sin(v)*w,r.lineTo(T,A),v+=R;else r.moveTo(Math.floor(t.x),Math.floor(t.y)),r.lineTo(Math.floor(t.wobbleX),Math.floor(e)),r.lineTo(Math.floor(n),Math.floor(o)),r.lineTo(Math.floor(l),Math.floor(t.wobbleY));return r.closePath(),r.fill(),t.tick<t.totalTicks}function ae(r,t,c,l,e){var n=t.slice(),o=r.getContext("2d"),a,s,i=P(function(u){function p(){a=s=null,o.clearRect(0,0,l.width,l.height),N.clear(),e(),u()}function f(){C&&!(l.width===x.width&&l.height===x.height)&&(l.width=r.width=x.width,l.height=r.height=x.height),!l.width&&!l.height&&(c(r),l.width=r.width,l.height=r.height),o.clearRect(0,0,l.width,l.height),n=n.filter(function(_){return Y(o,_)}),n.length?a=B.frame(f):p()}a=B.frame(f),s=p});return{addFettis:function(u){return n=n.concat(u),i},canvas:r,promise:i,reset:function(){a&&B.cancel(a),s&&s()}}}function W(r,t){var c=!r,l=!!k(t||{},"resize"),e=!1,n=k(t,"disableForReducedMotion",Boolean),o=E&&!!k(t||{},"useWorker"),a=o?te():null,s=c?V:m,i=r&&a?!!r.__confetti_initialized:!1,u=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,p;function f(v,w,b){for(var T=k(v,"particleCount",X),A=k(v,"angle",Number),I=k(v,"spread",Number),R=k(v,"startVelocity",Number),me=k(v,"decay",Number),ke=k(v,"gravity",Number),Me=k(v,"drift",Number),ue=k(v,"colors",F),_e=k(v,"ticks",Number),le=k(v,"shapes"),ge=k(v,"scalar"),we=!!k(v,"flat"),he=J(v),de=T,se=[],Ce=r.width*he.x,Ee=r.height*he.y;de--;)se.push(ne({x:Ce,y:Ee,angle:A,spread:I,startVelocity:R,color:ue[de%ue.length],shape:le[S(0,le.length)],ticks:_e,decay:me,gravity:ke,drift:Me,scalar:ge,flat:we}));return p?p.addFettis(se):(p=ae(r,se,s,w,b),p.promise)}function _(v){var w=n||k(v,"disableForReducedMotion",Boolean),b=k(v,"zIndex",Number);if(w&&u)return P(function(R){R()});c&&p?r=p.canvas:c&&!r&&(r=Q(b),document.body.appendChild(r)),l&&!i&&s(r);var T={width:r.width,height:r.height};a&&!i&&a.init(r),i=!0,a&&(r.__confetti_initialized=!0);function A(){if(a){var R={getBoundingClientRect:function(){if(!c)return r.getBoundingClientRect()}};s(R),a.postMessage({resize:{width:R.width,height:R.height}});return}T.width=T.height=null}function I(){p=null,l&&(e=!1,y.removeEventListener("resize",A)),c&&r&&(document.body.contains(r)&&document.body.removeChild(r),r=null,i=!1)}return l&&!e&&(e=!0,y.addEventListener("resize",A,!1)),a?a.fire(v,T,I):f(v,T,I)}return _.reset=function(){a&&a.reset(),p&&p.reset()},_}var j;function ee(){return j||(j=W(null,{useWorker:!0,resize:!0})),j}function $(r,t,c,l,e,n,o){var a=new Path2D(r),s=new Path2D;s.addPath(a,new DOMMatrix(t));var i=new Path2D;return i.addPath(s,new DOMMatrix([Math.cos(o)*e,Math.sin(o)*e,-Math.sin(o)*n,Math.cos(o)*n,c,l])),i}function q(r){if(!z)throw new Error("path confetti are not supported in this browser");var t,c;typeof r=="string"?t=r:(t=r.path,c=r.matrix);var l=new Path2D(t),e=document.createElement("canvas"),n=e.getContext("2d");if(!c){for(var o=1e3,a=o,s=o,i=0,u=0,p,f,_=0;_<o;_+=2)for(var v=0;v<o;v+=2)n.isPointInPath(l,_,v,"nonzero")&&(a=Math.min(a,_),s=Math.min(s,v),i=Math.max(i,_),u=Math.max(u,v));p=i-a,f=u-s;var w=10,b=Math.min(w/p,w/f);c=[b,0,0,b,-Math.round(p/2+a)*b,-Math.round(f/2+s)*b]}return{type:"path",path:t,matrix:c}}function oe(r){var t,c=1,l="#000000",e='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof r=="string"?t=r:(t=r.text,c="scalar"in r?r.scalar:c,e="fontFamily"in r?r.fontFamily:e,l="color"in r?r.color:l);var n=10*c,o=""+n+"px "+e,a=new OffscreenCanvas(n,n),s=a.getContext("2d");s.font=o;var i=s.measureText(t),u=Math.ceil(i.actualBoundingBoxRight+i.actualBoundingBoxLeft),p=Math.ceil(i.actualBoundingBoxAscent+i.actualBoundingBoxDescent),f=2,_=i.actualBoundingBoxLeft+f,v=i.actualBoundingBoxAscent+f;u+=f+f,p+=f+f,a=new OffscreenCanvas(u,p),s=a.getContext("2d"),s.font=o,s.fillStyle=l,s.fillText(t,_,v);var w=1/c;return{type:"bitmap",bitmap:a.transferToImageBitmap(),matrix:[w,0,0,w,-u*w/2,-p*w/2]}}g.exports=function(){return ee().apply(this,arguments)},g.exports.reset=function(){ee().reset()},g.exports.create=W,g.exports.shapeFromPath=q,g.exports.shapeFromText=oe})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),ie,!1);const kr=ie.exports;ie.exports.create;export{xt as A,At as B,Lt as C,Ot as D,Ht as E,lr as F,Bt as G,Ut as H,or as I,Rt as J,Tt as K,Vt as L,Wt as M,It as N,Yt as O,Xt as P,bt as Q,Qt as R,cr as S,fr as T,Dt as U,pr as V,vr as X,mr as Z,Z as a,ur as b,Nt as c,ir as d,Kt as e,nr as f,rr as g,Pt as h,$t as i,St as j,yr as k,Zt as l,jt as m,Jt as n,kr as o,er as p,qt as q,Te as r,tr as s,dr as t,Gt as u,Ft as v,ar as w,sr as x,hr as y,zt as z};
