import{within as m,expect as l}from"./index-DH-M5T-F.js";import{j as u}from"./jsx-runtime-D_zvdyIk.js";import{r as f}from"./index-kmstmYw1.js";const r=f.forwardRef(function({className:t,children:c,...d},i){const p=["ds-card",t].filter(Boolean).join(" ");return u.jsx("div",{ref:i,className:p,"data-testid":"ds-card",...d,children:c})});r.__docgenInfo={description:"",methods:[],displayName:"Card",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["HTMLAttributes"]};const g="https://www.figma.com/design/SAMPLEKEY123/?node-id=0-5400",w={title:"Components/Card",component:r,tags:["autodocs"],parameters:{layout:"centered",design:{type:"figma",url:g},docs:{description:{component:"A surface that groups related content."}}},args:{children:"Card"}},e={play:async({canvasElement:a})=>{const t=m(a);await l(t.getByTestId("ds-card")).toBeInTheDocument()}};var s,n,o;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  }
}`,...(o=(n=e.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};const E=["Default"];export{e as Default,E as __namedExportsOrder,w as default};
