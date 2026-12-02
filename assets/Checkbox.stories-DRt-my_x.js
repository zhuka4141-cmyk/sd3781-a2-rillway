import{within as C,expect as D}from"./index-DH-M5T-F.js";import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{r as t}from"./index-kmstmYw1.js";import{a as N}from"./refs-BhkBxlq1.js";const g=t.forwardRef(function({indeterminate:e=!1,invalid:c=!1,label:k,className:I,children:T,id:w,..._},j){const E=t.useId(),d=w??E,o=t.useRef(null),l=k??T;t.useEffect(()=>{o.current&&(o.current.indeterminate=e)},[e]);const B=["ds-checkbox",c&&"ds-checkbox--invalid",I].filter(Boolean).join(" ");return r.jsxs("div",{className:B,"data-testid":"ds-checkbox",children:[r.jsx("input",{ref:N(j,o),id:d,type:"checkbox",className:"ds-checkbox__field","aria-invalid":c||void 0,..._}),l?r.jsx("label",{className:"ds-checkbox__label",htmlFor:d,children:l}):null]})});g.__docgenInfo={description:"A checkbox for turning one option on or off.\n\nUses the native `input[type=checkbox]` — the browser takes care of the keyboard (Space), form submission and what screen readers announce.\nThe ref points to the input (so a form library's register attaches to it directly).\n`indeterminate` is a DOM property, not an HTML attribute, so it is set in an effect.",methods:[],displayName:"Checkbox",props:{indeterminate:{required:!1,tsType:{name:"boolean"},description:"Figma: Indeterminate",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"Figma: Invalid",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"The text shown next to the box. If it is not given, children is used instead."},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const O={title:"Components/Checkbox",component:g,tags:["autodocs"],parameters:{layout:"centered"},args:{label:"Apply reviewed tokens only",indeterminate:!1,invalid:!1},argTypes:{indeterminate:{control:"boolean"},invalid:{control:"boolean"},label:{control:"text"}}},a={play:async({canvasElement:i})=>{const e=C(i);await D(e.getByTestId("ds-checkbox")).toBeInTheDocument()}},s={args:{indeterminate:!0}},n={args:{invalid:!0}};var m,p,u;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  }
}`,...(u=(p=a.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var f,h,x;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    indeterminate: true
  }
}`,...(x=(h=s.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var b,v,y;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    invalid: true
  }
}`,...(y=(v=n.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};const A=["Default","Indeterminate","Invalid"];export{a as Default,s as Indeterminate,n as Invalid,A as __namedExportsOrder,O as default};
