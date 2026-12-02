import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{within as ge,expect as ve}from"./index-DH-M5T-F.js";import{r as n}from"./index-kmstmYw1.js";import{a as ye}from"./i18n-BX5gp-Y6.js";const z=n.forwardRef(function({size:l="md",disabled:q=!1,invalid:B=!1,label:E,items:g=[],value:k,defaultValue:oe,placeholder:ne,helperText:D,onValueChange:T,className:ie,children:le,...de},ce){const I=ye(),me=ne??I.comboPlaceholder,d=n.useId(),[t,i]=n.useState(!1),[j,v]=n.useState(""),[ue,pe]=n.useState(oe??""),[u,c]=n.useState(-1),S=n.useRef(null),N=n.useRef(null),C=k??ue,p=g.find(e=>e.value===C),m=n.useMemo(()=>{const e=j.trim().toLowerCase();return e?g.filter(s=>s.label.toLowerCase().includes(e)):g},[g,j]),r=m.map((e,s)=>s).filter(e=>{var s;return!((s=m[e])!=null&&s.disabled)}),$=e=>{var o;const s=m[e];!s||s.disabled||(k===void 0&&pe(s.value),T==null||T(s.value),v(""),i(!1),(o=N.current)==null||o.focus())};n.useEffect(()=>{if(!t)return;const e=s=>{var o;(o=S.current)!=null&&o.contains(s.target)||i(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[t]);const F=e=>{if(!r.length)return;const s=r.indexOf(u),o=s===-1?r[0]:r[(s+e+r.length)%r.length];o!==void 0&&c(o)},fe=e=>{if(!q){if(!t&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault(),i(!0),c(r[0]??-1);return}t&&(e.key==="ArrowDown"?(e.preventDefault(),F(1)):e.key==="ArrowUp"?(e.preventDefault(),F(-1)):e.key==="Home"?(e.preventDefault(),c(r[0]??-1)):e.key==="End"?(e.preventDefault(),c(r[r.length-1]??-1)):e.key==="Enter"?(e.preventDefault(),$(u)):e.key==="Escape"&&(e.preventDefault(),i(!1),v("")))}},M=`${d}-list`,A=`${d}-help`,be=["ds-combobox",`ds-combobox--${l}`,ie].filter(Boolean).join(" ");return a.jsxs("div",{ref:ce,className:be,"data-testid":"ds-combobox",...de,children:[E?a.jsx("label",{className:"ds-combobox__label",htmlFor:`${d}-input`,children:E}):null,a.jsxs("div",{ref:S,className:"ds-combobox__field",children:[a.jsx("input",{id:`${d}-input`,ref:N,type:"text",className:"ds-combobox__input",role:"combobox","aria-expanded":t,"aria-controls":M,"aria-autocomplete":"list","aria-activedescendant":t&&u>=0?`${d}-o-${u}`:void 0,"aria-invalid":B||void 0,"aria-describedby":D?A:void 0,placeholder:t&&p?p.label:me,disabled:q,value:t?j:(p==null?void 0:p.label)??"",onChange:e=>{v(e.target.value),i(!0),c(-1)},onFocus:()=>i(!0),onBlur:e=>{var s;(s=S.current)!=null&&s.contains(e.relatedTarget)||(i(!1),v(""))},onKeyDown:fe}),a.jsxs("ul",{id:M,role:"listbox",className:"ds-combobox__list",hidden:!t,children:[m.map((e,s)=>a.jsx("li",{id:`${d}-o-${s}`,role:"option",className:"ds-combobox__option","aria-selected":e.value===C,"aria-disabled":e.disabled||void 0,"data-active":s===u||void 0,onMouseDown:o=>{o.preventDefault(),$(s)},onMouseEnter:()=>c(s),children:e.label},e.value)),m.length?null:a.jsx("li",{className:"ds-combobox__empty",children:I.noResults})]})]}),a.jsx("span",{className:"ds-combobox__sr",role:"status","aria-live":"polite",children:t?I.resultCount(m.length):""}),D?a.jsx("span",{id:A,className:B?"ds-combobox__help ds-combobox__help--invalid":"ds-combobox__help",children:D}):null,le]})});z.__docgenInfo={description:'Combo box — a choice you narrow down by typing.\n\nHow it differs from Dropdown: the trigger is a **text input**, so you narrow the list by typing.\n`aria-autocomplete="list"` tells screen readers that "typing narrows the list".\nThe number of results is read out through `aria-live` — seeing the list shrink must not be the only way to notice it.',methods:[],displayName:"ComboBox",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Figma: Disabled",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"Figma: Invalid",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},items:{required:!1,tsType:{name:"Array",elements:[{name:"ComboBoxOption"}],raw:"ComboBoxOption[]"},description:"",defaultValue:{value:"[]",computed:!1}},value:{required:!1,tsType:{name:"string"},description:""},defaultValue:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const De={title:"Components/ComboBox",component:z,tags:["autodocs"],parameters:{layout:"centered",docs:{story:{inline:!1,iframeHeight:560}}},args:{label:"Search tokens",items:[{value:"primary",label:"--color-primary"},{value:"bg",label:"--color-bg"},{value:"text",label:"--color-text"},{value:"danger",label:"--color-danger"}],size:"md",disabled:!1,invalid:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},disabled:{control:"boolean"},invalid:{control:"boolean"},label:{control:"text"}}},y={args:{size:"sm"},play:async({canvasElement:b})=>{const l=ge(b);await ve(l.getByTestId("ds-combobox")).toBeInTheDocument()}},x={args:{size:"md"}},h={args:{size:"lg"}},w={args:{disabled:!0}},_={args:{invalid:!0}},f={parameters:{controls:{disable:!0}},render:b=>a.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(l=>a.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:a.jsx(z,{...b,size:l})},l))})};var L,O,R;y.parameters={...y.parameters,docs:{...(L=y.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-combobox")).toBeInTheDocument();
  }
}`,...(R=(O=y.parameters)==null?void 0:O.docs)==null?void 0:R.source}}};var H,U,V;x.parameters={...x.parameters,docs:{...(H=x.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(V=(U=x.parameters)==null?void 0:U.docs)==null?void 0:V.source}}};var K,P,Q;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(Q=(P=h.parameters)==null?void 0:P.docs)==null?void 0:Q.source}}};var G,J,W;w.parameters={...w.parameters,docs:{...(G=w.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(W=(J=w.parameters)==null?void 0:J.docs)==null?void 0:W.source}}};var X,Y,Z;_.parameters={..._.parameters,docs:{...(X=_.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    invalid: true
  }
}`,...(Z=(Y=_.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,se,ae,te,re;f.parameters={...f.parameters,docs:{...(ee=f.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>\r
      {(["sm", "md", "lg"] as const).map(size => <div key={size} style={{
      display: "flex",
      gap: 12,
      alignItems: "center"
    }}>\r
          <ComboBox {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(ae=(se=f.parameters)==null?void 0:se.docs)==null?void 0:ae.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(re=(te=f.parameters)==null?void 0:te.docs)==null?void 0:re.description}}};const Te=["Sm","Md","Lg","Disabled","Invalid","Matrix"];export{w as Disabled,_ as Invalid,h as Lg,f as Matrix,x as Md,y as Sm,Te as __namedExportsOrder,De as default};
