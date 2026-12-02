import{within as u,expect as g}from"./index-DH-M5T-F.js";import{M as f}from"./Modal-DNDt00Ew.js";import"./jsx-runtime-D_zvdyIk.js";import"./index-kmstmYw1.js";import"./index-9qgEJDLF.js";import"./index-APaFoReM.js";import"./i18n-BX5gp-Y6.js";const T={title:"Components/Modal",component:f,tags:["autodocs"],parameters:{layout:"centered",docs:{story:{inline:!1,iframeHeight:480}}},args:{title:"Apply these changes?",children:"19 tokens will change. You can undo this.",defaultOpen:!0,trigger:"Apply changes",variant:"default",size:"md"},argTypes:{variant:{control:"inline-radio",options:["default","danger"]},size:{control:"inline-radio",options:["sm","md","lg"]},open:{control:"boolean"},title:{control:"text"}}},e={args:{variant:"default"},play:async({canvasElement:v})=>{const m=u(document.body);await g(m.getByTestId("ds-modal")).toBeInTheDocument()}},a={args:{variant:"danger"}},t={args:{defaultOpen:!0}};var n,r,o;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    variant: "default"
  },
  play: async ({
    canvasElement
  }) => {
    // document.body 로 렌더되므로 canvasElement 안에서는 찾을 수 없다.
    const canvas = within(document.body);
    void canvasElement;
    await expect(canvas.getByTestId("ds-modal")).toBeInTheDocument();
  }
}`,...(o=(r=e.parameters)==null?void 0:r.docs)==null?void 0:o.source}}};var s,c,i;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    variant: "danger"
  }
}`,...(i=(c=a.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var d,l,p;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...(p=(l=t.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};const b=["Default","Danger","Open"];export{a as Danger,e as Default,t as Open,b as __namedExportsOrder,T as default};
