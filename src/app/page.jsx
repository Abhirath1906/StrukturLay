"use client"
import { Layout, Menu, Divider, Modal, message, Button } from "antd"
import "../app/styles/global.css"
import { MenuOutlined } from "@ant-design/icons";
import React, { useState } from "react";
import Link from "next/link";


const { Header, Content, Sider, Footer } = Layout;

export default function Home() {
    const [Open, setOpen] = useState(false);
    const [Modall, setModall] = useState(false);

    const handleOke = () => {
        setModall(false);
        message.success("CONGRATSS");
    };

    const handlecl = () => {
        setModall(false);
    };

    return (
        <div>
            <Layout style={{ minHeight: "100vh" }}>
                <Sider
                    collapsed={!Open}
                    style={{ backgroundColor: "black" }}
                >

                    
                    <Menu theme="dark" mode="inline" style={{ backgroundColor: "black",marginTop:"50px",padding:"40px" }}>

                        <Menu.Item><Link href="/">Home</Link></Menu.Item>
                        <Menu.Item><Link href="/">About</Link></Menu.Item>
                        <Menu.Item><Link href="/">Contact</Link></Menu.Item>
                    </Menu>
                </Sider>

                <Layout>
                    <Header style={{ backgroundColor: "black", color: "white" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                            <MenuOutlined
                                onClick={() => setOpen(!Open)}
                                style={{ fontSize: "30px", cursor: "pointer" }}
                            />
                            <p style={{ fontSize: "30px", margin: 0 }}>ABBY</p>
                        </div>
                    </Header>

                    <Content style={{ padding: "50px" }}>
                        <p style={{ fontSize: "50px", fontWeight: "500" }}>Welcome</p>
                        <Divider />

                        <Button type="primary" onClick={() => setModall(true)}>Open Modal</Button>

                        <Modal
                            title="My Name is:"
                            open={Modall}
                            onOk={handleOke}
                            onCancel={handlecl}
                        >
                            <p>Abhirath</p>

                        </Modal>
                    </Content>

                    <Footer style={{backgroundColor:"black",color:"white",display:"flex",justifyContent:"center"}}>
                        <p>@ 2025 Abby. All rights reserved</p>
                    </Footer>
                </Layout>



            </Layout>
        </div>
    );
}
