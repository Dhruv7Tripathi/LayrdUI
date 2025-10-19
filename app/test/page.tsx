"use client"
import React from 'react'
import axios from 'axios';
import { Button } from '@/components/ui/button';
const page = () => {
  const handleCheckout = async () => {
    try {

      const { data } = await axios.post("/api/checkout");

      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error("Checkout failed:", err);
    }
  };
  return (
    <div>
      <Button className='border' onClick={handleCheckout}>Checkout</Button>
    </div>
  )
}

export default page
