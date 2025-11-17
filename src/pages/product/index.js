import { Table, Button, Layout, Drawer, Menu, Breadcrumb, Divider } from "antd";
import { useRouter } from "next/router";
import { MenuOutlined } from "@ant-design/icons";
import React, { useState } from "react";
const { Header, Content } = Layout;
import Link from "next/link";
export default function ProductList() {
    const router = useRouter();
    const [Open, setOpen] = useState(false)



    const products = [
        { id: 1, name: "Sarung bahlil", price: 12000 },
        { id: 2, name: "Iron man Syahroni", price: 8000 },
        { id: 3, name: "Ijazah Syahroni", price: 1500 },
    ];

    const columns = [
        { title: "ID", dataIndex: "id", key: "id" },
        { title: "Name", dataIndex: "name", key: "name" },
        { title: "Price", dataIndex: "price", key: "price" },
        {
            title: "Action",
            render: (record) => (
                <Button
                    type="primary"
                    onClick={() => router.push(`/thepro/${record.id}`)}
                >
                    View Detail
                </Button>
            ),
        },
    ];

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
                <p style={{ fontSize: "40px", fontWeight: "500" }}>Product List</p>
                <Breadcrumb>
                    <Breadcrumb.Item>
                        <Link href="/">Home</Link>
                    </Breadcrumb.Item>
                    Product List
                </Breadcrumb>
                <Divider />
                <Table
                    dataSource={products}
                    columns={columns}
                    rowKey="id"
                    bordered
                />
            </Content>
        </Layout>
    );
}
