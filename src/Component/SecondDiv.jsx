import React from 'react';
import {
  MDBFooter,
  MDBContainer,
  MDBIcon,
  MDBBtn
} from 'mdb-react-ui-kit';

const SecondDiv = () => {
  return (
    <MDBFooter
      className="text-center"
      color="white"
      bgColor="none"
      style={{
        backgroundColor: 'transparent',
        marginTop: '30px',
        paddingBottom: '20px'
      }}
    >
      <MDBContainer className="p-4">
        <MDBBtn
          outline
          color="light"
          floating
          className="m-4"
          style={{
            borderRadius: '50%',   // دائرة
            width: '60px',         // عرض أكبر
            height: '60px',        // طول أكبر
            fontSize: '24px'       // حجم الأيقونة أكبر
          }}
          href="https://www.facebook.com/profile.php?id=61579158891783"
          role="button"
        >
          <MDBIcon fab icon="facebook-f" />
        </MDBBtn>
{/* 
        <MDBBtn outline color="light" floating className="m-4" style={{ borderRadius: '50%', width: '60px', height: '60px', fontSize: '24px' }} href="#!" role="button">
          <MDBIcon fab icon="twitter" />
        </MDBBtn> */}
{/* 
        <MDBBtn outline color="light" floating className="m-4" style={{ borderRadius: '50%', width: '60px', height: '60px', fontSize: '24px' }} href="#!" role="button">
          <MDBIcon fab icon="google" />
        </MDBBtn> */}

        <MDBBtn outline color="light" floating className="m-4" style={{ borderRadius: '50%', width: '60px', height: '60px', fontSize: '24px' }} href="https://www.instagram.com/hisham_hani427/" role="button">
          <MDBIcon fab icon="instagram" />
        </MDBBtn>

        <MDBBtn outline color="light" floating className="m-4" style={{ borderRadius: '50%', width: '60px', height: '60px', fontSize: '24px' }} href="https://www.linkedin.com/in/hisham-hany-275486368/" role="button">
          <MDBIcon fab icon="linkedin-in" />
        </MDBBtn>

        <MDBBtn outline color="light" floating className="m-4" style={{ borderRadius: '50%', width: '60px', height: '60px', fontSize: '24px' }} href="https://github.com/Hisham1-crypto" role="button">
          <MDBIcon fab icon="github" />
        </MDBBtn>
      </MDBContainer>
    </MDBFooter>
  );
};

export default SecondDiv;
