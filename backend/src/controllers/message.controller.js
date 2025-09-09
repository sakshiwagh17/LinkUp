import cloudinary from "../lib/cloudinary.js";
import Message from "../models/message.model.js";
import User from "../models/user.model.js";

export const getUserfromSideBar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id; //to get logged in user
    const filteredUser = await User.find({
      _id: { $ne: loggedInUserId }, //$ne - not equal  this will ensure that the logged in user is not in its own sidebar
    }).select("-password"); //excude the password for security reason
    res.status(200).json(filteredUser);
  } catch (error) {
    console.log("Error in the controller getUserfromSideBar", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};


//function retrives the full chat history between the loggedIn user and the another user
export const getMessage = async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user_id;
    const message = await Message.find({
        //$or - means match documents that satisfy either condition:
      $or: [
        { senderId: myId, receiverId: userToChatId }, //Messages I sent to the other user
        { senderId: userToChatId, receiverId: myId }, //Messages the other user sent to me
      ],
    }).sort({ createdAt: 1 }); // 1 = oldest first, -1 = newest first

    res.status(200).json(message);
  } catch (error) {
    console.log("Error in the getMessage Controller", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const sendMessage=async (req,res) => {
    try {
        const {text,image}=req.body;
        const {id:receiverId}=req.params;
        const senderId=req.user._id;

        let imageUrl;
        if(!imageUrl){
            //Upload base64 image to cloudnairy
            const uploadResponse=await cloudinary.uploader.upload(image);
            imageUrl=uploadResponse.secure_url; 
        }

        const newMessage=new Message({
            senderId,
            receiverId,
            text,
            image:imageUrl
        });

        await newMessage.save();

        //implementated  real time functionality useing socket.io

        res.status(201).json(newMessage);
    } catch (error) {
        console.log("Error in the sendMessage Controller", error.message);
    res.status(500).json({ error: "Internal server error" });
    }
}