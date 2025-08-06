'use server';

export async function POST(req: Request) {
  try {
    const { name, value } = await req.json();
    
    const isProduction = process.env.NODE_ENV === "production";
    const maxAge = 60 * 24 * 60 * 60 * 1000; // 60 days in milliseconds
    
    const response = Response.json({ 
      status: 200, 
      message: 'Cookie set successfully' 
    });

    // Set the cookie
    response.headers.append('Set-Cookie', 
      `${name}=${value}; Path=/; Max-Age=${maxAge}; SameSite=${isProduction ? 'none' : 'lax'}; ${isProduction ? 'Secure;' : ''}`
    );

    return response;
  } catch (error) {
    return Response.json({ 
      status: 500, 
      message: 'Failed to set cookie' 
    }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { name } = await req.json();
    
    const response = Response.json({ 
      status: 200, 
      message: 'Cookie deleted successfully' 
    });

    // Delete the cookie by setting max-age to 0
    response.headers.append('Set-Cookie', 
      `${name}=; Path=/; Max-Age=0;`
    );

    return response;
  } catch (error) {
    return Response.json({ 
      status: 500, 
      message: 'Failed to delete cookie' 
    }, { status: 500 });
  }
}
