
import { useRouter } from "next/router";
import { Layout, Card, Button, Drawer, Menu,Divider } from "antd";
import React, { useState } from "react";
import Link from "next/link";
import { MenuOutlined } from "@ant-design/icons";
const { Header, Content } = Layout;

export default function ProductDetail() {
    const router = useRouter();
    const { id } = router.query;
    const [Open, setOpen] = useState(false)


    const products = [
        { id: 1, name: "Sarung bahlil", price: 12000, desc: "Dapat Meningkatkan kekuatan goblin" },
        { id: 2, name: "Iron man Syahroni", price: 8000, desc: "Hasil Jarah" },
        { id: 3, name: "Ijazah Syahroni", price: 1500, desc: "Isi full no tipu-tipu" },
    ];

    const product = products.find((p) => p.id == id);

    if (!product) return <p style={{ padding: "40px" }}>Product not found</p>;

    return (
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
            <Header style={{ color: "white", backgroundColor: "black" }}>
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

            <Content style={{ padding: "50px", backgroundColor: "white", height: "100vh" }}>
                <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
                    <p style={{fontWeight:"500",fontSize:"40px"}}>Product Detail</p>
                    <Divider/>
                    <Card title={product.name} style={{ maxWidth: 400 }}>
                        <p><b>ID:</b> {product.id}</p>
                        <p><b>Price:</b> {product.price}</p>
                        <p><b>Description:</b> {product.desc}</p>

                        <Button
                            type="primary"
                            onClick={() => router.back()}
                            style={{ marginTop: 20 }}
                        >
                            Back
                        </Button>
                    </Card>
                </div>
            </Content>
        </Layout>
    );
}
