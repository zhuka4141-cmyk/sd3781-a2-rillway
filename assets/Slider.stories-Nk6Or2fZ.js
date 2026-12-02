import{within as W,expect as X}from"./index-DH-M5T-F.js";import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{r as l}from"./index-kmstmYw1.js";const A=l.forwardRef(function({disabled:n=!1,invalid:p=!1,hideTextInput:M=!1,label:m,min:a=0,max:r=100,step:v=1,value:y,defaultValue:O,onValueChange:f,helperText:b,className:U,children:C,...K},P){const t=l.useId(),[z,G]=l.useState(O??a),h=y??z,T=e=>{const N=Math.min(r,Math.max(a,e));y===void 0&&G(N),f==null||f(N)},J=e=>T(Number(e.target.value)),[i,x]=l.useState(null),_=()=>{if(i===null)return;const e=Number(i);i.trim()!==""&&Number.isFinite(e)&&T(e),x(null)},I=`${t}-label`,w=`${t}-help`,L=["ds-slider",p&&"ds-slider--invalid",U].filter(Boolean).join(" "),Q=r===a?0:(h-a)/(r-a)*100;return s.jsxs("div",{ref:P,className:L,"data-testid":"ds-slider",...K,children:[m?s.jsx("label",{id:I,className:"ds-slider__label",htmlFor:`${t}-range`,children:m}):null,s.jsxs("div",{className:"ds-slider__row",children:[s.jsx("span",{className:"ds-slider__bound","aria-hidden":!0,children:a}),s.jsx("input",{id:`${t}-range`,type:"range",className:"ds-slider__range",min:a,max:r,step:v,value:h,disabled:n,"aria-invalid":p||void 0,"aria-describedby":b?w:void 0,onChange:J,style:{"--ds-slider-fill":`${Q}%`}}),s.jsx("span",{className:"ds-slider__bound","aria-hidden":!0,children:r}),M?null:s.jsx("input",{type:"number",className:"ds-slider__number",min:a,max:r,step:v,value:i??String(h),disabled:n,"aria-labelledby":m?I:void 0,onChange:e=>x(e.target.value),onBlur:_,onKeyDown:e=>{e.key==="Enter"&&_()}})]}),b?s.jsx("span",{id:w,className:p?"ds-slider__help ds-slider__help--invalid":"ds-slider__help",children:b}):null,C]})});A.__docgenInfo={description:`A slider for picking a number by dragging a handle along a track.

Uses the native \`input[type=range]\`, because the browser already handles the arrow, Home, End
and PageUp/Down keys and \`aria-valuenow\` correctly.
Building it by hand means re-implementing all of that, and something usually gets missed.

The number box beside it is **a second control for the same value**, so screen readers
are shown it as one thing (the box is not \`aria-hidden\`; it shares the slider's label instead).`,methods:[],displayName:"Slider",props:{disabled:{required:!1,tsType:{name:"boolean"},description:"Figma: Disabled",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"Figma: Invalid",defaultValue:{value:"false",computed:!1}},hideTextInput:{required:!1,tsType:{name:"boolean"},description:"Figma: HideTextInput",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},min:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"0",computed:!1}},max:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"100",computed:!1}},step:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"1",computed:!1}},value:{required:!1,tsType:{name:"number"},description:""},defaultValue:{required:!1,tsType:{name:"number"},description:""},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: number) => void",signature:{arguments:[{type:{name:"number"},name:"value"}],return:{name:"void"}}},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const ae={title:"Components/Slider",component:A,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Confidence threshold",min:0,max:100,defaultValue:60,helperText:"Anything below this goes to review",disabled:!1,hideTextInput:!1,invalid:!1},argTypes:{disabled:{control:"boolean"},hideTextInput:{control:"boolean"},invalid:{control:"boolean"}}},d={play:async({canvasElement:g})=>{const n=W(g);await X(n.getByTestId("ds-slider")).toBeInTheDocument()}},o={args:{disabled:!0}},u={args:{hideTextInput:!0}},c={args:{invalid:!0}};var q,j,S;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-slider")).toBeInTheDocument();
  }
}`,...(S=(j=d.parameters)==null?void 0:j.docs)==null?void 0:S.source}}};var D,B,E;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(E=(B=o.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var F,V,$;u.parameters={...u.parameters,docs:{...(F=u.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    hideTextInput: true
  }
}`,...($=(V=u.parameters)==null?void 0:V.docs)==null?void 0:$.source}}};var k,H,R;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    invalid: true
  }
}`,...(R=(H=c.parameters)==null?void 0:H.docs)==null?void 0:R.source}}};const se=["Default","Disabled","HideTextInput","Invalid"];export{d as Default,o as Disabled,u as HideTextInput,c as Invalid,se as __namedExportsOrder,ae as default};
