import Container from "@mui/material/Container"

function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <Container>
      {children}
    </Container>
  )
}

export default PageContainer