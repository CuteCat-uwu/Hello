from django.shortcuts import render,redirect
from django.http import HttpResponse
from .models import Farmer


def add_farmer(request):
    if request.method == "POST":
        # --- ADD THIS LINE TO CHECK THE DATA ---
        print("Data received from form:", request.POST)
        # ----------------------------------------
        # Get data from the form using the 'name' attributes
        # These keys MUST match the name="" in your HTML inputs
        farmer_id = request.POST.get("farmer_id")
        name = request.POST.get("name")
        phoneno = request.POST.get("phoneNo")
        pref_lang = request.POST.get("preferredLanguage")
        region = request.POST.get("region")
        land_size = request.POST.get("landSize")

        # Create the new Farmer object in the database
        Farmer.objects.create(
            farmer_id=farmer_id,
            name=name,
            phoneno=phoneno,
            pref_lang=pref_lang,
            region=region,
            land_size=land_size
        )

        return redirect("success_page")

    return render(request, "login.html")

def success_page(request):
    return render(request, "success_page.html")

# Create your views here.


# --- NEW VIEW TO DISPLAY FARMERS ---
def show_farmers(request):
    # 1. Fetch all Farmer objects from the database
    all_farmers = Farmer.objects.all()
    
    # 2. Pass the data to the template in a "context" dictionary
    context = {
        'farmers': all_farmers
    }
    
    # 3. Render the template with the data
    return render(request, 'show_farmers.html', context)
