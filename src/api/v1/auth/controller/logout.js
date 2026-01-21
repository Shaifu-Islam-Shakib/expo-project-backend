const logout =async (req,res,next) =>{
  try {
    res.clearCookie('token',{httpOnly: true});
    res.status(200).json({
      code:200,
      message:'Logout Successfully',
      links:{
        login:'/auth/login'
      }
    });
  } catch (err) {
    console.error('Error:', err);
    
  }
};
export default logout;