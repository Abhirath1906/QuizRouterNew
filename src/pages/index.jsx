import { Layout, Drawer, Menu } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import React, { useState } from "react";
import Link from "next/link";

const { Header, Content } = Layout;

export default function Home() {
  const [Open, setOpen] = useState(false);

  return (
    <>
      <Layout>

        <Drawer
          open={Open}
          placement="left"
          onClose={() => setOpen(false)}
          style={{ backgroundColor: "black", color: "white" }}
        >
          <Menu mode="inline" theme="dark" style={{ backgroundColor: "black" }}>
            <Menu.Item>
              <Link href="/product">Product List</Link>
            </Menu.Item>
          </Menu>
        </Drawer>


        <Header style={{ background: "black", color: "white" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <MenuOutlined
              onClick={() => setOpen(true)}
              style={{ fontSize: "30px", cursor: "pointer", color: "white" }}
            />
            <p style={{ fontSize: "30px", fontWeight: "bold", margin: 0 }}>
              PRODUCTABBY
            </p>
          </div>
        </Header>


        <Content style={{ padding: "50px", backgroundColor: "white",height:"100vh" }}>
          <div style={{display:"flex",justifyContent:'center',alignItems:'center'}}>
            <h1 style={{fontSize:"50px",fontWeight:"500",marginTop:"210px"}}>Welcome to Product Abby CUYYY</h1>
          </div>
        </Content>
      </Layout>
    </>
  );
}
