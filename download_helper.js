const fs = require('fs');
const path = require('path');

const screens = [
  {
    id: "75a40316e3cc41a3a857de2f5cc14c4e",
    title: "Notification Center",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2YzExZjYzYTUwNjM5NDU5NDJiMDQwODdkEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "6ada6754c5f341868aba685143bfc02f",
    title: "Veterinary Triage Priority Queue",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2YjA0MTI4OTgwNzllN2MwNjQ5M2Q2ODRlEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "8f9e97f5dd534b9a8415882abde79a10",
    title: "Cooperative Analytics Intelligence Dashboard",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2ZDVhNTY4NzgwNTc2MzEwYzg1MzVmOTQ3EgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "1a8c97a6657a41e5b69c9fbdcde72b3a",
    title: "GIS Epidemiological Surveillance Dashboard",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2Y2MyZmE5OWIwNjM5NzZhOWJlMzlhNzBmEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "0ee54ed7388c4ea4b77b976c8a96c839",
    title: "Farm Herd Onboarding - Step 1 A",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2ZGM1YTRiMmEwMjA3OTEyMDBmMDFlYjVhEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "d0c5ba7bd5ff4c998e676b18d245848a",
    title: "Offline Mode",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2ZmE3NmEwY2EwN2M0ZDJkYmE0MTJhNDlhEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "4ec18f2980d9459d9b8e4d65ba1ae0ae",
    title: "Landing Page",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2OGNmZmM3OGMwOTI1ZDU3MGJmMmVjMjhlEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "1e8f5fb3c63d4cb5b3fed7ff5dc9656c",
    title: "Risk Driver Attribution SHAP Decomposition",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2YWJlYmRhZTcwN2M0YzZkMjRjMTI4ZjExEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "653ff1cfe0bd4807abfdd9704191348d",
    title: "Cow #104 - Predictive Intelligence",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2YTQyM2FjMzEwMWE2MjhlMjhkMDM4OTIzEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "0b28f511f7544e6bb9c9f904ea22d125",
    title: "Farmer Dashboard",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2OWQ3MTA3OTgwMmE5YjZjNzlmMGI1OWZiEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "9460012e2c7848df8ef0838ba97d079b",
    title: "Farm Herd Onboarding - Step 1 B",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2ZWZmZjdmY2MwOTI1ZDE4ZDMxMjNlOWZjEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "868cc3a6f8b2491b97f36f3d6dfa7228",
    title: "Secure Login",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyY谗dF9maWxlcxpbCiVodG1sXzAwMDY1YTE2OTkxZDc2NTMwMzM4NTlhMGRjMzNkZjYyEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  },
  {
    id: "e0ad90343baa4c939219b9f8f3765099",
    title: "Veterinary Diagnostic Confirmation Form",
    url: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1YTE2YzVjNzI1NzcwNzc5YTBjZjk0MjgwNGYyEgsSBxDi3_fp9AkYAZIBJAoKcHJvamVjdF9pZBIWQhQxODE1NDYyNTM3MTI4NzgyMDY5MA&filename=&opi=89354086"
  }
];

const destDir = path.join(__dirname, 'temp_screens');
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir);
}

async function downloadAll() {
  for (const screen of screens) {
    const filename = `${screen.title.replace(/[^a-zA-Z0-9 -]/g, '')}.html`;
    const filePath = path.join(destDir, filename);
    console.log(`Downloading: ${screen.title} -> ${filename}`);
    try {
      const response = await fetch(screen.url);
      if (!response.ok) {
        throw new Error(`HTTP status ${response.status}`);
      }
      const text = await response.text();
      fs.writeFileSync(filePath, text, 'utf-8');
      console.log(`Saved ${filename}`);
    } catch (err) {
      console.error(`Failed to download ${screen.title}:`, err.message);
    }
  }
}

downloadAll();
