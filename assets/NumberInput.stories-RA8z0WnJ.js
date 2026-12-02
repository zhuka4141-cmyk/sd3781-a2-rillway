import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{within as le,expect as de}from"./index-DH-M5T-F.js";import{r as c}from"./index-kmstmYw1.js";import{a as ue}from"./i18n-BX5gp-Y6.js";const w=c.forwardRef(function({size:n="md",disabled:h=!1,invalid:I=!1,hideSteppers:W=!1,label:T,helperText:x,value:N,defaultValue:X,min:i,max:o,step:a=1,onValueChange:_,className:Y,children:Z,...ee},se){const j=ue(),S=c.useId(),[re,ae]=c.useState(X??0),l=N??re,[m,z]=c.useState(null),d=e=>{let r=e;i!==void 0&&(r=Math.max(i,r)),o!==void 0&&(r=Math.min(o,r)),N===void 0&&ae(r),_==null||_(r)},t=()=>{if(m===null)return l;const e=Number(m),r=m.trim()!==""&&Number.isFinite(e);return z(null),r&&d(e),r?e:l},ne=e=>{e.key==="ArrowUp"?(e.preventDefault(),d(t()+a)):e.key==="ArrowDown"?(e.preventDefault(),d(t()-a)):e.key==="Enter"&&t()},q=`${S}-help`,te=i!==void 0&&l<=i,ie=o!==void 0&&l>=o,oe=["ds-numberinput",`ds-numberinput--${n}`,Y].filter(Boolean).join(" ");return s.jsxs("div",{ref:se,className:oe,"data-testid":"ds-numberinput",...ee,children:[T?s.jsx("label",{className:"ds-numberinput__label",htmlFor:`${S}-input`,children:T}):null,s.jsxs("div",{className:"ds-numberinput__row",children:[s.jsx("input",{id:`${S}-input`,type:"number",className:"ds-numberinput__field",value:m??String(l),min:i,max:o,step:a,disabled:h,"aria-invalid":I||void 0,"aria-describedby":x?q:void 0,onChange:e=>z(e.target.value),onBlur:t,onKeyDown:ne}),W?null:s.jsxs("span",{className:"ds-numberinput__steppers",children:[s.jsx("button",{type:"button",className:"ds-numberinput__step",onClick:()=>d(t()+a),disabled:h||ie,"aria-label":j.increment(a),children:"▲"}),s.jsx("button",{type:"button",className:"ds-numberinput__step",onClick:()=>d(t()-a),disabled:h||te,"aria-label":j.decrement(a),children:"▼"})]})]}),x?s.jsx("span",{id:q,className:I?"ds-numberinput__help ds-numberinput__help--invalid":"ds-numberinput__help",children:x}):null,Z]})});w.__docgenInfo={description:"A field for entering a number.\n\nIt uses `input[type=number]` but adds its own up/down buttons — the browser's built-in spinner\nis too small to press easily and cannot be given an `aria-label`.\nThe Up/Down arrow keys are handled here instead of by the browser, so the value stays within `min` and `max`.",methods:[],displayName:"NumberInput",props:{size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Figma: Size",defaultValue:{value:'"md"',computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Figma: Disabled",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"Figma: Invalid",defaultValue:{value:"false",computed:!1}},hideSteppers:{required:!1,tsType:{name:"boolean"},description:"Figma: HideSteppers",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"number"},description:""},defaultValue:{required:!1,tsType:{name:"number"},description:""},min:{required:!1,tsType:{name:"number"},description:""},max:{required:!1,tsType:{name:"number"},description:""},step:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: number) => void",signature:{arguments:[{type:{name:"number"},name:"value"}],return:{name:"void"}}},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const be={title:"Components/NumberInput",component:w,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Items per page",defaultValue:20,size:"md",hideSteppers:!1,invalid:!1},argTypes:{size:{control:"inline-radio",options:["sm","md","lg"]},hideSteppers:{control:"boolean"},invalid:{control:"boolean"}}},f={args:{size:"sm"},play:async({canvasElement:p})=>{const n=le(p);await de(n.getByTestId("ds-numberinput")).toBeInTheDocument()}},b={args:{size:"md"}},g={args:{size:"lg"}},v={args:{hideSteppers:!0}},y={args:{invalid:!0}},u={parameters:{controls:{disable:!0}},render:p=>s.jsx("div",{style:{display:"grid",gap:16},children:["sm","md","lg"].map(n=>s.jsx("div",{style:{display:"flex",gap:12,alignItems:"center"},children:s.jsx(w,{...p,size:n})},n))})};var D,k,F;f.parameters={...f.parameters,docs:{...(D=f.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    size: "sm"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-numberinput")).toBeInTheDocument();
  }
}`,...(F=(k=f.parameters)==null?void 0:k.docs)==null?void 0:F.source}}};var M,E,B;b.parameters={...b.parameters,docs:{...(M=b.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    size: "md"
  }
}`,...(B=(E=b.parameters)==null?void 0:E.docs)==null?void 0:B.source}}};var V,$,A;g.parameters={...g.parameters,docs:{...(V=g.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    size: "lg"
  }
}`,...(A=($=g.parameters)==null?void 0:$.docs)==null?void 0:A.source}}};var H,R,L;v.parameters={...v.parameters,docs:{...(H=v.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    hideSteppers: true
  }
}`,...(L=(R=v.parameters)==null?void 0:R.docs)==null?void 0:L.source}}};var O,U,C;y.parameters={...y.parameters,docs:{...(O=y.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    invalid: true
  }
}`,...(C=(U=y.parameters)==null?void 0:U.docs)==null?void 0:C.source}}};var K,G,J,P,Q;u.parameters={...u.parameters,docs:{...(K=u.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
          <NumberInput {...args} size={size} />\r
        </div>)}\r
    </div>
}`,...(J=(G=u.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:"Every Figma variant side by side, to compare with Figma — Size.",...(Q=(P=u.parameters)==null?void 0:P.docs)==null?void 0:Q.description}}};const ge=["Sm","Md","Lg","HideSteppers","Invalid","Matrix"];export{v as HideSteppers,y as Invalid,g as Lg,u as Matrix,b as Md,f as Sm,ge as __namedExportsOrder,be as default};
